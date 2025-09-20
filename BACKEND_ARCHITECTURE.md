# Vanhsya Backend Architecture Documentation

## Overview

This document provides a comprehensive overview of the Vanhsya backend architecture, designed to be secure, scalable, and production-ready for handling immigration services and AI-powered tools.

## Architecture Components

### 1. API Layer (`src/app/api/`)

The API layer follows a robust, standardized approach with proper error handling, validation, and logging.

#### Core API Endpoints

- **Contact API** (`/api/contact`) - Handles contact form submissions with validation and email notifications
- **Eligibility API** (`/api/eligibility`) - Immigration eligibility assessment with comprehensive scoring
- **Chat API** (`/api/chat`) - AI-powered chat functionality for user assistance
- **Health API** (`/api/health`) - System health monitoring and diagnostics
- **Authentication API** (`/api/auth`) - User authentication and session management
- **Analytics API** (`/api/analytics`) - Event tracking and analytics data collection
- **Documents API** (`/api/documents`) - Document management and processing
- **Testimonials API** (`/api/testimonials`) - Customer testimonials and success stories
- **Scam Verification API** (`/api/verify-legitimacy`) - Fraud detection and verification

#### API Features

- **Standardized Error Handling**: All APIs use consistent error response format
- **Request Validation**: Comprehensive input validation with detailed error messages
- **Rate Limiting**: Built-in rate limiting to prevent abuse
- **Authentication Middleware**: JWT-based authentication with role-based permissions
- **Logging**: Detailed request/response logging for monitoring and debugging
- **Caching**: Intelligent caching for improved performance

### 2. Database Layer (`src/lib/database/`)

#### Database Configuration (`config.ts`)
- **Multi-database Support**: PostgreSQL and MongoDB connections
- **Connection Pooling**: Optimized connection management
- **Health Checks**: Database connectivity monitoring
- **Migration System**: Automated database schema migrations

#### Data Models (`models.ts`)
Comprehensive data models for all application entities:

- **User Management**: User profiles, preferences, and authentication
- **Contact System**: Contact submissions with status tracking
- **Eligibility Assessments**: Immigration scoring and recommendations
- **Document Checklists**: Personalized document requirements
- **Scam Verification**: Fraud detection and reporting
- **Chat Sessions**: AI chat history and context
- **Testimonials**: Customer success stories and ratings
- **Analytics Events**: User behavior and system metrics
- **Service Inquiries**: Lead management and follow-up
- **System Logs**: Comprehensive audit trail

#### Repository Pattern (`repositories.ts`)
- **Generic Repository**: Base CRUD operations for all entities
- **Specialized Repositories**: Custom methods for specific business logic
- **Error Handling**: Robust error handling with detailed logging
- **Query Optimization**: Efficient database queries with proper indexing

### 3. Security Layer (`src/lib/security/`)

#### Authentication System (`auth.ts`)
- **Password Security**: PBKDF2 hashing with salt
- **JWT Tokens**: Secure token generation and validation
- **Session Management**: Active session tracking and cleanup
- **Role-Based Access Control**: Granular permissions system
- **Rate Limiting**: Authentication attempt limiting
- **Security Logging**: Comprehensive security event logging

#### Security Features
- **Password Strength Validation**: Enforced password complexity
- **Token Expiration**: Automatic token expiry and refresh
- **Permission System**: Fine-grained access control
- **Session Cleanup**: Automatic expired session removal
- **Audit Trail**: Complete security event logging

### 4. Services Layer (`src/lib/services/`)

#### Logging Service (`logger.ts`)
- **Multi-destination Logging**: Console and database logging
- **Log Levels**: Debug, info, warn, error, fatal
- **Structured Logging**: JSON-formatted logs with metadata
- **Performance Monitoring**: Request timing and metrics
- **Error Tracking**: Detailed error capture and reporting

#### Email Service (`email.ts`)
- **Template System**: HTML and text email templates
- **Multi-provider Support**: SendGrid integration with fallback
- **Email Validation**: Comprehensive email address validation
- **Template Rendering**: Dynamic content interpolation
- **Delivery Tracking**: Email send status monitoring

### 5. Monitoring & Health (`src/lib/monitoring/`)

#### Health Monitoring (`health.ts`)
- **System Health Checks**: Database, memory, disk, external APIs
- **Performance Metrics**: Response times, error rates, resource usage
- **Alerting System**: Webhook and email alerts for issues
- **Health Dashboard**: Real-time system status monitoring
- **Automatic Recovery**: Self-healing capabilities where possible

#### Monitoring Features
- **Database Health**: Connection status and query performance
- **Memory Monitoring**: Heap usage and garbage collection metrics
- **External API Health**: Third-party service availability
- **Disk Space Monitoring**: Storage usage alerts
- **Performance Tracking**: Request/response time monitoring

### 6. Performance Optimization (`src/lib/performance/`)

#### Caching System (`cache.ts`)
- **Multi-layer Caching**: Memory and Redis caching
- **LRU Eviction**: Intelligent cache eviction policies
- **Cache Statistics**: Hit rates and performance metrics
- **TTL Management**: Flexible expiration policies
- **Cache Invalidation**: Pattern-based cache clearing

#### Performance Features
- **Response Caching**: API response caching for improved speed
- **Database Query Caching**: Reduced database load
- **CDN Integration**: Edge caching for global performance
- **Compression**: Response compression for bandwidth optimization
- **Connection Pooling**: Efficient database connection management

## Data Flow Architecture

### Request Processing Flow

1. **Request Reception**: Incoming HTTP requests are received by Next.js API routes
2. **Middleware Processing**: Authentication, rate limiting, and logging middleware
3. **Request Validation**: Input validation using standardized rules
4. **Business Logic**: Core application logic execution
5. **Database Operations**: Data persistence and retrieval
6. **Response Generation**: Standardized response formatting
7. **Logging & Monitoring**: Request completion logging and metrics

### Authentication Flow

1. **Login Request**: User credentials validation
2. **Password Verification**: Secure password hashing comparison
3. **Token Generation**: JWT token creation with user claims
4. **Session Creation**: Active session tracking
5. **Response**: Token and user information return
6. **Subsequent Requests**: Token validation and user context

### Data Processing Flow

1. **Input Validation**: Comprehensive request validation
2. **Business Logic**: Core processing logic
3. **Database Transaction**: Atomic data operations
4. **Cache Updates**: Cache invalidation and updates
5. **Event Logging**: Audit trail creation
6. **Response Formatting**: Standardized response structure

## Security Architecture

### Authentication & Authorization
- **JWT-based Authentication**: Stateless token authentication
- **Role-based Access Control**: Granular permission system
- **Session Management**: Active session tracking
- **Password Security**: PBKDF2 hashing with salt
- **Rate Limiting**: Brute force protection

### Data Protection
- **Input Validation**: SQL injection and XSS prevention
- **Data Encryption**: Sensitive data encryption at rest
- **Secure Headers**: Security headers for all responses
- **CORS Configuration**: Proper cross-origin resource sharing
- **Environment Variables**: Secure configuration management

### Monitoring & Auditing
- **Security Event Logging**: Comprehensive audit trail
- **Failed Login Tracking**: Suspicious activity detection
- **Permission Violations**: Unauthorized access logging
- **Data Access Logging**: Sensitive data access tracking

## Scalability Considerations

### Horizontal Scaling
- **Stateless Design**: No server-side session storage
- **Database Connection Pooling**: Efficient connection management
- **Caching Strategy**: Multi-layer caching for performance
- **Load Balancing**: Ready for multiple server instances

### Performance Optimization
- **Database Indexing**: Optimized query performance
- **Query Optimization**: Efficient database operations
- **Response Caching**: Reduced server load
- **CDN Integration**: Global content delivery

### Resource Management
- **Memory Management**: Efficient memory usage
- **Connection Pooling**: Database connection optimization
- **Cache Management**: Intelligent cache eviction
- **Background Processing**: Asynchronous task handling

## Deployment Architecture

### Environment Configuration
- **Development**: Local development with mock services
- **Staging**: Production-like environment for testing
- **Production**: Fully optimized production deployment

### Infrastructure Requirements
- **Database**: PostgreSQL 13+ or MongoDB 4.4+
- **Cache**: Redis 6+ (optional but recommended)
- **Email Service**: SendGrid or similar SMTP service
- **Monitoring**: Application performance monitoring tools

### Environment Variables
```env
# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/vanhsya
MONGODB_URL=mongodb://localhost:27017/vanhsya

# Authentication
JWT_SECRET=your-secure-jwt-secret
ENCRYPTION_SALT=your-encryption-salt

# Email Service
SENDGRID_API_KEY=your-sendgrid-api-key
FROM_EMAIL=noreply@vanhsya.com
CONTACT_NOTIFICATION_EMAIL=team@vanhsya.com

# Monitoring
ALERT_EMAIL=admin@vanhsya.com
WEBHOOK_URL=https://your-webhook-url.com

# External Services
OPENAI_API_KEY=your-openai-api-key (optional)
```

## API Documentation

### Standard Response Format
```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string,
  "errors": ValidationError[],
  "meta": {
    "timestamp": string,
    "requestId": string,
    "version": string
  }
}
```

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message",
      "code": "ERROR_CODE"
    }
  ],
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "abc123",
    "version": "1.0.0"
  }
}
```

## Maintenance & Operations

### Logging
- **Structured Logging**: JSON-formatted logs with metadata
- **Log Levels**: Appropriate log levels for different events
- **Log Rotation**: Automatic log file rotation
- **Centralized Logging**: Aggregated logs for analysis

### Monitoring
- **Health Checks**: Automated system health monitoring
- **Performance Metrics**: Response times and error rates
- **Resource Monitoring**: CPU, memory, and disk usage
- **Alert System**: Automated alerting for issues

### Backup & Recovery
- **Database Backups**: Regular automated backups
- **Configuration Backups**: Environment and configuration backups
- **Disaster Recovery**: Recovery procedures and documentation
- **Data Retention**: Appropriate data retention policies

## Development Guidelines

### Code Organization
- **Modular Architecture**: Clear separation of concerns
- **TypeScript**: Full type safety throughout the application
- **Error Handling**: Comprehensive error handling patterns
- **Testing**: Unit and integration testing strategies

### Best Practices
- **Security First**: Security considerations in all development
- **Performance Optimization**: Efficient code and database queries
- **Documentation**: Comprehensive code and API documentation
- **Code Review**: Peer review process for all changes

### Contributing
- **Code Standards**: Consistent coding standards and formatting
- **Git Workflow**: Structured git workflow with proper branching
- **Testing Requirements**: Mandatory testing for new features
- **Documentation Updates**: Keep documentation current with changes

## Troubleshooting

### Common Issues
- **Database Connection**: Connection pool exhaustion
- **Memory Leaks**: Monitoring and prevention strategies
- **Performance Degradation**: Identification and resolution
- **Security Incidents**: Response and mitigation procedures

### Debugging Tools
- **Logging Analysis**: Log analysis and debugging techniques
- **Performance Profiling**: Performance bottleneck identification
- **Database Monitoring**: Query performance analysis
- **Health Monitoring**: System health diagnostics

## Future Enhancements

### Planned Features
- **Real-time Notifications**: WebSocket-based notifications
- **Advanced Analytics**: Enhanced analytics and reporting
- **Machine Learning**: AI-powered features and recommendations
- **Mobile API**: Dedicated mobile application API

### Scalability Improvements
- **Microservices**: Migration to microservices architecture
- **Event-driven Architecture**: Asynchronous event processing
- **Advanced Caching**: Distributed caching strategies
- **Global Distribution**: Multi-region deployment

---

This documentation provides a comprehensive overview of the Vanhsya backend architecture. For specific implementation details, refer to the individual source files and their inline documentation.