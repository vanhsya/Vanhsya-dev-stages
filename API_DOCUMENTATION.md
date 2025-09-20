# Vanhsya API Documentation

## Overview

The Vanhsya API provides comprehensive endpoints for immigration services, AI-powered tools, and user management. All APIs follow RESTful principles with consistent response formats, proper error handling, and comprehensive validation.

## Base URL

- **Development**: `http://localhost:3000/api`
- **Production**: `https://vanhsya.com/api`

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Standard Response Format

All API responses follow this standard format:

```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string,
  "errors": ValidationError[],
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "abc123",
    "version": "1.0.0"
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Missing or invalid authentication |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |
| 503 | Service Unavailable - System maintenance |

---

## Authentication Endpoints

### POST /api/auth

Authenticate user and obtain JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresAt": "2024-01-02T00:00:00.000Z"
  },
  "message": "Authentication successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Invalid email or password",
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "abc123",
    "version": "1.0.0"
  }
}
```

### GET /api/auth

Get authentication endpoint information.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Auth endpoint available",
    "endpoints": {
      "POST /api/auth": "Authenticate user",
      "GET /api/auth": "Get auth info"
    }
  }
}
```

---

## Contact Endpoints

### POST /api/contact

Submit contact form with comprehensive validation.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Immigration Consultation",
  "message": "I need help with my visa application...",
  "source": "website"
}
```

**Validation Rules:**
- `name`: Required, 2-100 characters
- `email`: Required, valid email format
- `phone`: Optional, max 20 characters
- `subject`: Required, 5-200 characters
- `message`: Required, 10-2000 characters
- `source`: Optional, max 100 characters

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "contact-123",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Immigration Consultation",
    "status": "new",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Contact form submitted successfully. We will get back to you soon!"
}
```

### GET /api/contact

Get contact API information.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Contact API endpoint available",
    "endpoints": {
      "POST /api/contact": "Submit contact form",
      "GET /api/contact": "Get API information"
    },
    "requiredFields": ["name", "email", "subject", "message"],
    "optionalFields": ["phone", "source"]
  }
}
```

---

## Eligibility Assessment Endpoints

### POST /api/eligibility

Calculate immigration eligibility score with comprehensive assessment.

**Request Body:**
```json
{
  "age": 28,
  "education": "bachelors",
  "workExperience": 5,
  "language": {
    "english": 8,
    "french": 6
  },
  "funds": 20000,
  "country": "canada",
  "maritalStatus": "single",
  "hasChildren": false
}
```

**Validation Rules:**
- `age`: Required, 18-65
- `education`: Required, string (phd, masters, bachelors, diploma, certificate, high_school)
- `workExperience`: Required, 0-50 years
- `language`: Required, object with english score (required) and optional french score
- `funds`: Required, minimum 0
- `country`: Required, string
- `maritalStatus`: Optional, string
- `hasChildren`: Optional, boolean

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 89,
    "eligible": true,
    "breakdown": {
      "age": 12,
      "education": 21,
      "workExperience": 15,
      "language": 24,
      "funds": 5
    },
    "recommendations": [
      "Consider applying through Express Entry",
      "Your language scores are excellent"
    ],
    "nextSteps": [
      "Prepare and gather all required documents",
      "Create your Express Entry profile",
      "Wait for an Invitation to Apply (ITA)",
      "Submit your complete application within 60 days of receiving ITA"
    ]
  },
  "message": "Eligibility assessment completed"
}
```

### GET /api/eligibility

Get eligibility API information.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Eligibility Assessment API is available",
    "supportedCountries": [
      "Canada",
      "Australia",
      "New Zealand",
      "United Kingdom",
      "United States"
    ],
    "scoringFactors": [
      "Age (max 12 points)",
      "Education (max 25 points)",
      "Work Experience (max 15 points)",
      "Language Skills (max 28 points)",
      "Settlement Funds (pass/fail)"
    ],
    "minimumScore": 67,
    "endpoints": {
      "POST /api/eligibility": "Calculate eligibility score",
      "GET /api/eligibility": "Get API information"
    }
  }
}
```

---

## Document Checklist Endpoints

### POST /api/generate-checklist

Generate personalized document checklist based on user profile.

**Request Body:**
```json
{
  "country": "canada",
  "visaType": "express_entry",
  "personalInfo": {
    "age": 28,
    "maritalStatus": "married",
    "hasChildren": true,
    "education": "bachelors"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "passport",
        "name": "Valid Passport",
        "description": "Current passport with at least 6 months validity",
        "required": true,
        "category": "identity",
        "deadline": "Before application submission",
        "tips": [
          "Ensure passport has blank pages",
          "Check expiration date"
        ],
        "alternatives": []
      }
    ],
    "timeline": [
      {
        "phase": "Document Collection",
        "duration": "2-4 months",
        "tasks": [
          "Gather required documents",
          "Get translations and authentications",
          "Complete application forms"
        ]
      }
    ],
    "totalEstimatedTime": "8-12 months"
  },
  "message": "Document checklist generated successfully"
}
```

---

## Chat Endpoints

### POST /api/chat

Send message to AI assistant for immigration guidance.

**Request Body:**
```json
{
  "message": "What documents do I need for Canadian immigration?",
  "context": "express_entry",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "response": "For Canadian Express Entry, you'll need several key documents...",
    "context": "express_entry",
    "suggestions": [
      "Document checklist",
      "Eligibility assessment",
      "Processing times"
    ]
  },
  "message": "AI response generated successfully"
}
```

---

## Scam Verification Endpoints

### POST /api/verify-legitimacy

Verify legitimacy of immigration-related content to prevent fraud.

**Request Body:**
```json
{
  "type": "url",
  "content": "https://suspicious-immigration-site.com",
  "additionalInfo": {
    "companyName": "Fake Immigration Services",
    "contactInfo": "fake@email.com"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "riskLevel": "high",
    "score": 85,
    "flags": [
      "Domain registered recently",
      "No official government affiliation",
      "Suspicious contact information"
    ],
    "recommendations": [
      "Avoid this service",
      "Use only official government websites",
      "Consult with licensed immigration consultants"
    ],
    "verified": false
  },
  "message": "Legitimacy verification completed"
}
```

### GET /api/verify-legitimacy

Get scam verification API information.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Legitimacy Verification API is available",
    "supportedTypes": [
      "url - Verify website legitimacy",
      "email - Analyze email content for scams",
      "company - Check company credentials",
      "offer - Evaluate immigration offers"
    ],
    "riskLevels": [
      "low (0-24) - Generally safe",
      "medium (25-49) - Exercise caution",
      "high (50-74) - High risk, avoid",
      "critical (75+) - Definite scam, report"
    ]
  }
}
```

---

## Testimonials Endpoints

### GET /api/testimonials

Get published customer testimonials and success stories.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "testimonial-123",
      "name": "Sarah Johnson",
      "countryFrom": "India",
      "countryTo": "Canada",
      "service": "Express Entry",
      "months": 8,
      "quote": "Vanhsya made my immigration journey smooth and stress-free..."
    }
  ]
}
```

---

## Analytics Endpoints

### POST /api/analytics

Track user events and analytics data.

**Request Body:**
```json
{
  "event": "page_view",
  "page": "/services",
  "properties": {
    "source": "google",
    "campaign": "immigration_services"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "eventId": "event-123",
    "timestamp": "2024-01-01T00:00:00.000Z"
  },
  "message": "Event logged successfully"
}
```

### GET /api/analytics

Get analytics API information.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Analytics API is available",
    "supportedEvents": [
      "page_view",
      "button_click",
      "form_submit",
      "download",
      "contact"
    ]
  }
}
```

---

## Health Monitoring Endpoints

### GET /api/health

Get comprehensive system health status.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "uptime": 86400,
    "version": "1.0.0",
    "environment": "production",
    "checks": [
      {
        "name": "database",
        "status": "healthy",
        "message": "Database connection is healthy",
        "responseTime": 15,
        "lastChecked": "2024-01-01T00:00:00.000Z",
        "metadata": {
          "activeConnections": 5,
          "maxConnections": 20
        }
      },
      {
        "name": "memory",
        "status": "healthy",
        "message": "Memory usage is normal",
        "lastChecked": "2024-01-01T00:00:00.000Z",
        "metadata": {
          "heapUsed": 45,
          "heapTotal": 128,
          "percentage": 35
        }
      }
    ],
    "metrics": {
      "memory": {
        "used": 45,
        "total": 128,
        "percentage": 35
      },
      "cpu": {
        "usage": 15
      },
      "requests": {
        "total": 1250,
        "successful": 1200,
        "failed": 50,
        "averageResponseTime": 120
      },
      "database": {
        "connections": 5,
        "queries": 850,
        "slowQueries": 2
      }
    }
  },
  "message": "Health check completed"
}
```

**Status Codes:**
- `200`: System is healthy
- `503`: System is unhealthy or degraded

---

## Documents Management Endpoints

### POST /api/documents

Process document operations (upload, validation, etc.).

**Request Body:**
```json
{
  "operation": "validate",
  "documentType": "passport",
  "metadata": {
    "country": "canada",
    "expiryDate": "2025-12-31"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "documentId": "doc-123",
    "status": "valid",
    "validationResults": {
      "format": "valid",
      "expiry": "valid",
      "authenticity": "verified"
    }
  },
  "message": "Document processed successfully"
}
```

### GET /api/documents

Get document templates and information.

**Query Parameters:**
- `type`: Document type filter (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "type": "passport",
        "name": "Passport",
        "description": "Valid government-issued passport",
        "requirements": [
          "Must be valid for at least 6 months",
          "Must have blank pages for visa stamps"
        ]
      }
    ]
  }
}
```

---

## Rate Limiting

All endpoints are subject to rate limiting to prevent abuse:

- **Default**: 100 requests per minute per IP
- **Authentication**: 5 login attempts per 15 minutes per IP
- **Contact Forms**: 5 submissions per hour per IP
- **AI Chat**: 20 messages per minute per user

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## Error Handling

### Validation Errors

When request validation fails, the API returns detailed error information:

```json
{
  "success": false,
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "email must be a valid email address",
      "code": "INVALID_EMAIL"
    },
    {
      "field": "age",
      "message": "age must be at least 18",
      "code": "MIN_VALUE"
    }
  ],
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "abc123",
    "version": "1.0.0"
  }
}
```

### Server Errors

For server errors, the API returns:

```json
{
  "success": false,
  "error": "Internal server error",
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "abc123",
    "version": "1.0.0"
  }
}
```

## SDK and Client Libraries

### JavaScript/TypeScript

```typescript
import { VanhsyaAPI } from '@vanhsya/api-client';

const api = new VanhsyaAPI({
  baseURL: 'https://vanhsya.com/api',
  apiKey: 'your-api-key'
});

// Authenticate
const auth = await api.auth.login({
  email: 'user@example.com',
  password: 'password123'
});

// Submit contact form
const contact = await api.contact.submit({
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'Immigration Help',
  message: 'I need assistance with my application'
});

// Calculate eligibility
const eligibility = await api.eligibility.calculate({
  age: 28,
  education: 'bachelors',
  workExperience: 5,
  language: { english: 8 },
  funds: 20000,
  country: 'canada'
});
```

## Testing

### Test Endpoints

For testing purposes, use the following test data:

**Test User Credentials:**
- Email: `test@vanhsya.com`
- Password: `password123`

**Test Contact Form:**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Test Subject",
  "message": "This is a test message for API testing purposes."
}
```

### Postman Collection

A comprehensive Postman collection is available for testing all endpoints:
- Import the collection from `/docs/postman/vanhsya-api.json`
- Set environment variables for base URL and authentication token
- Run the collection to test all endpoints

## Support

For API support and questions:
- **Documentation**: [https://docs.vanhsya.com](https://docs.vanhsya.com)
- **Support Email**: api-support@vanhsya.com
- **GitHub Issues**: [https://github.com/vanhsya/api/issues](https://github.com/vanhsya/api/issues)

## Changelog

### Version 1.0.0 (Current)
- Initial API release
- Authentication system
- Contact management
- Eligibility assessment
- Document checklist generation
- AI chat functionality
- Scam verification
- Health monitoring
- Analytics tracking

---

This documentation is automatically updated with each API release. For the most current information, always refer to the latest version of this document.