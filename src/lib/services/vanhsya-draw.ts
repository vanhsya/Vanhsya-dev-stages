// Minimal VANHSYA draw service used by API route
import { logger } from './logger';

export interface DrawInfo {
  id: string;
  date: string;
  participants: number;
}

export const vanhsyaDrawService = {
  getNextDrawDate(): string {
    const next = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    return next.toISOString();
  },
  getTimeUntilNextDraw(): number {
    const next = new Date(this.getNextDrawDate()).getTime();
    return Math.max(0, next - Date.now());
  },
  getParticipationStats() {
    return { totalParticipants: 0, lastWeekParticipants: 0 };
  },
  async getHistory(): Promise<DrawInfo[]> {
    logger.info('Stub: get draw history');
    return [
      { id: 'draw_1', date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), participants: 120 },
      { id: 'draw_2', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), participants: 150 },
    ];
  },
  async processPayment(data: any) {
    logger.info('Stub: process draw payment', { metadata: { userId: data?.userId, tier: data?.tier, entryFee: data?.entryFee } });
    return { success: true, transactionId: `drawpay_${Date.now()}` };
  },
};
