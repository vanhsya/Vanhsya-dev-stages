import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const testType = searchParams.get('type') || 'basic';
    
    const timestamp = new Date().toISOString();
    const requestId = Math.random().toString(36).substring(7);
    
    let response;
    
    switch (testType) {
      case 'health':
        response = {
          success: true,
          status: 'healthy',
          service: 'VANHSYA API',
          timestamp,
          requestId,
          uptime: process.uptime(),
          memory: process.memoryUsage(),
          version: '1.0.0'
        };
        break;
        
      case 'database':
        response = {
          success: true,
          database: {
            status: 'connected',
            latency: Math.floor(Math.random() * 50) + 10,
            collections: ['users', 'applications', 'documents', 'payments']
          },
          timestamp,
          requestId
        };
        break;
        
      case 'auth':
        response = {
          success: true,
          auth: {
            status: 'operational',
            providers: ['email', 'google', 'facebook'],
            sessions: Math.floor(Math.random() * 1000) + 100
          },
          timestamp,
          requestId
        };
        break;
        
      case 'services':
        response = {
          success: true,
          services: {
            'migration-consultation': { status: 'active', load: '23%' },
            'document-processing': { status: 'active', load: '45%' },
            'payment-gateway': { status: 'active', load: '12%' },
            'notification-service': { status: 'active', load: '8%' },
            'ai-assistant': { status: 'active', load: '67%' }
          },
          timestamp,
          requestId
        };
        break;
        
      default:
        response = {
          success: true,
          message: 'VANHSYA API is running successfully!',
          endpoints: {
            health: '/api/test?type=health',
            database: '/api/test?type=database',
            auth: '/api/test?type=auth',
            services: '/api/test?type=services'
          },
          timestamp,
          requestId
        };
    }
    
    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'X-Request-ID': requestId,
        'X-Service': 'VANHSYA-API'
      }
    });
    
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const timestamp = new Date().toISOString();
    const requestId = Math.random().toString(36).substring(7);
    
    return NextResponse.json({
      success: true,
      message: 'POST request processed successfully',
      received: body,
      timestamp,
      requestId
    });
    
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process POST request',
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 400 }
    );
  }
}