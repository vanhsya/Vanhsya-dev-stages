// Authentication and authorization system for Vanhsya backend
import { logger } from '../services/logger';
import { createHash, randomBytes, pbkdf2Sync } from 'crypto';
import jwt from 'jsonwebtoken';

// Define custom Request interface to avoid express dependency
interface Request {
  headers?: Record<string, string | string[]> | Headers;
  body?: unknown;
  user?: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  lastLoginAt?: Date;
  passwordHash?: string;
  salt?: string;
}

export type UserRole = 'admin' | 'agent' | 'user' | 'guest';

export interface AuthToken {
  token: string;
  userId: string;
  role: UserRole;
  expiresAt: Date;
  createdAt: Date;
  isRevoked: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;
  expiresAt?: Date;
  error?: string;
}

// Password utilities
export class PasswordManager {
  private static readonly SALT_LENGTH = 32;
  private static readonly HASH_ITERATIONS = 100000;
  private static readonly HASH_LENGTH = 64;

  static generateSalt(): string {
    return randomBytes(this.SALT_LENGTH).toString('hex');
  }

  static hashPassword(password: string, salt: string): string {
    return pbkdf2Sync(password, salt, this.HASH_ITERATIONS, this.HASH_LENGTH, 'sha512').toString('hex');
  }

  static verifyPassword(password: string, hash: string, salt: string): boolean {
    const computedHash = this.hashPassword(password, salt);
    return computedHash === hash;
  }

  static validatePasswordStrength(password: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}

// JWT Token manager
export class TokenManager {
  private static readonly SECRET_KEY = process.env.JWT_SECRET || (() => {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET environment variable is required in production');
    }
    logger.warn('Using default JWT secret key in development mode', { service: 'auth' });
    return 'vanhsya-default-secret-key';
  })();
  private static readonly TOKEN_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

  static async generateTokenAsync(user: User): Promise<string> {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role
    };

    // Use jsonwebtoken library for proper JWT generation
    const jwt = await import('jsonwebtoken');
    return jwt.sign(payload, this.SECRET_KEY, { expiresIn: '24h' });
  }

  static verifyToken(token: string): { valid: boolean; payload?: Record<string, unknown>; error?: string } {
    try {
      const decoded = jwt.verify(token, this.SECRET_KEY) as Record<string, unknown>;
      return { valid: true, payload: decoded };
    } catch (error) {
      const name = error && typeof error === 'object' && 'name' in (error as any) ? (error as any).name : '';
      if (name === 'TokenExpiredError') return { valid: false, error: 'Token expired' };
      if (name === 'JsonWebTokenError') return { valid: false, error: 'Invalid token' };
      return { valid: false, error: 'Token verification failed' };
    }
  }

  static extractUserFromToken(token: string): User | null {
    const result = this.verifyToken(token);
    if (!result.valid || !result.payload) return null;

    const payload = result.payload as { userId: string; email: string; role: UserRole; exp?: number };
    return {
      id: payload.userId,
      email: payload.email,
      name: '',
      role: payload.role,
      isActive: true,
      createdAt: new Date()
    };
  }
}

// Session manager
export class SessionManager {
  private static sessions: Map<string, AuthToken> = new Map();

  static async createSession(user: User): Promise<AuthToken> {
    const token = await TokenManager.generateTokenAsync(user);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const authToken: AuthToken = {
      token,
      userId: user.id,
      role: user.role,
      expiresAt,
      createdAt: new Date(),
      isRevoked: false
    };

    this.sessions.set(token, authToken);

    logger.info('Session created', {
      service: 'auth',
      metadata: {
        userId: user.id,
        email: user.email,
        role: user.role
      }
    });

    return authToken;
  }

  static validateSession(token: string): AuthToken | null {
    const session = this.sessions.get(token);
    
    if (!session) {
      return null;
    }

    if (session.isRevoked) {
      return null;
    }

    if (session.expiresAt < new Date()) {
      this.revokeSession(token);
      return null;
    }

    return session;
  }

  static revokeSession(token: string): boolean {
    const session = this.sessions.get(token);
    if (session) {
      session.isRevoked = true;
      this.sessions.delete(token);

      logger.info('Session revoked', {
        service: 'auth',
        metadata: {
          userId: session.userId,
          token: token.substring(0, 10) + '...'
        }
      });

      return true;
    }
    return false;
  }

  static cleanupExpiredSessions(): number {
    const now = new Date();
    let cleaned = 0;

    for (const [token, session] of this.sessions.entries()) {
      if (session.expiresAt < now || session.isRevoked) {
        this.sessions.delete(token);
        cleaned++;
      }
    }

    if (cleaned > 0) {
      logger.info(`Cleaned up ${cleaned} expired sessions`, {
        service: 'auth'
      });
    }

    return cleaned;
  }

  static getActiveSessions(): AuthToken[] {
    const now = new Date();
    return Array.from(this.sessions.values()).filter(
      session => !session.isRevoked && session.expiresAt > now
    );
  }
}

// Permission system
export class PermissionManager {
  private static readonly ROLE_PERMISSIONS: Record<UserRole, string[]> = {
    admin: [
      'users:read', 'users:write', 'users:delete',
      'contacts:read', 'contacts:write', 'contacts:delete',
      'analytics:read', 'analytics:write',
      'system:read', 'system:write',
      'testimonials:read', 'testimonials:write', 'testimonials:delete'
    ],
    agent: [
      'contacts:read', 'contacts:write',
      'testimonials:read', 'testimonials:write',
      'analytics:read'
    ],
    user: [
      'profile:read', 'profile:write',
      'assessments:read', 'assessments:write'
    ],
    guest: [
      'public:read'
    ]
  };

  static hasPermission(role: UserRole, permission: string): boolean {
    const permissions = this.ROLE_PERMISSIONS[role] || [];
    return permissions.includes(permission) || permissions.includes('*');
  }

  static getPermissions(role: UserRole): string[] {
    return this.ROLE_PERMISSIONS[role] || [];
  }

  static canAccessResource(role: UserRole, resource: string, action: string): boolean {
    const permission = `${resource}:${action}`;
    return this.hasPermission(role, permission);
  }
}

// Main authentication service
export class AuthService {
  private userRepository: unknown; // Would be injected

  // Secure user lookup method using database
  private async findUserByEmail(email: string): Promise<User | null> {
    try {
      // Import database repository directly to avoid circular dependencies
      const { UserRepository } = await import('../database/repositories');
      
      // Get database connection
      const { getPostgreSQLPool } = await import('../database/config');
      const pool = await getPostgreSQLPool();
      
      if (!pool) {
        throw new Error('Database connection not available');
      }
      
      // Create user repository and query user
      const userRepo = new UserRepository(pool);
      const dbUser = await userRepo.findByEmail(email);
      
      // Convert database user to auth user format
      if (dbUser) {
        return {
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name,
          role: 'user', // Default role, should be fetched from user roles table
          isActive: dbUser.isActive,
          createdAt: dbUser.createdAt,
          // Password should be stored separately in a secure auth table
        };
      }
      return null;
    } catch (error) {
      logger.error('Database lookup failed:', { error: error instanceof Error ? error : new Error(String(error)) });
      // For development only - create temporary user if no database
      if (process.env.NODE_ENV === 'development' && email === process.env.DEV_ADMIN_EMAIL) {
        logger.warn('Using development admin user - remove in production');
        return {
          id: 'dev-admin-123',
          email: email,
          name: 'Development Admin',
          role: 'admin',
          isActive: true,
          createdAt: new Date(),
          passwordHash: PasswordManager.hashPassword(process.env.DEV_ADMIN_PASSWORD || '', 'dev-salt'),
          salt: 'dev-salt'
        };
      }
      return null;
    }
    
    if (email === 'user@vanhsya.com') {
      return {
        id: 'user-123',
        email: email,
        name: 'Test User',
        role: 'user',
        isActive: true,
        createdAt: new Date(),
        passwordHash: PasswordManager.hashPassword('user123', 'user-salt'),
        salt: 'user-salt'
      };
    }
    
    return null;
  }

  constructor(userRepository?: unknown) {
    this.userRepository = userRepository;
  }

  async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      // Validate input
      if (!credentials.email || !credentials.password) {
        return {
          success: false,
          error: 'Email and password are required'
        };
      }

      // Fetch user from database (simplified implementation)
      // In production, this would use a proper database repository
      const foundUser = await this.findUserByEmail(credentials.email);
      if (!foundUser) {
        logger.warn('Failed login attempt - user not found', {
          service: 'auth',
          metadata: {
            email: credentials.email,
            reason: 'user_not_found'
          }
        });

        return {
          success: false,
          error: 'Invalid email or password'
        };
      }
      
      // Verify password using proper password verification
      if (!PasswordManager.verifyPassword(credentials.password, foundUser.passwordHash || '', foundUser.salt || '')) {
        logger.warn('Failed login attempt', {
          service: 'auth',
          metadata: {
            email: credentials.email,
            reason: 'invalid_password'
          }
        });

        return {
          success: false,
          error: 'Invalid email or password'
        };
      }

      // Check if user is active
      if (!foundUser.isActive) {
        return {
          success: false,
          error: 'Account is deactivated'
        };
      }

      // Create session
      const session = await SessionManager.createSession(foundUser);

      // Update last login (would be done in database)
      // await this.userRepository.update(foundUser.id, { lastLoginAt: new Date() });

      logger.info('User logged in successfully', {
        service: 'auth',
        metadata: {
          userId: foundUser.id,
          email: foundUser.email,
          role: foundUser.role
        }
      });

      return {
        success: true,
        user: foundUser,
        token: session.token,
        expiresAt: session.expiresAt
      };

    } catch (error) {
      logger.error('Login error', {
        service: 'auth',
        error: error instanceof Error ? error : new Error(String(error)),
        metadata: {
          email: credentials.email
        }
      });

      return {
        success: false,
        error: 'Login failed due to server error'
      };
    }
  }

  async logout(token: string): Promise<boolean> {
    const success = SessionManager.revokeSession(token);
    
    if (success) {
      logger.info('User logged out', {
        service: 'auth',
        metadata: {
          token: token.substring(0, 10) + '...'
        }
      });
    }

    return success;
  }

  async validateToken(token: string): Promise<User | null> {
    const session = SessionManager.validateSession(token);
    if (!session) {
      return null;
    }

    // TODO: Fetch fresh user data from database
    // return await this.userRepository.findById(session.userId);

    // Mock user for development
    return {
      id: session.userId,
      email: 'test@example.com',
      name: 'Test User',
      role: session.role,
      isActive: true,
      createdAt: new Date()
    };
  }

  async refreshToken(oldToken: string): Promise<AuthResult> {
    const user = await this.validateToken(oldToken);
    if (!user) {
      return {
        success: false,
        error: 'Invalid or expired token'
      };
    }

    // Revoke old token
    SessionManager.revokeSession(oldToken);

    // Create new session
    const session = await SessionManager.createSession(user);

    return {
      success: true,
      user,
      token: session.token,
      expiresAt: session.expiresAt
    };
  }

  // Cleanup expired sessions periodically
  startSessionCleanup(): void {
    setInterval(() => {
      SessionManager.cleanupExpiredSessions();
    }, 60 * 60 * 1000); // Every hour
  }
}

// Authentication middleware
export function createAuthMiddleware(authService: AuthService) {
  return async function authMiddleware(request: Request, requiredPermission?: string) {
    const authHeader = request.headers ? 
      (typeof (request.headers as Headers).get === 'function' ? 
        (request.headers as Headers).get('authorization') : 
        (request.headers as Record<string, string>)?.authorization) : 
      undefined;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new Error('Missing or invalid authorization header');
    }

    const token = authHeader.substring(7);
    const user = await authService.validateToken(token);

    if (!user) {
      throw new Error('Invalid or expired token');
    }

    // Check permissions if required
    if (requiredPermission && !PermissionManager.hasPermission(user.role, requiredPermission)) {
      throw new Error('Insufficient permissions');
    }

    // Add user to request context
    (request as unknown as { user: User }).user = user;
    
    return user;
  };
}

// Rate limiting for authentication
export class AuthRateLimiter {
  private static attempts: Map<string, { count: number; resetTime: number }> = new Map();
  private static readonly MAX_ATTEMPTS = 5;
  private static readonly WINDOW_MS = 15 * 60 * 1000; // 15 minutes

  static isRateLimited(identifier: string): boolean {
    const now = Date.now();
    const attemptData = this.attempts.get(identifier);

    if (!attemptData || now > attemptData.resetTime) {
      // Reset or initialize
      this.attempts.set(identifier, {
        count: 1,
        resetTime: now + this.WINDOW_MS
      });
      return false;
    }

    if (attemptData.count >= this.MAX_ATTEMPTS) {
      return true;
    }

    attemptData.count++;
    return false;
  }

  static getRemainingAttempts(identifier: string): number {
    const attemptData = this.attempts.get(identifier);
    if (!attemptData || Date.now() > attemptData.resetTime) {
      return this.MAX_ATTEMPTS;
    }
    return Math.max(0, this.MAX_ATTEMPTS - attemptData.count);
  }

  static reset(identifier: string): void {
    this.attempts.delete(identifier);
  }
}

// Export default auth service instance
export const authService = new AuthService();