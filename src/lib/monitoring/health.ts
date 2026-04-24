type HealthStatus = 'healthy' | 'degraded' | 'unhealthy';

interface HealthCheck {
  name: string;
  status: HealthStatus;
  message?: string;
}

interface SystemHealth {
  status: HealthStatus;
  uptime: number;
  checks: HealthCheck[];
}

class HealthMonitor {
  private startTime = Date.now();

  async getSystemHealth(): Promise<SystemHealth> {
    const uptime = Math.floor((Date.now() - this.startTime) / 1000);

    const checks: HealthCheck[] = [
      { name: 'api', status: 'healthy' },
      { name: 'services', status: 'healthy' },
    ];

    return {
      status: 'healthy',
      uptime,
      checks,
    };
  }
}

export const healthMonitor = new HealthMonitor();

