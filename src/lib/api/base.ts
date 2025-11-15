// Base API utilities and error handling for Vanhsya backend
import { NextRequest, NextResponse } from 'next/server';
import { logger } from '../services/logger';

// Standard API response interface
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: ValidationError[];
  meta?: {
    timestamp: string;
    requestId?: string;
    version: string;
  };
}

// Validation error interface
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// API error classes
export class ApiError extends Error {
  public statusCode: number;
  public code: string;
  public details?: any;

  constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR', details?: any) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export class ValidationApiError extends ApiError {
  public errors: ValidationError[];

  constructor(errors: ValidationError[], message: string = 'Validation failed') {
    super(message, 400, 'VALIDATION_ERROR');
    this.errors = errors;
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = 'Forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}

export class RateLimitError extends ApiError {
  constructor(message: string = 'Rate limit exceeded') {
    super(message, 429, 'RATE_LIMIT_EXCEEDED');
  }
}

// Request validation utilities
export interface ValidationRule {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'email' | 'url' | 'array' | 'object';
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
}

export class RequestValidator {
  private rules: ValidationRule[];

  constructor(rules: ValidationRule[]) {
    this.rules = rules;
  }

  validate(data: any): ValidationError[] {
    const errors: ValidationError[] = [];

    for (const rule of this.rules) {
      const value = data[rule.field];
      const fieldErrors = this.validateField(rule, value);
      errors.push(...fieldErrors);
    }

    return errors;
  }

  private validateField(rule: ValidationRule, value: any): ValidationError[] {
    const errors: ValidationError[] = [];

    // Required validation
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.push({
        field: rule.field,
        message: `${rule.field} is required`,
        code: 'REQUIRED'
      });
      return errors; // Skip other validations if required field is missing
    }

    // Skip other validations if field is not provided and not required
    if (value === undefined || value === null) {
      return errors;
    }

    // Type validation
    if (rule.type) {
      const typeError = this.validateType(rule.field, value, rule.type);
      if (typeError) {
        errors.push(typeError);
        return errors; // Skip other validations if type is wrong
      }
    }

    // Length validations for strings
    if (typeof value === 'string') {
      if (rule.minLength && value.length < rule.minLength) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be at least ${rule.minLength} characters long`,
          code: 'MIN_LENGTH'
        });
      }

      if (rule.maxLength && value.length > rule.maxLength) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be no more than ${rule.maxLength} characters long`,
          code: 'MAX_LENGTH'
        });
      }
    }

    // Numeric validations
    if (typeof value === 'number') {
      if (rule.min !== undefined && value < rule.min) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be at least ${rule.min}`,
          code: 'MIN_VALUE'
        });
      }

      if (rule.max !== undefined && value > rule.max) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be no more than ${rule.max}`,
          code: 'MAX_VALUE'
        });
      }
    }

    // Pattern validation
    if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
      errors.push({
        field: rule.field,
        message: `${rule.field} format is invalid`,
        code: 'INVALID_FORMAT'
      });
    }

    // Custom validation
    if (rule.custom) {
      const customResult = rule.custom(value);
      if (customResult !== true) {
        errors.push({
          field: rule.field,
          message: typeof customResult === 'string' ? customResult : `${rule.field} is invalid`,
          code: 'CUSTOM_VALIDATION'
        });
      }
    }

    return errors;
  }

  private validateType(field: string, value: any, expectedType: string): ValidationError | null {
    switch (expectedType) {
      case 'string':
        if (typeof value !== 'string') {
          return { field, message: `${field} must be a string`, code: 'INVALID_TYPE' };
        }
        break;

      case 'number':
        if (typeof value !== 'number' || isNaN(value)) {
          return { field, message: `${field} must be a number`, code: 'INVALID_TYPE' };
        }
        break;

      case 'boolean':
        if (typeof value !== 'boolean') {
          return { field, message: `${field} must be a boolean`, code: 'INVALID_TYPE' };
        }
        break;

      case 'email':
        if (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return { field, message: `${field} must be a valid email address`, code: 'INVALID_EMAIL' };
        }
        break;

      case 'url':
        if (typeof value !== 'string') {
          return { field, message: `${field} must be a string`, code: 'INVALID_TYPE' };
        }
        try {
          new URL(value);
        } catch {
          return { field, message: `${field} must be a valid URL`, code: 'INVALID_URL' };
        }
        break;

      case 'array':
        if (!Array.isArray(value)) {
          return { field, message: `${field} must be an array`, code: 'INVALID_TYPE' };
        }
        break;

      case 'object':
        if (typeof value !== 'object' || Array.isArray(value) || value === null) {
          return { field, message: `${field} must be an object`, code: 'INVALID_TYPE' };
        }
        break;
    }

    return null;
  }
}

// Base API handler class
export abstract class BaseApiHandler {
  protected request: NextRequest;
  protected requestId: string;

  constructor(request: NextRequest) {
    this.request = request;
    this.requestId = Math.random().toString(36).substring(7);
  }

  // Abstract methods to be implemented by subclasses
  abstract handle(): Promise<NextResponse>;

  // Utility methods
  protected async getRequestBody(): Promise<any> {
    try {
      return await this.request.json();
    } catch (error) {
      throw new ApiError('Invalid JSON in request body', 400, 'INVALID_JSON');
    }
  }

  protected getQueryParams(): URLSearchParams {
    return this.request.nextUrl.searchParams;
  }

  protected getHeaders(): Headers {
    return this.request.headers;
  }

  protected validateRequest(rules: ValidationRule[], data?: any): void {
    const validator = new RequestValidator(rules);
    const errors = validator.validate(data);

    if (errors.length > 0) {
      throw new ValidationApiError(errors);
    }
  }

  protected createSuccessResponse<T>(data: T, message?: string, statusCode: number = 200): NextResponse {
    const response: ApiResponse<T> = {
      success: true,
      data,
      message,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: this.requestId,
        version: '1.0.0'
      }
    };

    return NextResponse.json(response, { status: statusCode });
  }

  protected createErrorResponse(error: ApiError): NextResponse {
    const response: ApiResponse = {
      success: false,
      error: error.message,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: this.requestId,
        version: '1.0.0'
      }
    };

    if (error instanceof ValidationApiError) {
      response.errors = error.errors;
    }

    // Log the error
    logger.error(`API Error: ${error.message}`, {
      service: 'api',
      sessionId: this.requestId,
      error,
      metadata: {
        statusCode: error.statusCode,
        code: error.code,
        details: error.details
      }
    });

    return NextResponse.json(response, { status: error.statusCode });
  }

  // Main execution method with error handling
  async execute(): Promise<NextResponse> {
    try {
      logger.info('API request started', {
        service: 'api',
        sessionId: this.requestId,
        metadata: {
          method: this.request.method,
          url: this.request.url,
          userAgent: this.request.headers.get('user-agent')
        }
      });

      const response = await this.handle();

      logger.info('API request completed successfully', {
        service: 'api',
        sessionId: this.requestId,
        metadata: {
          method: this.request.method,
          url: this.request.url,
          statusCode: response.status
        }
      });

      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return this.createErrorResponse(error);
      }

      // Handle unexpected errors
      const apiError = new ApiError(
        process.env.NODE_ENV === 'production' 
          ? 'Internal server error' 
          : error instanceof Error ? error.message : 'Unknown error',
        500,
        'INTERNAL_ERROR'
      );

      return this.createErrorResponse(apiError);
    }
  }
}

// Rate limiting utilities
export class RateLimiter {
  private static requests: Map<string, { count: number; resetTime: number }> = new Map();

  static isRateLimited(identifier: string, maxRequests: number = 100, windowMs: number = 60000): boolean {
    const now = Date.now();
    const requestData = this.requests.get(identifier);

    if (!requestData || now > requestData.resetTime) {
      // Reset or initialize
      this.requests.set(identifier, {
        count: 1,
        resetTime: now + windowMs
      });
      return false;
    }

    if (requestData.count >= maxRequests) {
      return true;
    }

    requestData.count++;
    return false;
  }

  static getRemainingRequests(identifier: string, maxRequests: number = 100): number {
    const requestData = this.requests.get(identifier);
    if (!requestData) return maxRequests;
    return Math.max(0, maxRequests - requestData.count);
  }

  static getResetTime(identifier: string): number | null {
    const requestData = this.requests.get(identifier);
    return requestData ? requestData.resetTime : null;
  }
}

// Middleware utilities
export function withRateLimit(maxRequests: number = 100, windowMs: number = 60000) {
  return function(handler: any) {
    return async function(request: NextRequest) {
      const forwardedFor = request.headers.get('x-forwarded-for');
      const identifier = forwardedFor || request.headers.get('x-real-ip') || 'unknown';
      
      if (RateLimiter.isRateLimited(identifier, maxRequests, windowMs)) {
        throw new RateLimitError();
      }

      return handler(request);
    };
  };
}

export function withAuth(handler: any) {
  return async function(request: NextRequest) {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or invalid authorization header');
    }

    const token = authHeader.substring(7);
    
    // Implement actual token validation
    try {
      const { TokenManager } = await import('@/lib/security/auth');
      const result = TokenManager.verifyToken(token);
      
      if (!result.valid) {
        throw new UnauthorizedError(result.error || 'Invalid token');
      }
      
      // Token is valid, continue with handler
      return handler(request);
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        throw error;
      }
      throw new UnauthorizedError('Token validation failed');
    }
  };
}

// Helper function to create API route handlers
export function createApiHandler(handlerClass: new (request: NextRequest) => BaseApiHandler) {
  return async function(request: NextRequest) {
    const handler = new handlerClass(request);
    return handler.execute();
  };
}