# Hosting GVE Jewells on Hostinger

This project builds both the frontend (`dist/`) and the compiled Express server (`server.js`) so you can deploy cleanly on **Node.js 20+**.

## Option 1: Hostinger Node.js Web App / VPS (Recommended)

Use this option if you want the **Admin Portal sign-in**, **separate product image uploads**, and **persistent catalog updates** to work on your live site.

1. Upload the project files to Hostinger (or connect your GitHub repository in hPanel → **Websites → Add Website → Node.js Web App**).
2. Choose **Node.js 20** or **Node.js 22**.
3. Set the build and start commands:
   - **Install command:** `npm install`
   - **Build command:** `npm run build`
   - **Start command:** `npm run start:hostinger` (runs `NODE_ENV=production node server.js`)
4. Add these environment variables in hPanel (do **not** commit real passwords to Git):
   - `NODE_ENV=production`
   - `ADMIN_EMAIL=your-admin-email@example.com`
   - `ADMIN_PASSWORD=your-strong-password`
   - `PORT=` *(only set if Hostinger does not inject `PORT` automatically)*
   - `DATA_DIR=` *(optional: absolute path outside your deploy folder to keep saved catalog data across updates)*
   - `UPLOADS_DIR=` *(optional: absolute path outside your deploy folder to keep uploaded product photos across updates)*
5. Start the app and verify health at `https://yourdomain.com/api/health` (should return `{"ok":true,"mode":"production"}`).

> **Note:** On VPS hosting with PM2, run `npm run build` followed by:
> ```bash
> NODE_ENV=production pm2 start server.js --name gve-jewells
> pm2 save
> ```

## Option 2: Hostinger Shared Hosting (`public_html/`) — Storefront Only

Static shared hosting runs Apache/LiteSpeed without a Node.js backend, so **Admin login and server-side image uploads will not work** in this mode.

1. Run `npm install && npm run build` on your computer.
2. Open Hostinger **File Manager → `public_html/`**.
3. Upload everything **inside** the `dist/` folder (including the hidden `.htaccess` file) into `public_html/`.
4. Confirm `index.html` and `.htaccess` sit directly inside `public_html/`.
