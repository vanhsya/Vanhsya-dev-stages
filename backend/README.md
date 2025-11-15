# VANHSYA Backend API

A comprehensive MongoDB-based backend solution for the VANHSYA Immigration Services platform.

## 🚀 Features

### Core Functionality
- **RESTful API** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT Authentication** with refresh tokens
- **Role-based Authorization** (client, agent, admin)
- **Input Validation** with Joi and express-validator
- **Rate Limiting** and security middleware
- **File Upload** support with Multer
- **Email Integration** with Nodemailer
- **Payment Processing** with Stripe
- **Comprehensive Logging** with Winston

### Database Architecture
- **User Management** with authentication and profiles
- **Immigration Cases** with full lifecycle tracking
- **Payment Processing** with transaction history
- **Document Management** with file uploads
- **Communication Tracking** between clients and agents

### Security Features
- **Helmet.js** security headers
- **CORS** configuration
- **Rate limiting** on sensitive endpoints
- **Password hashing** with bcrypt
- **Account lockout** after failed attempts
- **JWT token** authentication with refresh

### Production Ready
- **Docker containerization**
- **Health checks** and monitoring
- **Graceful shutdown** handling
- **Database backup** and restore
- **Environment-based configuration**
- **Comprehensive error handling**

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB 5.0+
- npm or yarn
- Docker (optional)

## 🛠️ Installation

### Local Development

1. **Clone and navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB** (if running locally)
```bash
# Using MongoDB Community Edition
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

5. **Start development server**
```bash
npm run dev
```

### Docker Deployment

1. **Using Docker Compose (Recommended)**
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down
```

2. **Manual Docker Build**
```bash
# Build image
docker build -t vanhsya-backend .

# Run container
docker run -p 5000:5000 --env-file .env vanhsya-backend
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/vanhsya_dev

# JWT Secrets
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-token-secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://vanhsya.com
```

### Database Connection

The application automatically handles:
- **Connection pooling** with optimal settings
- **Retry logic** with exponential backoff
- **Health monitoring** and reconnection
- **Graceful shutdown** on process termination

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### Get Profile
```http
GET /auth/profile
Authorization: Bearer <jwt_token>
```

#### Update Profile
```http
PUT /auth/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+1234567890"
}
```

#### Change Password
```http
PUT /auth/change-password
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

### Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if applicable)
  ]
}
```

## 🗄️ Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (client|agent|admin),
  isActive: Boolean,
  isEmailVerified: Boolean,
  profile: {
    avatar: String,
    bio: String,
    address: Object,
    preferences: Object
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Immigration Case Collection
```javascript
{
  _id: ObjectId,
  caseNumber: String (unique),
  client: ObjectId (ref: User),
  agent: ObjectId (ref: User),
  caseType: String,
  targetCountry: String,
  status: String,
  documents: Array,
  communications: Array,
  payments: Array,
  timeline: Object,
  createdAt: Date,
  updatedAt: Date
}
```

### Payment Collection
```javascript
{
  _id: ObjectId,
  paymentId: String (unique),
  client: ObjectId (ref: User),
  case: ObjectId (ref: ImmigrationCase),
  amount: Number,
  currency: String,
  status: String,
  paymentMethod: String,
  stripePaymentIntentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

### Authentication & Authorization
- **JWT tokens** with configurable expiration
- **Refresh tokens** for seamless re-authentication
- **Role-based access control** (RBAC)
- **Account lockout** after failed login attempts

### Input Validation
- **Joi schemas** for complex validation
- **Express-validator** for route-level validation
- **Sanitization** of user inputs
- **File upload** restrictions and validation

### Security Headers
- **Helmet.js** for security headers
- **CORS** with configurable origins
- **Rate limiting** on all endpoints
- **Content Security Policy** (CSP)

## 📊 Monitoring & Logging

### Health Checks
```http
GET /health
```

Returns system health information:
```json
{
  "success": true,
  "status": "healthy",
  "uptime": "15 minutes",
  "memory": {
    "used": "45 MB",
    "total": "128 MB"
  },
  "database": {
    "status": "healthy",
    "details": {
      "readyState": 1,
      "host": "localhost",
      "port": 27017
    }
  }
}
```

### Logging
- **Winston** for structured logging
- **Log rotation** with size and time limits
- **Different log levels** (error, warn, info, debug)
- **Request logging** with Morgan

## 💾 Database Backup

### Manual Backup
```bash
# Create backup
node scripts/backup.js create

# Restore backup
node scripts/backup.js restore /path/to/backup

# Schedule automatic backups
node scripts/backup.js schedule
```

### Automated Backups
- **Daily backups** at 2 AM
- **Retention policy** (30 days default)
- **Compression** for storage efficiency
- **Point-in-time recovery** support

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Structure
```
tests/
├── unit/
│   ├── models/
│   ├── controllers/
│   └── middleware/
├── integration/
│   └── routes/
└── fixtures/
    └── testData.js
```

## 🚀 Deployment

### Production Checklist

1. **Environment Configuration**
   - Set `NODE_ENV=production`
   - Configure production MongoDB URI
   - Set strong JWT secrets
   - Configure SMTP settings
   - Set up Stripe production keys

2. **Security**
   - Enable HTTPS
   - Configure firewall rules
   - Set up SSL certificates
   - Review CORS origins

3. **Monitoring**
   - Set up log aggregation
   - Configure health check monitoring
   - Set up alerting for errors
   - Monitor database performance

4. **Backup**
   - Configure automated backups
   - Test restore procedures
   - Set up off-site backup storage

### Docker Production Deployment

```bash
# Production docker-compose
docker-compose -f docker-compose.prod.yml up -d

# Scale backend instances
docker-compose up -d --scale backend=3

# Update deployment
docker-compose pull && docker-compose up -d
```

## 🔧 Frontend Integration

### API Client Setup

```javascript
// Frontend API client example
const API_BASE_URL = 'http://localhost:5000/api/v1';

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  }

  // Authentication methods
  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    this.token = response.data.token;
    localStorage.setItem('token', this.token);
    return response;
  }

  async getProfile() {
    return this.request('/auth/profile');
  }
}

export default new ApiClient();
```

### CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000` (development)
- Your production domain (configure in `.env`)

## 📞 Support

### Common Issues

1. **Connection Refused**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Check firewall settings

2. **Authentication Errors**
   - Verify JWT secrets are set
   - Check token expiration
   - Ensure user account is active

3. **CORS Errors**
   - Add frontend URL to `ALLOWED_ORIGINS`
   - Check request headers
   - Verify credentials setting

### Getting Help

- Check the logs: `docker-compose logs backend`
- Review health endpoint: `GET /health`
- Enable debug logging: `LOG_LEVEL=debug`

## 📄 License

This project is proprietary and confidential.

---

**VANHSYA Backend API v1.0.0**  
Built with ❤️ for immigration services