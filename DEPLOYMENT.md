# Vanhsya Website Deployment Guide

## Overview
This document provides comprehensive instructions for deploying the Vanhsya website, a Next.js application with modern features and optimizations.

## Prerequisites

### System Requirements
- Node.js 18.17 or later
- npm 9.0 or later
- Git

### Environment Setup
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd vanhsya-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development Setup

### Local Development
1. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

2. For custom port:
   ```bash
   npm run dev -- --port 3010
   ```

### Environment Variables
Create a `.env.local` file in the root directory with required environment variables:
```env
NODE_ENV=development
# Add other environment variables as needed
```

## Build Process

### Production Build
1. Create an optimized production build:
   ```bash
   npm run build
   ```

2. Test the production build locally:
   ```bash
   npm start
   ```

### Build Optimization Features
- **Image Optimization**: WebP and AVIF formats with caching
- **Code Splitting**: Automatic bundle optimization
- **Tree Shaking**: Unused code elimination
- **Minification**: JavaScript and CSS compression
- **Package Optimization**: Optimized imports for lucide-react and framer-motion

## Deployment Options

### Vercel Deployment (Recommended)

#### Automatic Deployment
1. Connect your repository to Vercel
2. Vercel will automatically detect Next.js and use optimal settings
3. Each push to main branch triggers automatic deployment

#### Manual Deployment
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel --prod
   ```

#### Vercel Configuration
The `vercel.json` file includes:
- **Security Headers**: XSS protection, content type options, frame options
- **Caching Strategy**: Optimized cache control for static assets
- **Function Configuration**: 30-second timeout for API routes
- **Rewrites**: SEO-friendly URL routing

### Other Deployment Platforms

#### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Node version: 18.x

#### Docker Deployment
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Configuration Files

### next.config.js
Key optimizations:
- **Image Configuration**: Remote patterns for Unsplash
- **Performance**: SWC minification, compression enabled
- **Security**: Powered-by header disabled
- **Experimental Features**: Package import optimization

### Security Headers
Implemented via Vercel configuration:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Strict-Transport-Security: HTTPS enforcement
- Referrer-Policy: strict-origin-when-cross-origin

## Performance Optimizations

### Implemented Optimizations
1. **Image Optimization**: WebP/AVIF formats with caching
2. **Code Splitting**: Dynamic imports for components
3. **Bundle Analysis**: Optimized package imports
4. **Compression**: Gzip/Brotli compression enabled
5. **Caching**: Static asset caching with long TTL

### Performance Monitoring
- Use Vercel Analytics for performance insights
- Monitor Core Web Vitals
- Regular Lighthouse audits

## Troubleshooting

### Common Issues

#### Build Failures
1. **Dependency Issues**: Run `npm ci` to clean install
2. **TypeScript Errors**: Check type definitions
3. **Memory Issues**: Increase Node.js memory limit:
   ```bash
   NODE_OPTIONS="--max-old-space-size=4096" npm run build
   ```

#### Runtime Issues
1. **Image Loading**: Verify remote patterns in next.config.js
2. **API Routes**: Check function timeout settings
3. **Hydration Errors**: Ensure server/client rendering consistency

### Debugging
1. Enable verbose logging:
   ```bash
   DEBUG=* npm run build
   ```

2. Check build output for warnings and errors
3. Use browser developer tools for client-side issues

## Maintenance

### Regular Updates
1. **Dependencies**: Monthly security updates
   ```bash
   npm audit
   npm update
   ```

2. **Next.js Updates**: Follow Next.js upgrade guide
3. **Security Patches**: Apply immediately when available

### Monitoring
- Set up error tracking (Sentry, LogRocket)
- Monitor performance metrics
- Regular security audits

## Support
For deployment issues or questions, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Vercel Documentation: https://vercel.com/docs
- Project repository issues

## Changelog
- **v1.0**: Initial deployment configuration
- **v1.1**: Added security headers and performance optimizations
- **v1.2**: Updated dependencies and fixed accessibility issues