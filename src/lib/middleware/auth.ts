import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends NextRequest {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

/**
 * Middleware to verify JWT token and add user to request
 */
export async function authenticate(request: NextRequest): Promise<{
  success: boolean;
  user?: { id: string; email: string; role: string };
  error?: string;
}> {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { success: false, error: 'No token provided' };
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const result = await verifyJwtToken(token);
    
    if (!result.success || !result.user) {
      return { success: false, error: result.error || 'Invalid token' };
    }

    return { success: true, user: result.user };
  } catch (error) {
    return { success: false, error: 'Authentication failed' };
  }
}

/**
 * Middleware to require authentication for API routes
 */
export function requireAuth(handler: (req: AuthRequest) => Promise<NextResponse>) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const authResult = await authenticate(request);
    
    if (!authResult.success) {
      return NextResponse.json(
        { success: false, error: authResult.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    // Add user to request
    (request as AuthRequest).user = authResult.user;
    return handler(request as AuthRequest);
  };
}

/**
 * Middleware to require specific role for API routes
 */
export function requireRole(allowedRoles: string[]) {
  return function(handler: (req: AuthRequest) => Promise<NextResponse>) {
    return async (request: NextRequest): Promise<NextResponse> => {
      const authResult = await authenticate(request);
      
      if (!authResult.success) {
        return NextResponse.json(
          { success: false, error: authResult.error || 'Unauthorized' },
          { status: 401 }
        );
      }

      const user = authResult.user!;
      if (!allowedRoles.includes(user.role)) {
        return NextResponse.json(
          { success: false, error: 'Insufficient permissions' },
          { status: 403 }
        );
      }

      // Add user to request
      (request as AuthRequest).user = user;
      return handler(request as AuthRequest);
    };
  };
}

/**
 * Verify JWT token using jsonwebtoken and map to user payload
 */
async function verifyJwtToken(token: string): Promise<{
  success: boolean;
  user?: { id: string; email: string; role: string };
  error?: string;
}> {
  try {
    if (!process.env.JWT_SECRET) {
      return { success: false, error: 'JWT secret not configured' };
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET) as any;

    const user = {
      id: decoded.userId as string,
      email: decoded.email as string,
      role: decoded.role as string,
    };

    return { success: true, user };
  } catch (error) {
    const message =
      error && typeof error === 'object' && 'name' in (error as any)
        ? ((error as any).name === 'TokenExpiredError'
            ? 'Token expired'
            : (error as any).name === 'JsonWebTokenError'
              ? 'Invalid token'
              : 'Token verification failed')
        : 'Token verification failed';
    return { success: false, error: message };
  }
}