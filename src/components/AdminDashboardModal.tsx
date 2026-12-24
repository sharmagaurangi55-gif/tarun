import React, { useEffect, useState } from 'react';
import {
  X,
  TrendingUp,
  ShoppingBag,
  Users,
  Package,
  Plus,
  Edit,
  AlertTriangle,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Images,
  Check,
} from 'lucide-react';
import { Product, Order, OrderStatus, MetalColor } from '../types';
import { ProductImageUploader, IMAGE_SLOTS } from './ProductImageUploader';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  onUpdateProductImages: (productId: string, images: Product['images']) => void;
  onAddNewProduct: (product: Product) => void;
}

type AuthMode = 'loading' | 'setup' | 'env' | 'claimed' | 'error';

const EMPTY_IMAGES: Product['images'] = { front: '' };

function countUploadedAngles(images: Product['images']): number {
  return IMAGE_SLOTS.filter((slot) => Boolean(images[slot.key])).length;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  products,
  orders,
  onUpdateOrderStatus,
  onUpdateProductStock,
  onUpdateProductPrice,
  onUpdateProductImages,
  onAddNewProduct,
}) => {
  // In-memory Bearer session token (never persisted to localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('loading');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  // Login / Setup form fields
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Dashboard UI state
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'orders' | 'inventory' | 'customers'>('overview');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [inventoryNotice, setInventoryNotice] = useState<string | null>(null);
  const [inventoryError, setInventoryError] = useState<string | null>(null);

  // Existing product image manager state
  const [managingImagesProductId, setManagingImagesProductId] = useState<string | null>(null);
  const [draftImages, setDraftImages] = useState<Product['images']>(EMPTY_IMAGES);
  const [isSavingImages, setIsSavingImages] = useState(false);

  // New product form state
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<'Earrings' | 'Necklaces' | 'Rings' | 'Bracelets' | 'Chains' | 'Sets'>('Earrings');
  const [newProductMetal, setNewProductMetal] = useState<MetalColor>('Gold');
  const [newProductPrice, setNewProductPrice] = useState(699);
  const [newProductOriginalPrice, setNewProductOriginalPrice] = useState(1099);
  const [newProductStock, setNewProductStock] = useState(15);
  const [newProductDescription, setNewProductDescription] = useState('');
  const [newProductImages, setNewProductImages] = useState<Product['images']>(EMPTY_IMAGES);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const checkAuthStatus = async () => {
      setAuthError(null);
      try {
        // Verify existing in-memory session if present
        if (authToken) {
          const meRes = await fetch('/api/admin/me', {
            headers: { Authorization: `Bearer ${authToken}` },
          });
          if (meRes.ok) {
            const meData = (await meRes.json()) as { email?: string };
            if (!cancelled && meData.email) {
              setAdminEmail(meData.email);
            }
            return;
          }
          if (!cancelled) {
            setAuthToken(null);
            setAdminEmail(null);
          }
        }

        setAuthMode('loading');
        const statusRes = await fetch('/api/admin/status');
        if (!statusRes.ok) {
          throw new Error('Could not check admin status.');
        }
        const statusData = (await statusRes.json()) as { mode: 'env' | 'claimed' | 'setup' };
        if (!cancelled) {
          setAuthMode(statusData.mode);
        }
      } catch {
        if (!cancelled) {
          setAuthMode('error');
          setAuthError('Unable to reach the admin authentication server.');
        }
      }
    };

    void checkAuthStatus();
    return () => {
      cancelled = true;
    };
  }, [isOpen, authToken]);

  if (!isOpen) return null;

  const showTransientNotice = (msg: string) => {
    setInventoryNotice(msg);
    setInventoryError(null);
    setTimeout(() => {
      setInventoryNotice((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const handleSessionExpired = () => {
    setAuthToken(null);
    setAdminEmail(null);
    setAuthError('Your session expired. Please sign in again.');
    setAuthMode('claimed');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSubmittingAuth(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.trim(),
          password: passwordInput,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid admin email or password.');
        return;
      }
      setAuthToken(data.token);
      setAdminEmail(data.email || emailInput.trim());
      setPasswordInput('');
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    if (passwordInput.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmittingAuth(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.trim(),
          password: passwordInput,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not complete admin setup.');
        return;
      }
      setAuthToken(data.token);
      setAdminEmail(data.email || emailInput.trim());
      setAuthMode('claimed');
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch {
      setAuthError('Network error during admin setup.');
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    if (authToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      } catch {
        // Proceed with local sign-out regardless
      }
    }
    setAuthToken(null);
    setAdminEmail(null);
    setEmailInput('');
    setPasswordInput('');
    setConfirmPasswordInput('');
    setManagingImagesProductId(null);
    setIsAddProductOpen(false);
    setEditingProductId(null);
  };

  // Computed metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const lowStockProducts = products.filter((p) => p.stockQuantity <= 5);
  const managingProduct = managingImagesProductId
    ? products.find((p) => p.id === managingImagesProductId) || null
    : null;

  const handleStartEdit = (p: Product) => {
    setEditingProductId(p.id);
    setEditPrice(p.price);
    setEditStock(p.stockQuantity);
    setInventoryError(null);
  };

  const handleSaveEdit = async (p: Product) => {
    if (!authToken) return;
    setIsSavingEdit(true);
    setInventoryError(null);
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(p.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          price: Number(editPrice),
          stockQuantity: Number(editStock),
        }),
      });
      if (res.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setInventoryError(data.error || 'Could not save product changes.');
        return;
      }
      onUpdateProductPrice(p.id, Number(editPrice));
      onUpdateProductStock(p.id, Number(editStock));
      setEditingProductId(null);
      showTransientNotice(`Updated price & stock for ${p.name}.`);
    } catch {
      setInventoryError('Network error while saving changes.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleOpenImageManager = (p: Product) => {
    setIsAddProductOpen(false);
    setInventoryError(null);
    setManagingImagesProductId(p.id);
    setDraftImages({ ...p.images });
  };

  const handleSaveImages = async () => {
    if (!authToken || !managingProduct) return;
    if (!draftImages.front.trim()) {
      setInventoryError('Front View image is required.');
      return;
    }

    setIsSavingImages(true);
    setInventoryError(null);
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(managingProduct.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ images: draftImages }),
      });
      if (res.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        images?: Product['images'];
        error?: string;
      };
      if (!res.ok || !data.images) {
        setInventoryError(data.error || 'Could not save product images.');
        return;
      }
      onUpdateProductImages(managingProduct.id, data.images);
      setManagingImagesProductId(null);
      showTransientNotice(`Saved images for ${managingProduct.name}.`);
    } catch {
      setInventoryError('Network error while saving images.');
    } finally {
      setIsSavingImages(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setInventoryError(null);

    if (!newProductName.trim()) {
      setInventoryError('Please enter a product name.');
      return;
    }
    if (!newProductImages.front.trim()) {
      setInventoryError('Please upload or set the Front View image before saving.');
      return;
    }

    setIsCreatingProduct(true);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          name: newProductName.trim(),
          category: newProductCategory,
          metalColour: newProductMetal,
          price: Number(newProductPrice),
          originalPrice: Number(newProductOriginalPrice),
          stockQuantity: Number(newProductStock),
          description: newProductDescription.trim(),
          images: newProductImages,
        }),
      });
      if (res.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as Partial<Product> & { error?: string };
      if (!res.ok || !data.id) {
        setInventoryError(data.error || 'Could not create product.');
        return;
      }
      onAddNewProduct(data as Product);
      setIsAddProductOpen(false);
      setNewProductName('');
      setNewProductDescription('');
      setNewProductImages(EMPTY_IMAGES);
      showTransientNotice(`Added "${data.name}" to your catalog.`);
    } catch {
      setInventoryError('Network error while creating product.');
    } finally {
      setIsCreatingProduct(false);
    }
  };

  const statuses: OrderStatus[] = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];
  const isAuthenticated = Boolean(authToken);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div
        className={`relative w-full ${
          isAuthenticated ? 'max-w-5xl' : 'max-w-md'
        } bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#EDE4DA] overflow-hidden my-auto max-h-[92vh] flex flex-col`}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EFE7DE] flex items-center justify-between bg-[#53101B] text-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#E5B869] text-[#53101B] flex items-center justify-center font-bold text-xs shrink-0">
              GVE
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-serif font-bold text-white tracking-wide truncate">
                GVE Jewells • Admin Portal
              </h2>
              <p className="text-[11px] text-[#E7D6CB] truncate">
                {isAuthenticated
                  ? 'Product Inventory, Separate Image Uploads & Live Orders'
                  : 'Secure Store Management Access'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated && (
              <>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] bg-white/10 text-[#F6E8D9] px-2.5 py-1 rounded-full">
                  <ShieldCheck size={12} className="text-[#E5B869]" />
                  <span className="max-w-[180px] truncate">{adminEmail}</span>
                </span>
                <button
                  onClick={() => void handleLogout()}
                  className="px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white flex items-center gap-1 transition cursor-pointer"
                  title="Sign out"
                >
                  <LogOut size={13} />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-white/70 hover:bg-white/10 hover:text-white transition cursor-pointer"
              aria-label="Close admin portal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Unauthenticated Gate */}
        {!isAuthenticated ? (
          <div className="p-6 sm:p-7 overflow-y-auto">
            {authMode === 'loading' ? (
              <div className="py-10 flex flex-col items-center justify-center gap-3 text-[#8C6D62]">
                <Loader2 size={24} className="animate-spin text-[#7E192B]" />
                <p className="text-xs font-medium">Checking admin access...</p>
              </div>
            ) : authMode === 'error' ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                  {authError || 'Could not connect to server.'}
                </p>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-[#6B1724] text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={authMode === 'setup' ? handleSetup : handleLogin}
                className="space-y-4"
              >
                <div className="text-center space-y-1.5 pb-1">
                  <div className="w-11 h-11 rounded-2xl bg-[#FAF1E4] border border-[#E5C9A3] text-[#7E192B] flex items-center justify-center mx-auto">
                    <Lock size={20} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#4A0D17]">
                    {authMode === 'setup' ? 'First-Time Admin Setup' : 'Admin Sign In'}
                  </h3>
                  <p className="text-xs text-[#8C6D62] leading-relaxed">
                    {authMode === 'setup'
                      ? 'Create your admin email and password to lock this portal. Your password is stored hashed on the server.'
                      : 'Sign in with your GVE Jewells admin email and password to manage orders, inventory, and product photos.'}
                  </p>
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {authError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="admin-email"
                      className="block text-[11px] font-semibold text-[#53101B] mb-1"
                    >
                      Admin Email
                    </label>
                    <input
                      id="admin-email"
                      type="email"
                      required
                      autoComplete="username"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#EDE4DA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#7E192B]/30 focus:border-[#7E192B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-password"
                      className="block text-[11px] font-semibold text-[#53101B] mb-1"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="admin-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete={authMode === 'setup' ? 'new-password' : 'current-password'}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder={authMode === 'setup' ? 'Minimum 6 characters' : 'Enter your password'}
                        className="w-full px-3.5 py-2.5 pr-10 bg-white border border-[#EDE4DA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#7E192B]/30 focus:border-[#7E192B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C6D62] hover:text-[#53101B] p-1 cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {authMode === 'setup' && (
                    <div>
                      <label
                        htmlFor="admin-confirm-password"
                        className="block text-[11px] font-semibold text-[#53101B] mb-1"
                      >
                        Confirm Password
                      </label>
                      <input
                        id="admin-confirm-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#EDE4DA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#7E192B]/30 focus:border-[#7E192B]"
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingAuth}
                  className="w-full py-2.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
                >
                  {isSubmittingAuth ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>{authMode === 'setup' ? 'Creating Admin...' : 'Signing In...'}</span>
                    </>
                  ) : (
                    <span>{authMode === 'setup' ? 'Create Admin Account & Enter' : 'Sign In to Admin Portal'}</span>
                  )}
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            {/* Tab Navigation */}
            <div className="flex border-b border-[#EDE4DA] px-6 bg-white gap-6 text-xs font-semibold overflow-x-auto">
              <button
                onClick={() => setActiveAdminTab('overview')}
                className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative shrink-0 ${
                  activeAdminTab === 'overview' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                <TrendingUp size={15} />
                <span>Store Dashboard</span>
                {activeAdminTab === 'overview' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveAdminTab('orders')}
                className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative shrink-0 ${
                  activeAdminTab === 'orders' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                <ShoppingBag size={15} />
                <span>Order Management ({orders.length})</span>
                {activeAdminTab === 'orders' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveAdminTab('inventory')}
                className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative shrink-0 ${
                  activeAdminTab === 'inventory' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                <Package size={15} />
                <span>Inventory & Images ({products.length})</span>
                {lowStockProducts.length > 0 && (
                  <span className="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                    {lowStockProducts.length} low
                  </span>
                )}
                {activeAdminTab === 'inventory' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveAdminTab('customers')}
                className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative shrink-0 ${
                  activeAdminTab === 'customers' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                <Users size={15} />
                <span>Customer Profiles</span>
                {activeAdminTab === 'customers' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* OVERVIEW TAB */}
              {activeAdminTab === 'overview' && (
                <div className="space-y-6">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <p className="text-[11px] font-semibold text-[#8C6D62] uppercase tracking-wider">Total Sales</p>
                      <p className="text-2xl font-bold font-serif text-[#53101B] mt-1">
                        ₹{totalRevenue.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[10px] text-emerald-600 mt-1 font-medium">From Indian e-commerce orders</p>
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <p className="text-[11px] font-semibold text-[#8C6D62] uppercase tracking-wider">Total Orders</p>
                      <p className="text-2xl font-bold font-serif text-[#53101B] mt-1">{totalOrdersCount}</p>
                      <p className="text-[10px] text-[#8C6D62] mt-1">Confirmed & Processing</p>
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <p className="text-[11px] font-semibold text-[#8C6D62] uppercase tracking-wider">Avg. Order Value</p>
                      <p className="text-2xl font-bold font-serif text-[#53101B] mt-1">
                        ₹{avgOrderValue.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[10px] text-[#8C6D62] mt-1">Target: ₹1,200 AOV</p>
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <p className="text-[11px] font-semibold text-[#8C6D62] uppercase tracking-wider">Live Inventory</p>
                      <p className="text-2xl font-bold font-serif text-[#53101B] mt-1">{products.length} SKUs</p>
                      <p className="text-[10px] text-amber-700 mt-1 font-medium">
                        {lowStockProducts.length} items low stock
                      </p>
                    </div>
                  </div>

                  {/* Low Stock Alerts */}
                  {lowStockProducts.length > 0 && (
                    <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200">
                      <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5 mb-2">
                        <AlertTriangle size={15} className="text-amber-600" />
                        <span>Low Stock Alert Notification</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {lowStockProducts.map((p) => (
                          <div key={p.id} className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img src={p.images.front} alt={p.name} className="w-8 h-8 rounded-md object-cover" />
                              <div>
                                <p className="font-semibold text-[#2D1A1E] truncate max-w-[150px]">{p.name}</p>
                                <p className="text-[10px] text-[#8C6D62]">{p.sku}</p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                              {p.stockQuantity} remaining
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Best Selling Products Grid */}
                  <div>
                    <h3 className="text-sm font-bold text-[#53101B] uppercase tracking-wider mb-3">
                      Best-Selling Anti-Tarnish Pieces
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {products.filter((p) => p.isBestSeller).slice(0, 3).map((p) => (
                        <div key={p.id} className="p-3 bg-white rounded-xl border border-[#EDE4DA] flex items-center gap-3">
                          <img src={p.images.front} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-[#2D1A1E] truncate">{p.name}</p>
                            <p className="text-[11px] text-[#7E192B] font-semibold">₹{p.price}</p>
                            <p className="text-[10px] text-[#8C6D62]">{p.reviewsCount} verified reviews</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ORDERS TAB */}
              {activeAdminTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-2 text-xs text-[#8C6D62]">
                    <span>Manage customer order fulfillment lifecycle</span>
                    <span>Order sequence: Pending → Confirmed → Packed → Shipped → Delivered</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs bg-white rounded-2xl border border-[#EDE4DA] overflow-hidden">
                      <thead className="bg-[#FAF6F0] border-b border-[#EDE4DA] text-[#53101B] uppercase font-bold text-[10px]">
                        <tr>
                          <th className="p-3">Order ID</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Items</th>
                          <th className="p-3">Total</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Update Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E8DF]">
                        {orders.map((ord) => (
                          <tr key={ord.id} className="hover:bg-[#FAF7F2] transition">
                            <td className="p-3 font-mono font-bold text-[#7E192B]">
                              #{ord.orderNumber}
                              <span className="block text-[10px] font-normal text-[#8C6D62]">{ord.date}</span>
                            </td>
                            <td className="p-3">
                              <p className="font-semibold text-[#2D1A1E]">{ord.customer.name}</p>
                              <p className="text-[10px] text-[#8C6D62]">{ord.customer.phone}</p>
                              <p className="text-[10px] text-[#8C6D62]">{ord.customer.city}</p>
                            </td>
                            <td className="p-3">
                              {ord.items.map((it, idx) => (
                                <p key={idx} className="truncate max-w-[150px] text-[11px]">
                                  {it.quantity}x {it.product.name}
                                </p>
                              ))}
                            </td>
                            <td className="p-3 font-bold text-[#53101B]">
                              ₹{ord.total.toLocaleString('en-IN')}
                              <span className="block text-[10px] font-normal text-[#8C6D62]">{ord.paymentMethod}</span>
                            </td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF1E4] text-[#7E192B] border border-[#E5C9A3]">
                                {ord.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <select
                                value={ord.status}
                                onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                                className="px-2 py-1 bg-white border border-[#EDE4DA] rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#7E192B] cursor-pointer"
                              >
                                {statuses.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* INVENTORY TAB */}
              {activeAdminTab === 'inventory' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <p className="text-xs text-[#8C6D62]">
                      Edit stock, price, upload separate angle photos, or add new jewellery designs
                    </p>
                    <button
                      onClick={() => {
                        setManagingImagesProductId(null);
                        setInventoryError(null);
                        setIsAddProductOpen(!isAddProductOpen);
                      }}
                      className="px-3 py-1.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>{isAddProductOpen ? 'Close Form' : 'Add Product'}</span>
                    </button>
                  </div>

                  {inventoryNotice && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
                      <Check size={14} />
                      <span>{inventoryNotice}</span>
                    </div>
                  )}

                  {inventoryError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                      {inventoryError}
                    </div>
                  )}

                  {/* Add Product Form with 6 Separate Image Slots */}
                  {isAddProductOpen && (
                    <form
                      onSubmit={handleCreateProduct}
                      className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] space-y-4 text-xs"
                    >
                      <h4 className="font-bold text-[#53101B] uppercase tracking-wider">
                        Add New Anti-Tarnish Piece
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Product Name
                          </label>
                          <input
                            type="text"
                            required
                            value={newProductName}
                            onChange={(e) => setNewProductName(e.target.value)}
                            placeholder="e.g. Maya Choker"
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Category
                          </label>
                          <select
                            value={newProductCategory}
                            onChange={(e) => setNewProductCategory(e.target.value as Product['category'])}
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          >
                            <option value="Earrings">Earrings</option>
                            <option value="Necklaces">Necklaces</option>
                            <option value="Rings">Rings</option>
                            <option value="Bracelets">Bracelets</option>
                            <option value="Chains">Chains</option>
                            <option value="Sets">Sets</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Metal Tone
                          </label>
                          <select
                            value={newProductMetal}
                            onChange={(e) => setNewProductMetal(e.target.value as MetalColor)}
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          >
                            <option value="Gold">Gold</option>
                            <option value="Silver">Silver</option>
                            <option value="Rose Gold">Rose Gold</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Selling Price (₹)
                          </label>
                          <input
                            type="number"
                            min={0}
                            required
                            value={newProductPrice}
                            onChange={(e) => setNewProductPrice(Number(e.target.value))}
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Original Price (₹)
                          </label>
                          <input
                            type="number"
                            min={0}
                            required
                            value={newProductOriginalPrice}
                            onChange={(e) => setNewProductOriginalPrice(Number(e.target.value))}
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                            Initial Stock Units
                          </label>
                          <input
                            type="number"
                            min={0}
                            required
                            value={newProductStock}
                            onChange={(e) => setNewProductStock(Number(e.target.value))}
                            className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                          Description (optional)
                        </label>
                        <textarea
                          rows={2}
                          value={newProductDescription}
                          onChange={(e) => setNewProductDescription(e.target.value)}
                          placeholder="Describe finish, styling notes, and anti-tarnish care..."
                          className="w-full px-3 py-2 bg-white border border-[#EDE4DA] rounded-xl resize-none"
                        />
                      </div>

                      {/* 6 Separate Upload Slots */}
                      <div className="pt-2 border-t border-[#E6DAD0]">
                        <ProductImageUploader
                          images={newProductImages}
                          onChange={setNewProductImages}
                          authToken={authToken!}
                          onSessionExpired={handleSessionExpired}
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddProductOpen(false);
                            setNewProductImages(EMPTY_IMAGES);
                          }}
                          className="px-4 py-2 bg-white border border-[#EDE4DA] rounded-xl text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isCreatingProduct}
                          className="px-5 py-2 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          {isCreatingProduct && <Loader2 size={13} className="animate-spin" />}
                          <span>Save Product</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Existing Product Separate Image Manager */}
                  {managingProduct && (
                    <div className="p-5 bg-[#FAF6F0] rounded-2xl border border-[#C59B27]/50 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={draftImages.front || managingProduct.images.front}
                            alt={managingProduct.name}
                            className="w-11 h-11 rounded-xl object-cover border border-[#EDE4DA]"
                          />
                          <div>
                            <h4 className="font-serif text-base font-bold text-[#53101B]">
                              Manage Photos: {managingProduct.name}
                            </h4>
                            <p className="text-[11px] text-[#8C6D62]">
                              {managingProduct.sku} • Upload or replace each angle independently
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setManagingImagesProductId(null)}
                          className="p-1.5 rounded-full text-[#8C6D62] hover:bg-white hover:text-[#53101B] cursor-pointer"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <ProductImageUploader
                        images={draftImages}
                        onChange={setDraftImages}
                        authToken={authToken!}
                        onSessionExpired={handleSessionExpired}
                      />

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setManagingImagesProductId(null)}
                          className="px-4 py-2 bg-white border border-[#EDE4DA] rounded-xl text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={isSavingImages}
                          onClick={() => void handleSaveImages()}
                          className="px-5 py-2 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          {isSavingImages && <Loader2 size={13} className="animate-spin" />}
                          <span>Save All Images</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Inventory Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs bg-white rounded-2xl border border-[#EDE4DA] overflow-hidden">
                      <thead className="bg-[#FAF6F0] border-b border-[#EDE4DA] text-[#53101B] uppercase font-bold text-[10px]">
                        <tr>
                          <th className="p-3">Product</th>
                          <th className="p-3">SKU</th>
                          <th className="p-3">Photos</th>
                          <th className="p-3">Price</th>
                          <th className="p-3">Stock Units</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E8DF]">
                        {products.map((p) => {
                          const isEditing = editingProductId === p.id;
                          const photoCount = countUploadedAngles(p.images);

                          return (
                            <tr key={p.id} className="hover:bg-[#FAF7F2] transition">
                              <td className="p-3 flex items-center gap-2.5">
                                <img src={p.images.front} alt={p.name} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                                <div>
                                  <p className="font-semibold text-[#2D1A1E]">{p.name}</p>
                                  <p className="text-[10px] text-[#8C6D62]">{p.category} • {p.metalColour}</p>
                                </div>
                              </td>
                              <td className="p-3 font-mono text-[11px] text-[#8C6D62]">{p.sku}</td>
                              <td className="p-3">
                                <button
                                  type="button"
                                  onClick={() => handleOpenImageManager(p)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FAF6F0] hover:bg-[#F1E7DC] border border-[#EDE4DA] text-[10px] font-semibold text-[#53101B] cursor-pointer transition"
                                  title="Upload or edit separate angle images"
                                >
                                  <Images size={12} className="text-[#7E192B]" />
                                  <span>{photoCount}/6</span>
                                </button>
                              </td>
                              <td className="p-3 font-bold text-[#53101B]">
                                {isEditing ? (
                                  <input
                                    type="number"
                                    min={0}
                                    value={editPrice}
                                    onChange={(e) => setEditPrice(Number(e.target.value))}
                                    className="w-20 px-2 py-1 border rounded text-xs bg-white"
                                  />
                                ) : (
                                  `₹${p.price}`
                                )}
                              </td>
                              <td className="p-3">
                                {isEditing ? (
                                  <input
                                    type="number"
                                    min={0}
                                    value={editStock}
                                    onChange={(e) => setEditStock(Number(e.target.value))}
                                    className="w-16 px-2 py-1 border rounded text-xs bg-white"
                                  />
                                ) : (
                                  <span className={p.stockQuantity <= 5 ? 'text-amber-700 font-bold' : ''}>
                                    {p.stockQuantity} pcs
                                  </span>
                                )}
                              </td>
                              <td className="p-3">
                                {p.stockQuantity <= 3 ? (
                                  <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                                    Critical Stock
                                  </span>
                                ) : p.stockQuantity <= 5 ? (
                                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                    Low Stock
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-emerald-700 font-medium">In Stock</span>
                                )}
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-1.5">
                                  {isEditing ? (
                                    <button
                                      disabled={isSavingEdit}
                                      onClick={() => void handleSaveEdit(p)}
                                      className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-[11px] font-semibold cursor-pointer disabled:opacity-60"
                                    >
                                      Save
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handleStartEdit(p)}
                                      className="p-1 text-[#8C6D62] hover:text-[#7E192B] cursor-pointer"
                                      title="Edit Price / Stock"
                                    >
                                      <Edit size={14} />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleOpenImageManager(p)}
                                    className="p-1 text-[#8C6D62] hover:text-[#7E192B] cursor-pointer"
                                    title="Manage Separate Images"
                                  >
                                    <Images size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* CUSTOMERS TAB */}
              {activeAdminTab === 'customers' && (
                <div className="space-y-4 text-xs">
                  <p className="text-[#8C6D62]">Registered and guest customer profiles</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center font-bold">
                          GS
                        </div>
                        <div>
                          <h4 className="font-bold text-[#2D1A1E]">Gaurangi Sharma</h4>
                          <p className="text-[11px] text-[#8C6D62]">gaurangisharmaa4@gmail.com</p>
                        </div>
                      </div>
                      <div className="text-[11px] text-[#5C453C] space-y-1 pt-2 border-t border-[#F0E8DF]">
                        <p>Phone: +91 98210 44520</p>
                        <p>City: Bengaluru, Karnataka (560001)</p>
                        <p className="font-semibold text-[#53101B]">Total Orders: {orders.length}</p>
                        <p className="font-semibold text-[#53101B]">
                          Lifetime Spend: ₹{orders.reduce((sum, o) => sum + o.total, 0).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center font-bold">
                          AS
                        </div>
                        <div>
                          <h4 className="font-bold text-[#2D1A1E]">Ananya Sharma</h4>
                          <p className="text-[11px] text-[#8C6D62]">ananya.s@outlook.com</p>
                        </div>
                      </div>
                      <div className="text-[11px] text-[#5C453C] space-y-1 pt-2 border-t border-[#F0E8DF]">
                        <p>Phone: +91 98765 43210</p>
                        <p>City: Mumbai, Maharashtra (400001)</p>
                        <p className="font-semibold text-[#53101B]">Total Orders: 2</p>
                        <p className="font-semibold text-[#53101B]">Lifetime Spend: ₹1,698</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
