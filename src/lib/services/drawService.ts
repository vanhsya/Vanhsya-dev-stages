// Re-export and provide a compatible draw service used by API routes
import { vanhsyaDrawService as baseService } from './vanhsya-draw';

export const vanhsyaDrawService = {
  getNextDrawDate: baseService.getNextDrawDate,
  getTimeUntilNextDraw: baseService.getTimeUntilNextDraw,
  getParticipationStats: baseService.getParticipationStats,
  async getDraw() {
    return baseService.getHistory();
  },
  async processPayment(data: any) {
    return baseService.processPayment(data);
  }
};

