import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const distDir = path.resolve(__dirname, 'dist');
const isDevScript = process.env.npm_lifecycle_event === 'dev';
const isProd =
  process.env.NODE_ENV === 'production' ||
  (!isDevScript &&
    process.env.NODE_ENV !== 'development' &&
    fs.existsSync(path.resolve(distDir, 'index.html')));

// Server-side private storage directories (outside public/ and dist/)
// Can be overridden via DATA_DIR / UPLOADS_DIR on Hostinger for persistent storage across deploys
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, 'data');
const UPLOADS_DIR = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.resolve(__dirname, 'uploads');
const ADMIN_AUTH_FILE = path.resolve(DATA_DIR, 'admin-auth.json');
const CATALOG_FILE = path.resolve(DATA_DIR, 'catalog.json');

fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
fs.mkdirSync(UPLOADS_DIR, { recursive: true, mode: 0o750 });

const ALLOWED_UPLOAD_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 12;

interface StoredAdminAuth {
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface SessionRecord {
  email: string;
  expiresAt: number;
}

interface ProductImages {
  front: string;
  side?: string;
  closeup?: string;
  model?: string;
  lifestyle?: string;
  packaging?: string;
}

interface ProductOverride {
  price?: number;
  originalPrice?: number;
  stockQuantity?: number;
  inStock?: boolean;
  images?: ProductImages;
}

interface CatalogStore {
  addedProducts: Array<Record<string, unknown>>;
  productOverrides: Record<string, ProductOverride>;
}

const sessions = new Map<string, SessionRecord>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getEnvAdminCredentials(): { email: string; password: string } | null {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (email.length > 0 && password.length > 0) {
    return { email, password };
  }
  return null;
}

function readStoredAdminAuth(): StoredAdminAuth | null {
  try {
    if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminAuth>;
    if (
      typeof parsed.email === 'string' &&
      typeof parsed.salt === 'string' &&
      typeof parsed.passwordHash === 'string'
    ) {
      return {
        email: parsed.email.trim().toLowerCase(),
        salt: parsed.salt,
        passwordHash: parsed.passwordHash,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function getAuthMode(): 'env' | 'claimed' | 'setup' {
  if (getEnvAdminCredentials()) return 'env';
  if (readStoredAdminAuth()) return 'claimed';
  return 'setup';
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function isSafeImageUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 2048) return false;
  if (trimmed.startsWith('/api/uploads/')) {
    const filename = trimmed.slice('/api/uploads/'.length);
    return ALLOWED_UPLOAD_REGEX.test(filename);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeImages(input: unknown): ProductImages | null {
  if (!input || typeof input !== 'object') return null;
  const obj = input as Record<string, unknown>;
  if (!isSafeImageUrl(obj.front)) return null;

  const images: ProductImages = { front: obj.front.trim() };
  const optionalKeys = ['side', 'closeup', 'model', 'lifestyle', 'packaging'] as const;
  for (const key of optionalKeys) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      if (!isSafeImageUrl(val)) return null;
      images[key] = val.trim();
    }
  }
  return images;
}

function detectImageType(buffer: Buffer): { ext: 'png' | 'jpg' | 'webp'; mime: string } | null {
  if (buffer.length < 12) return null;
  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }
  // JPEG signature: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }
  // WebP signature: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

function readCatalogStore(): CatalogStore {
  try {
    if (!fs.existsSync(CATALOG_FILE)) {
      return { addedProducts: [], productOverrides: {} };
    }
    const raw = fs.readFileSync(CATALOG_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CatalogStore>;
    return {
      addedProducts: Array.isArray(parsed.addedProducts) ? parsed.addedProducts : [],
      productOverrides:
        parsed.productOverrides && typeof parsed.productOverrides === 'object'
          ? parsed.productOverrides
          : {},
    };
  } catch {
    return { addedProducts: [], productOverrides: {} };
  }
}

function writeCatalogStore(store: CatalogStore): void {
  const tempFile = path.resolve(DATA_DIR, `catalog.${crypto.randomUUID()}.tmp`);
  if (!tempFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp path');
  }
  fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), { mode: 0o600 });
  fs.renameSync(tempFile, CATALOG_FILE);
}

function cleanupExpiredSessions(): void {
  const now = Date.now();
  for (const [token, record] of sessions.entries()) {
    if (record.expiresAt <= now) {
      sessions.delete(token);
    }
  }
}

function createSession(email: string): { token: string; email: string; expiresAt: number } {
  cleanupExpiredSessions();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessions.set(token, { email, expiresAt });
  return { token, email, expiresAt };
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

interface AuthenticatedRequest extends Request {
  adminEmail?: string;
}

function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  cleanupExpiredSessions();
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Admin sign-in required.' });
    return;
  }
  const session = sessions.get(token);
  if (!session || session.expiresAt <= Date.now()) {
    if (session) sessions.delete(token);
    res.status(401).json({ error: 'Your admin session expired. Please sign in again.' });
    return;
  }
  req.adminEmail = session.email;
  next();
}

function checkRateLimit(req: Request, res: Response): boolean {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
    res.status(429).json({ error: 'Too many attempts. Please wait 15 minutes and try again.' });
    return false;
  }
  entry.count += 1;
  return true;
}

function resetRateLimit(req: Request): void {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  loginAttempts.delete(ip);
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Basic security headers for API responses
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Binary image upload route (before JSON parser)
app.post(
  '/api/admin/upload',
  requireAdminAuth,
  express.raw({
    type: ['image/png', 'image/jpeg', 'image/webp'],
    limit: '5mb',
  }),
  (req: AuthenticatedRequest, res: Response) => {
    const body = req.body;
    if (!Buffer.isBuffer(body) || body.length === 0) {
      res.status(400).json({ error: 'Please select a valid PNG, JPG, or WebP image (max 5 MB).' });
      return;
    }

    const detected = detectImageType(body);
    if (!detected) {
      res.status(400).json({ error: 'Unsupported file format. Upload a real PNG, JPG, or WebP image.' });
      return;
    }

    const filename = `${crypto.randomUUID()}.${detected.ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    try {
      fs.writeFileSync(targetPath, body, { flag: 'wx', mode: 0o640 });
      res.status(201).json({
        url: `/api/uploads/${filename}`,
        filename,
        mime: detected.mime,
        size: body.length,
      });
    } catch {
      res.status(500).json({ error: 'Could not save uploaded image.' });
    }
  }
);

// Handle raw body errors (like PayloadTooLarge) cleanly
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (
    err &&
    typeof err === 'object' &&
    'type' in err &&
    (err as { type?: string }).type === 'entity.too.large'
  ) {
    res.status(413).json({ error: 'Image is too large. Maximum size is 5 MB.' });
    return;
  }
  next(err);
});

// Safe uploaded image serving
app.get('/api/uploads/:filename', (req: Request, res: Response) => {
  const filename = String(req.params.filename || '');
  if (!ALLOWED_UPLOAD_REGEX.test(filename)) {
    res.status(404).end();
    return;
  }

  const resolvedPath = path.resolve(UPLOADS_DIR, filename);
  if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
    res.status(404).end();
    return;
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType =
    ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

  res.setHeader('Content-Type', contentType);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.sendFile(resolvedPath);
});

// JSON parser for remaining API routes
app.use(express.json({ limit: '1mb' }));

// Health check endpoint for Hostinger uptime/process checks
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, mode: isProd ? 'production' : 'development' });
});

// Public admin configuration status (does NOT leak email or credentials)
app.get('/api/admin/status', (_req: Request, res: Response) => {
  const mode = getAuthMode();
  res.json({
    configured: mode !== 'setup',
    mode,
  });
});

// One-time first-run admin setup (only allowed when env creds unset & not yet claimed)
app.post('/api/admin/setup', (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  if (getAuthMode() !== 'setup') {
    res.status(403).json({ error: 'Admin account is already configured. Please sign in.' });
    return;
  }

  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (password.length < 6 || password.length > 128) {
    res.status(400).json({ error: 'Password must be between 6 and 128 characters.' });
    return;
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(password, salt);
  const record: StoredAdminAuth = {
    email,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  try {
    // Exclusive create guarantees atomic one-time bootstrap
    fs.writeFileSync(ADMIN_AUTH_FILE, JSON.stringify(record, null, 2), {
      flag: 'wx',
      mode: 0o600,
    });
  } catch {
    res.status(403).json({ error: 'Admin account has already been claimed. Please sign in.' });
    return;
  }

  resetRateLimit(req);
  const session = createSession(email);
  res.status(201).json(session);
});

// Admin login
app.post('/api/admin/login', (req: Request, res: Response) => {
  if (!checkRateLimit(req, res)) return;

  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const envCreds = getEnvAdminCredentials();
  if (envCreds) {
    const emailMatch = timingSafeEqualString(email, envCreds.email);
    const passwordMatch = timingSafeEqualString(password, envCreds.password);
    if (!emailMatch || !passwordMatch) {
      res.status(401).json({ error: 'Invalid admin email or password.' });
      return;
    }
    resetRateLimit(req);
    res.json(createSession(envCreds.email));
    return;
  }

  const stored = readStoredAdminAuth();
  if (!stored) {
    res.status(403).json({ error: 'Admin account is not set up yet. Complete first-run setup.' });
    return;
  }

  const candidateHash = hashPassword(password, stored.salt);
  const emailMatch = timingSafeEqualString(email, stored.email);
  const passwordMatch = timingSafeEqualString(candidateHash, stored.passwordHash);
  if (!emailMatch || !passwordMatch) {
    res.status(401).json({ error: 'Invalid admin email or password.' });
    return;
  }

  resetRateLimit(req);
  res.json(createSession(stored.email));
});

// Verify current admin session
app.get('/api/admin/me', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({ authenticated: true, email: req.adminEmail });
});

// Revoke admin session
app.post('/api/admin/logout', (req: Request, res: Response) => {
  const token = extractBearerToken(req);
  if (token) {
    sessions.delete(token);
  }
  res.json({ ok: true });
});

// Public catalog overrides & added products (so uploaded images persist across refreshes)
app.get('/api/catalog', (_req: Request, res: Response) => {
  res.json(readCatalogStore());
});

// Admin: add new product with separate image angles
app.post('/api/admin/products', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  const body = req.body;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ error: 'Invalid product payload.' });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const price = Number(body.price);
  const originalPrice = Number(body.originalPrice);
  const stockQuantity = Number(body.stockQuantity);
  const images = sanitizeImages(body.images);

  const allowedCategories = ['Earrings', 'Necklaces', 'Rings', 'Bracelets', 'Chains', 'Sets'];
  const category = typeof body.category === 'string' ? body.category : '';

  if (!name || name.length > 140) {
    res.status(400).json({ error: 'Please provide a valid product name.' });
    return;
  }
  if (!allowedCategories.includes(category)) {
    res.status(400).json({ error: 'Invalid product category.' });
    return;
  }
  if (!Number.isFinite(price) || price < 0 || !Number.isFinite(originalPrice) || originalPrice < 0) {
    res.status(400).json({ error: 'Prices must be valid non-negative numbers.' });
    return;
  }
  if (!Number.isFinite(stockQuantity) || stockQuantity < 0) {
    res.status(400).json({ error: 'Stock quantity must be a valid non-negative number.' });
    return;
  }
  if (!images) {
    res.status(400).json({ error: 'A valid Front View image is required.' });
    return;
  }

  const allowedMetals = ['Gold', 'Silver', 'Rose Gold'];
  const metalColour = allowedMetals.includes(String(body.metalColour)) ? String(body.metalColour) : 'Gold';
  const id = `gve-custom-${crypto.randomUUID().slice(0, 8)}`;
  const sku =
    typeof body.sku === 'string' && body.sku.trim().length > 0 && body.sku.trim().length <= 40
      ? body.sku.trim()
      : `GVE-${category.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  const description =
    typeof body.description === 'string' && body.description.trim().length > 0
      ? body.description.trim().slice(0, 1200)
      : 'Exclusive custom anti-tarnish creation added via the GVE Jewells Admin Portal.';

  const newProduct: Record<string, unknown> = {
    id,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    category,
    price,
    originalPrice,
    rating: 5.0,
    reviewsCount: 0,
    isNewArrival: true,
    inStock: stockQuantity > 0,
    stockQuantity,
    sku,
    style: 'Minimal',
    occasions: ['Everyday', 'Office'],
    metalColour,
    material: '18K Gold PVD on 316L Stainless Steel',
    antiTarnishFeatures: ['Waterproof', 'Hypoallergenic', '18K Vacuum PVD Plated'],
    description,
    careInstructions: 'Clean with lukewarm water and soft microfiber cloth.',
    images,
    tags: ['anti-tarnish', 'new', 'admin-added'],
    reviews: [],
  };

  const store = readCatalogStore();
  store.addedProducts = [newProduct, ...store.addedProducts];
  writeCatalogStore(store);

  res.status(201).json(newProduct);
});

// Admin: update existing product images, price, or stock
app.patch('/api/admin/products/:id', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  const productId = String(req.params.id || '').trim();
  if (!productId || productId.length > 100 || !/^[a-zA-Z0-9_-]+$/.test(productId)) {
    res.status(400).json({ error: 'Invalid product ID.' });
    return;
  }

  const body = req.body;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ error: 'Invalid update payload.' });
    return;
  }

  const update: ProductOverride = {};

  if (body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price < 0) {
      res.status(400).json({ error: 'Price must be a non-negative number.' });
      return;
    }
    update.price = price;
  }

  if (body.stockQuantity !== undefined) {
    const stockQuantity = Number(body.stockQuantity);
    if (!Number.isFinite(stockQuantity) || stockQuantity < 0) {
      res.status(400).json({ error: 'Stock quantity must be a non-negative number.' });
      return;
    }
    update.stockQuantity = stockQuantity;
    update.inStock = stockQuantity > 0;
  }

  if (body.images !== undefined) {
    const images = sanitizeImages(body.images);
    if (!images) {
      res.status(400).json({ error: 'A valid Front View image URL or uploaded image is required.' });
      return;
    }
    update.images = images;
  }

  const store = readCatalogStore();
  const addedIndex = store.addedProducts.findIndex((p) => p.id === productId);
  if (addedIndex > -1) {
    store.addedProducts[addedIndex] = {
      ...store.addedProducts[addedIndex],
      ...update,
    };
  } else {
    store.productOverrides[productId] = {
      ...(store.productOverrides[productId] || {}),
      ...update,
    };
  }

  writeCatalogStore(store);
  res.json({ id: productId, ...update });
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`GVE Jewells server listening on http://${HOST}:${PORT} (${isProd ? 'production' : 'development'})`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down cleanly...`);
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
