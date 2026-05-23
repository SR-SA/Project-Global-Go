# Global Go - Vercel Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Validate Configuration
```bash
npm run validate
```

### 3. Deploy to Vercel
```bash
# For production deployment
npm run deploy

# For preview deployment
npm run deploy-preview
```

## 🔧 Configuration Files

### vercel.json
The main configuration file that handles:
- Static file serving with `@vercel/static`
- SPA routing (prevents 404 errors)
- Security headers
- Caching strategies
- Service worker configuration

### Key Features to Prevent 404 Errors:
1. **Filesystem handling first**: `"handle": "filesystem"`
2. **Fallback routing**: All non-static routes redirect to `index.html`
3. **Proper rewrites**: Excludes static assets from SPA routing
4. **Clean URLs**: Removes trailing slashes

## 🛠️ Troubleshooting 404 Errors

### Common Causes:
1. **Missing index.html**: Ensure your main HTML file exists
2. **Incorrect routing**: Check vercel.json rewrites configuration
3. **Static assets not found**: Verify CSS, JS, and asset paths
4. **Service worker conflicts**: Ensure SW doesn't interfere with routing

### Solutions:

#### Option 1: Use Current Configuration
The current `vercel.json` is optimized for SPA routing with fallbacks.

#### Option 2: Use Alternative Configuration
If you're still getting 404s, replace `vercel.json` with `vercel-alt.json`:
```bash
cp vercel-alt.json vercel.json
```

#### Option 3: Manual Vercel CLI Deployment
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## 📁 Project Structure
```
global-go/
├── index.html          # Main entry point
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
├── vercel.json        # Vercel configuration
├── package.json       # Dependencies and scripts
├── css/               # Stylesheets
├── js/                # JavaScript files
├── assets/            # Images and other assets
└── *.html             # Other HTML pages
```

## 🔍 Debugging Steps

1. **Check Build Logs**:
   ```bash
   vercel logs [deployment-url]
   ```

2. **Test Locally**:
   ```bash
   npm start
   # Visit http://localhost:3000
   ```

3. **Validate Configuration**:
   ```bash
   npm run validate
   ```

4. **Check Network Tab**: Open browser DevTools and check for 404s

## 🌐 Environment Variables

If your app needs environment variables, add them in Vercel dashboard or via CLI:
```bash
vercel env add VARIABLE_NAME
```

## 📝 Deployment Checklist

- [ ] `index.html` exists and is valid
- [ ] `vercel.json` is properly configured
- [ ] All static assets (CSS, JS, images) are accessible
- [ ] Service worker is configured correctly
- [ ] No console errors in browser
- [ ] All routes work correctly (no 404s)
- [ ] PWA manifest is valid

## 🆘 Still Getting 404s?

1. Check the exact URL causing the 404
2. Verify the file exists in your repository
3. Check browser network tab for the actual request
4. Ensure vercel.json rewrites are working
5. Try the alternative vercel.json configuration

## 📞 Support

If you continue to experience issues:
1. Check Vercel's deployment logs
2. Verify your domain configuration
3. Test with a fresh deployment
4. Contact Vercel support if needed

---

**Last Updated**: September 2024
**Version**: 1.0.0
