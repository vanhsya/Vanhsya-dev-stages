// Minimal AI monitor stub
import { logger } from './logger';

export const aiMonitor = {
  recordEvent(event: string, metadata?: Record<string, unknown>) {
    logger.info(`AI event: ${event}`, { metadata });
  },
  recordError(event: string, error: unknown) {
    logger.error(`AI error: ${event}`, { error });
  },
};

