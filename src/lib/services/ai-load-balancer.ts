// Minimal AI load balancer stub
import { logger } from './logger';

export const aiLoadBalancer = {
  async chooseModel(preferred?: string) {
    const model = preferred || process.env.OPENAI_MODEL || 'gpt-4o-mini';
    logger.debug('Stub: choosing model', { metadata: { model } });
    return model;
  },
  // Add diagnostic methods required by tests
  getProviderMetrics() {
    return [
      { provider: 'openai', status: 'active', requests: 0, errors: 0 },
      { provider: 'anthropic', status: 'inactive', requests: 0, errors: 0 }
    ];
  },
  getHealthStatus() {
    return {
      overall: 'healthy',
      providers: {
        openai: 'active',
        anthropic: 'inactive'
      },
      lastCheck: new Date().toISOString()
    };
  },
  // Stub method for testing
  async executeRequest(request: any) {
    logger.debug('Stub: executing request', { metadata: { request } });
    return { success: true, data: 'stub response' };
  }
};

