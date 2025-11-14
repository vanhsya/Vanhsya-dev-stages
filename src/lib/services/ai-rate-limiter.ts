// AI Rate Limiter and Load Management
import { logger } from './logger';

export interface RateLimitConfig {
  requestsPerMinute: number;
  requestsPerHour: number;
  requestsPerDay: number;
  burstLimit: number;
}

export interface Limits {
  requestsPerMinute: number;
  requestsPerHour: number;
  requestsPerDay: number;
  lastRequestTime: number;
  requestCount: number;
  hourlyCount: number;
  dailyCount: number;
  hourlyWindow: number;
  dailyWindow: number;
}

export class AIRateLimiter {
  private globalLimits: RateLimitConfig;
  private userLimits = new Map<string, Limits>();
  
  private globalMetrics = {
    totalRequests: 0,
    successfulRequests: 0,
    rejectedRequests: 0,
    averageResponseTime: 0
  };

  constructor(config?: Partial<RateLimitConfig>) {
    this.globalLimits = {
      requestsPerMinute: config?.requestsPerMinute || 100,
      requestsPerHour: config?.requestsPerHour || 1000,
      requestsPerDay: config?.requestsPerDay || 10000,
      burstLimit: config?.burstLimit || 20
    };

    this.startCleanup();
  }

  async checkLimit(userId: string = 'anonymous'): Promise<{
    allowed: boolean;
    waitTime?: number;
    reason?: string;
  }> {
    const now = Date.now();
    const userLimit = this.getLimits(userId);
    
    this.updateLimits(userLimit, now);

    //burst limit
    if (userLimit.requestCount >= this.globalLimits.burstLimit) {
      logger.warn('Burst limit exceeded', {
        service: 'rate-limiter',
        metadata: { userId, requestCount: userLimit.requestCount }
      });
      return { allowed: false, waitTime: 60000, reason: 'Burst limit exceeded' };
    }

    //per-minute limit
    if (userLimit.requestsPerMinute >= this.globalLimits.requestsPerMinute) {
      return { allowed: false, waitTime: 60000, reason: 'Per-minute limit exceeded' };
    }

    //per-hour limit
    if (now - userLimit.hourlyWindow > 3600000) {
      userLimit.hourlyWindow = now;
      userLimit.hourlyCount = 0;
    }
    if (userLimit.hourlyCount >= this.globalLimits.requestsPerHour) {
      return { allowed: false, waitTime: 3600000 - (now - userLimit.hourlyWindow), reason: 'Per-hour limit exceeded' };
    }

    //per-day limit
    if (now - userLimit.dailyWindow > 86400000) {
      userLimit.dailyWindow = now;
      userLimit.dailyCount = 0;
    }
    if (userLimit.dailyCount >= this.globalLimits.requestsPerDay) {
      return { allowed: false, waitTime: 86400000 - (now - userLimit.dailyWindow), reason: 'Per-day limit exceeded' };
    }

    return { allowed: true };
  }

  getStatus(userId: string = 'anonymous') {
    const userLimit = this.getLimits(userId);
    return {
      userId,
      limits: this.globalLimits,
      usage: {
        currentMinuteCount: userLimit.requestsPerMinute,
        currentHourCount: userLimit.hourlyCount,
        currentDayCount: userLimit.dailyCount,
        burstCount: userLimit.requestCount
      }
    };
  }

  getMetrics() {
    return this.globalMetrics;
  }

  private getLimits(userId: string): Limits {
    if (!this.userLimits.has(userId)) {
      this.userLimits.set(userId, {
        requestsPerMinute: 0,
        requestsPerHour: 0,
        requestsPerDay: 0,
        lastRequestTime: 0,
        requestCount: 0,
        hourlyCount: 0,
        dailyCount: 0,
        hourlyWindow: Date.now(),
        dailyWindow: Date.now()
      });
    }
    return this.userLimits.get(userId)!;
  }

  private updateLimits(userLimit: Limits, now: number) {
    if (now - userLimit.lastRequestTime >= 60000) {
      userLimit.requestsPerMinute = 0;
    }

    userLimit.lastRequestTime = now;
    userLimit.requestCount++;
    userLimit.requestsPerMinute++;
    userLimit.hourlyCount++;
    userLimit.dailyCount++;
    this.globalMetrics.totalRequests++;
  }

  private startCleanup() {
    setInterval(() => {
      const now = Date.now();
      const oneDayAgo = now - 86400000;

      for (const [userId, limits] of this.userLimits.entries()) {
        if (limits.lastRequestTime < oneDayAgo) {
          this.userLimits.delete(userId);
        }
      }
    }, 3600000);
  }
}

export const aiRateLimiter = new AIRateLimiter();