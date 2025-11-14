# VANHSYA Website - Netlify Deployment Guide

## 🚀 Quick Deployment Steps

### Method 1: Drag & Drop Deployment (Recommended)

1. **Build the Project**
   ```bash
   cd /path/to/vanhsya-website
   npm install
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `.next` folder to Netlify
   - Your site will be deployed instantly!

### Method 2: Git Integration

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import from Git"
   - Connect your GitHub repository
   - Use these build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `.next`
     - **Node version**: `18`

## 📁 Project Structure

```
vanhsya-website/
├── .next/                 # Build output (deploy this folder)
├── src/                   # Source code
├── public/               # Static assets
├── netlify.toml          # Netlify configuration
├── _redirects            # Routing configuration
└── package.json          # Dependencies
```

## ⚙️ Configuration Files

### netlify.toml
```toml
[build]
  publish = ".next"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
  NPM_VERSION = "9"
```

### _redirects
```
/*    /index.html   200
```

## 🔧 Build Configuration

The project is configured for static export with:
- **Output**: Static files in `.next` directory
- **Routing**: Client-side routing with fallback to index.html
- **Assets**: Optimized images and static files
- **Performance**: Code splitting and lazy loading

## 🌐 Environment Variables

If you need environment variables:

1. **In Netlify Dashboard**:
   - Go to Site settings → Environment variables
   - Add your variables (e.g., API keys, database URLs)

2. **Local Development**:
   - Copy `.env.example` to `.env.local`
   - Add your local environment variables

## 📊 Performance Optimizations

The build includes:
- ✅ Code splitting and lazy loading
- ✅ Image optimization
- ✅ CSS and JS minification
- ✅ Static asset caching
- ✅ Gzip compression
- ✅ SEO optimization

## 🔍 Troubleshooting

### Common Issues:

1. **Build Fails**
   ```bash
   # Clear cache and rebuild
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **Routing Issues**
   - Ensure `_redirects` file is in the root directory
   - Check `netlify.toml` redirect configuration

3. **Environment Variables**
   - Prefix client-side variables with `NEXT_PUBLIC_`
   - Set variables in Netlify dashboard for production

### Build Commands:
```bash
# Development
npm run dev

# Production build
npm run build

# Start production server locally
npm run start

# Lint code
npm run lint
```

## 🎯 Deployment Checklist

- [ ] Project builds successfully (`npm run build`)
- [ ] All environment variables configured
- [ ] `netlify.toml` and `_redirects` files present
- [ ] Static assets in `public/` directory
- [ ] No build errors or warnings
- [ ] Test locally with `npm run start`

## 📱 Post-Deployment

After deployment:
1. Test all pages and functionality
2. Check mobile responsiveness
3. Verify forms and interactive elements
4. Test performance with Lighthouse
5. Set up custom domain (if needed)

## 🔗 Useful Links

- [Netlify Documentation](https://docs.netlify.com/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [VANHSYA Website](https://your-site-name.netlify.app)

---

**Ready to deploy!** 🚀

The VANHSYA website is fully optimized and ready for production deployment on Netlify.