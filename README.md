# Vanhsya Website

A modern, high-performance immigration services website built with Next.js 15, React 19, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Next.js 15 with App Router, React 19, TypeScript
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: Image optimization, code splitting, and caching
- **Accessibility**: WCAG compliant with proper ARIA labels
- **SEO Optimized**: Meta tags, structured data, and sitemap
- **Security**: Comprehensive security headers and best practices
- **Interactive Components**: Framer Motion animations and Lucide icons

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3
- **Runtime**: React 19.1.1
- **Language**: TypeScript 5.9.2
- **Styling**: Tailwind CSS 3.4.17
- **Icons**: Lucide React 0.544.0
- **Animations**: Framer Motion
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

- Node.js 18.17 or later
- npm 9.0 or later
- Git

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vanhsya-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 🏗️ Project Structure

```
vanhsya-website/
├── src/
│   ├── app/                 # App Router pages
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   └── components/         # Reusable components
├── public/                 # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── vercel.json           # Vercel deployment config
└── DEPLOYMENT.md         # Detailed deployment guide
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
NODE_ENV=development
# Add your environment variables here
```

### Next.js Configuration
Key features in `next.config.js`:
- Image optimization with WebP/AVIF support
- Package import optimization
- Security headers
- Performance optimizations

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Vercel automatically detects Next.js configuration
3. Deploy with zero configuration

### Manual Deployment
```bash
npm run build
npm start
```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## 🔒 Security Features

- Content Security Policy headers
- XSS protection
- Frame options protection
- HTTPS enforcement
- Secure referrer policy

## ⚡ Performance Features

- **Image Optimization**: Automatic WebP/AVIF conversion
- **Code Splitting**: Dynamic imports and lazy loading
- **Caching**: Optimized cache headers
- **Compression**: Gzip/Brotli compression
- **Bundle Optimization**: Tree shaking and minification

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: System preference support
- **Custom Components**: Reusable UI components

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build test
npm run build
```

## 📊 Performance Monitoring

- Vercel Analytics integration
- Core Web Vitals tracking
- Lighthouse CI integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is proprietary and confidential.

## 🆘 Support

For support and questions:
- Check the [DEPLOYMENT.md](./DEPLOYMENT.md) guide
- Review Next.js documentation
- Contact the development team

## 📈 Changelog

### v1.2.0 (Latest)
- ✅ Fixed accessibility issues (ARIA labels)
- ✅ Updated dependencies to latest versions
- ✅ Enhanced security headers
- ✅ Optimized build configuration
- ✅ Added comprehensive deployment documentation

### v1.1.0
- Added performance optimizations
- Implemented security headers
- Enhanced image optimization

### v1.0.0
- Initial release
- Core website functionality
- Responsive design implementation