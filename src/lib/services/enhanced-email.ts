// Minimal stub for enhanced email service to satisfy imports in tests
import { logger } from './logger';

export interface EmailData {
  to: string;
  subject: string;
  html?: string;
  text?: string;
}

export const enhancedEmailService = {
  async sendEmail(data: EmailData) {
    logger.info('Stub: sending email', { service: 'enhanced-email', metadata: { to: data.to, subject: data.subject } });
    return { success: true, id: `email_${Date.now()}` };
  },
};

