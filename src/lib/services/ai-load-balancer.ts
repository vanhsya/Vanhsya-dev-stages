// Minimal AI load balancer stub
import { logger } from './logger';

export const aiLoadBalancer = {
  async chooseModel(preferred?: string) {
    const model = preferred || process.env.OPENAI_MODEL || 'gpt-4o-mini';
    logger.debug('Stub: choosing model', { metadata: { model } });
    return model;
  },
};

