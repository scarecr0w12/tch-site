# cPanel Deployment Guide for The Core Hosting Website

This guide covers deploying the Next.js website to a cPanel hosting environment.

## Prerequisites

- cPanel hosting with **Node.js Selector** (v18 or higher)
- SSH access (recommended) or File Manager access
- Domain configured in cPanel

## Option 1: Node.js App Deployment (Recommended)

This method supports all features including API routes, contact form, and domain search.

### Step 1: Build the Application Locally

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Prepare deployment package
npm run deploy:prepare
```

This creates a `/deploy` directory with all necessary files.

### Step 2: Upload to cPanel

1. **Via SSH (recommended):**
   ```bash
   # Create app directory
   mkdir -p ~/public_html/app
   
   # Upload using rsync or scp
   rsync -avz ./deploy/ user@server:~/public_html/app/
   ```

2. **Via File Manager:**
   - Zip the `/deploy` folder
   - Upload to `public_html/app` (or your desired location)
   - Extract the zip file

### Step 3: Configure Node.js App in cPanel

1. Go to **cPanel → Software → Setup Node.js App**
2. Click **Create Application**
3. Configure:
   - **Node.js version:** 18.x or higher
   - **Application mode:** Production
   - **Application root:** `/home/username/public_html/app` (your upload path)
   - **Application URL:** Your domain or subdomain
   - **Application startup file:** `server.js`

4. Click **Create**

### Step 4: Install Dependencies on Server

1. In the Node.js App interface, click **Run NPM Install**
   
   Or via SSH:
   ```bash
   cd ~/public_html/app
   source /home/username/nodevenv/app/18/bin/activate
   npm install --production
   ```

### Step 5: Set Environment Variables

In cPanel Node.js App, add these environment variables:

| Variable | Value |
|----------|-------|
| `NODE_ENV` | `production` |
| `PORT` | `3000` (or assigned port) |
| `HOSTNAME` | `0.0.0.0` |
| `NEXT_PUBLIC_SITE_URL` | `https://thecorehosting.net` |
| `WHMCS_API_IDENTIFIER` | Your WHMCS API identifier |
| `WHMCS_API_SECRET` | Your WHMCS API secret |
| `SMTP_HOST` | Your SMTP server |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | Your email |
| `SMTP_PASS` | Your email password |
| `CONTACT_EMAIL` | `support@thecorehosting.net` |

### Step 6: Start the Application

Click **Start App** in the Node.js App interface.

Your site should now be live at your configured domain!

---

## Option 2: Static Export (Limited Features)

Use this if your cPanel doesn't support Node.js. **Note:** API routes won't work.

### Step 1: Configure for Static Export

Edit `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // ... rest of config
};
```

### Step 2: Build Static Files

```bash
npm run build
```

### Step 3: Upload to cPanel

Upload contents of `/out` directory to `public_html`.

### Step 4: Create .htaccess

Create `.htaccess` in `public_html`:
```apache
RewriteEngine On
RewriteBase /

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /$1.html [L]

# Fallback to index
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

---

## Troubleshooting

### Application Won't Start

1. Check Node.js version (must be 18+)
2. Verify `server.js` exists in application root
3. Check error logs in cPanel

### 502 Bad Gateway

1. Application might not be running - restart it
2. Check if port matches cPanel configuration
3. Review application logs

### Static Files Not Loading

1. Verify `.next/static` folder was uploaded
2. Check file permissions (should be 644 for files, 755 for directories)

### Contact Form Not Working

1. Verify SMTP environment variables are set
2. Check that email credentials are correct
3. Some hosts block outgoing SMTP - check with your provider

### Domain Search Not Working

1. Verify WHMCS API credentials are set
2. Check WHMCS API URL is correct
3. Ensure WHMCS API user has required permissions

---

## Maintenance

### Updating the Site

1. Make changes locally
2. Run `npm run deploy:prepare`
3. Upload new files to cPanel
4. Restart the Node.js application

### Viewing Logs

- **cPanel:** Go to Metrics → Errors
- **SSH:** `tail -f ~/public_html/app/logs/app.log`

### Database (SQLite)

The contact form uses SQLite stored at `./data/contacts.db`. Back up this file regularly.

---

## File Structure on Server

```
public_html/app/
├── .next/
│   └── static/        # Static assets
├── public/            # Public files
├── node_modules/      # Dependencies (after npm install)
├── server.js          # Application entry point
├── package.json       # Dependencies list
├── ecosystem.config.js # PM2 config (optional)
└── start.sh           # Startup script
```

