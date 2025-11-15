import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/lib/security/auth';
import { logger } from '@/lib/services/logger';

const authService = new AuthService();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;
    
    if (!email || !password) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email and password are required' 
      }, { status: 400 });
    }

    const result = await authService.login({ email, password });
    
    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        message: 'Authentication successful',
        user: result.user,
        token: result.token,
        expiresAt: result.expiresAt
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        message: result.error || 'Invalid credentials' 
      }, { status: 401 });
    }
  } catch (error) {
    logger.error('Auth error', { error: error as Error });
    return NextResponse.json({ 
      success: false, 
      message: 'Authentication failed due to server error' 
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    success: true, 
    message: 'Auth endpoint available' 
  });
}
