import { NextRequest, NextResponse } from 'next/server';
import { BaseApiHandler, createApiHandler } from '@/lib/api/base';
import { healthMonitor } from '@/lib/monitoring/health';
import { logger } from '@/lib/services/logger';

class HealthApiHandler extends BaseApiHandler {
  async handle(): Promise<NextResponse> {
    if (this.request.method === 'GET') {
      return this.handleGet();
    } else {
      return NextResponse.json(
        { success: false, error: 'Method not allowed' },
        { status: 405 }
      );
    }
  }

  private async handleGet(): Promise<NextResponse> {
    try {
      const health = await healthMonitor.getSystemHealth();
      
      // Log health check request
      logger.info('Health check requested', {
        service: 'health-api',
        sessionId: this.requestId,
        metadata: {
          status: health.status,
          uptime: health.uptime,
          checksCount: health.checks.length
        }
      });

      // Return appropriate HTTP status based on health
      let statusCode = 200;
      if (health.status === 'degraded') {
        statusCode = 200; // Still operational
      } else if (health.status === 'unhealthy') {
        statusCode = 503; // Service unavailable
      }

      return this.createSuccessResponse(health, 'Health check completed', statusCode);
    } catch (error) {
      logger.error('Health check failed', {
        service: 'health-api',
        sessionId: this.requestId,
        error: error instanceof Error ? error : new Error(String(error))
      });

      return NextResponse.json(
        {
          success: false,
          error: 'Health check failed',
          status: 'unhealthy',
          timestamp: new Date().toISOString()
        },
        { status: 503 }
      );
    }
  }
}

export const GET = createApiHandler(HealthApiHandler);