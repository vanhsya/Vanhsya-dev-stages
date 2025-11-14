# VANHSYA Immigration Services

A cutting-edge, AI-powered immigration services platform built with Next.js 15, React 19, and advanced web technologies. VANHSYA revolutionizes immigration consulting through intelligent automation, real-time analytics, and seamless user experiences.

## 🚀 Key Features

### Core Platform
- **AI-Powered Immigration Assistant**: Intelligent chatbot for personalized guidance
- **Real-Time Eligibility Calculator**: Dynamic assessment based on user profiles
- **Document Analysis & Verification**: Automated document processing with fraud detection
- **Multi-Country Immigration Support**: Comprehensive coverage for 50+ countries
- **Secure Payment Processing**: Stripe integration with multiple payment methods

### Technical Excellence
- **Modern Stack**: Next.js 15 with App Router, React 19, TypeScript
- **Performance Optimized**: Image optimization, code splitting, and advanced caching
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: WCAG 2.1 AA compliant with comprehensive ARIA support
- **SEO Optimized**: Advanced meta tags, structured data, and dynamic sitemaps
- **Security**: Enterprise-grade security with comprehensive headers and encryption

### Advanced Features
- **Lucky Draw System**: Interactive gaming experience with real rewards
- **Quantum Analytics**: Real-time immigration data visualization
- **AI Load Balancing**: Intelligent distribution of AI processing tasks
- **Multi-Language Support**: Global accessibility with 15+ languages
- **Progressive Web App**: Offline functionality and native app experience

## 🛠️ Technology Stack

### Frontend Framework
- **Next.js 15.5.3**: App Router with Server Components
- **React 19.1.1**: Latest React with concurrent features
- **TypeScript 5.9.2**: Type-safe development

### UI & Styling
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **Framer Motion**: Advanced animations and transitions
- **Lucide React 0.544.0**: Modern icon library
- **Heroicons**: Additional icon set

### Backend & APIs
- **Node.js/Express**: Custom server implementation
- **MongoDB/PostgreSQL**: Database support
- **JWT Authentication**: Secure user sessions
- **Stripe**: Payment processing
- **OpenAI API**: AI-powered features

### Development Tools
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Husky**: Git hooks for quality control
- **Jest**: Testing framework

### Deployment & Infrastructure
- **Vercel**: Primary deployment platform
- **Netlify**: Alternative deployment option
- **Docker**: Containerization support
- **AWS S3**: File storage
- **Cloudflare**: CDN and security

## 📋 System Requirements

### Minimum Requirements
- **Node.js**: 18.17.0 or later
- **npm**: 9.0.0 or later
- **Git**: 2.30.0 or later
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space

### Recommended Environment
- **Node.js**: 20.x LTS
- **npm**: Latest stable version
- **Git**: Latest stable version
- **VS Code**: With recommended extensions

## 🚀 Quick Start Guide

### 1. Environment Setup
```bash
# Clone the repository
git clone <repository-url>
cd vanhsya-website

# Install dependencies
npm install
```

### 2. Environment Configuration
```bash
# Copy environment template
cp ../02-ENVIRONMENT-FILES/.env.example .env.local

# Edit environment variables
nano .env.local
```

### 3. Database Setup (Optional)
```bash
# For local development with MongoDB
brew install mongodb-community
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 4. Development Server
```bash
# Start development server
npm run dev

# Server will be available at:
# http://localhost:3000 (Next.js App)
# http://localhost:3001 (Custom Express Server)
```

### 5. Health Check
```bash
# Verify installation
curl http://localhost:3000/healthz
curl http://localhost:3000/api/test
```

## 📝 Available Scripts

### Development
```bash
npm run dev          # Start development server with hot reload
npm run dev:server   # Start custom Express server only
npm run clean        # Clean build artifacts and cache
```

### Building & Production
```bash
npm run build        # Create optimized production build
npm run start        # Start production server
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run ESLint for code quality checks
npm run lint:fix     # Automatically fix ESLint issues
npm run type-check   # Run TypeScript type checking
npm run format       # Format code with Prettier
```

### Testing & Validation
```bash
npm run test         # Run test suite
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate test coverage report
npm run health-check # Run health checks
```

### Database & Deployment
```bash
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run deploy       # Deploy to production
npm run deploy:staging # Deploy to staging environment
```

### Maintenance
```bash
npm run backup       # Create backup of current state
npm run cleanup      # Clean temporary files and cache
npm run audit        # Audit dependencies for security issues
```

## 🏗️ Project Architecture

```
vanhsya-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication routes
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── api/               # API routes
│   │   │   ├── analytics/     # Analytics endpoints
│   │   │   ├── auth/          # Authentication APIs
│   │   │   ├── chat/          # AI Chat APIs
│   │   │   ├── payments/      # Payment processing
│   │   │   └── health/        # Health monitoring
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Base UI components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   └── ai/               # AI-specific components
│   ├── lib/                  # Utility libraries
│   │   ├── services/         # External service integrations
│   │   ├── utils/            # Helper functions
│   │   ├── hooks/            # Custom React hooks
│   │   └── config/           # Configuration files
│   ├── data/                 # Static data and constants
│   ├── types/                # TypeScript type definitions
│   └── styles/               # Additional stylesheets
├── server/                   # Custom Express server
│   ├── config/              # Server configuration
│   ├── middleware/          # Server middleware
│   ├── routes/              # API routes
│   └── utils/               # Server utilities
├── public/                  # Static assets
│   ├── images/              # Image assets
│   ├── icons/               # Icon files
│   └── fonts/               # Custom fonts
├── docs/                    # Documentation
├── tests/                   # Test files
├── scripts/                 # Build and deployment scripts
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md               # This file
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