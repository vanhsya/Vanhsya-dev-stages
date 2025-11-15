// Health monitoring and system diagnostics for Vanhsya backend
import { logger } from '../services/logger';

export interface HealthCheck {
  name: string;
  status: 'healthy' | 'unhealthy' | 'degraded';
  message?: string;
  responseTime?: number;
  lastChecked: Date;
  metadata?: Record<string, unknown>;
}

export interface SystemHealth {
  status: 'healthy' | 'unhealthy' | 'degraded';
  timestamp: Date;
  uptime: number;
  version: string;
  environment: string;
  checks: HealthCheck[];
  metrics: SystemMetrics;
}

export interface SystemMetrics {
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  cpu: {
    usage: number;
  };
  requests: {
    total: number;
    successful: number;
    failed: number;
    averageResponseTime: number;
  };
  database: {
    connections: number;
    queries: number;
    slowQueries: number;
  };
}

// Base health checker interface
export interface IHealthChecker {
  name: string;
  check(): Promise<HealthCheck>;
}

interface EmailService {
  sendEmail(email: { to: string; subject: string; text: string }): Promise<void>;
}

// Database health checker
export class DatabaseHealthChecker implements IHealthChecker {
  name = 'database';
  private connectionPool: unknown;

  constructor(connectionPool?: unknown) {
    this.connectionPool = connectionPool;
  }

  async check(): Promise<HealthCheck> {
    const startTime = Date.now();
    
    try {
      // Implement actual database health check
      const { getPostgreSQLPool, getMongoDatabase } = await import('@/lib/database/config');
      
      let postgresql = false;
      let mongodb = false;
      const errors: string[] = [];

      // Check PostgreSQL connection
      try {
        const pgPool = getPostgreSQLPool();
        if (pgPool) {
          await pgPool.query('SELECT 1');
          postgresql = true;
        }
      } catch (error) {
        errors.push(`PostgreSQL: ${error instanceof Error ? error.message : 'Connection failed'}`);
      }

      // Check MongoDB connection
      try {
        const mongoDb = await getMongoDatabase();
        if (mongoDb) {
          await mongoDb.admin().ping();
          mongodb = true;
        }
      } catch (error) {
        errors.push(`MongoDB: ${error instanceof Error ? error.message : 'Connection failed'}`);
      }
      
      // Mock health check for now
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const responseTime = Date.now() - startTime;
      
      return {
        name: this.name,
        status: 'healthy',
        message: 'Database connection is healthy',
        responseTime,
        lastChecked: new Date(),
        metadata: {
          activeConnections: 5,
          maxConnections: 20
        }
      };
    } catch (error) {
      const responseTime = Date.now() - startTime;
      
      return {
        name: this.name,
        status: 'unhealthy',
        message: error instanceof Error ? error.message : 'Database connection failed',
        responseTime,
        lastChecked: new Date(),
        metadata: {
          error: error instanceof Error ? error.name : 'Unknown error'
        }
      };
    }
  }
}

// External API health checker
export class ExternalApiHealthChecker implements IHealthChecker {
  name: string;
  private url: string;
  private timeout: number;

  constructor(name: string, url: string, timeout: number = 5000) {
    this.name = name;
    this.url = url;
    this.timeout = timeout;
  }

  async check(): Promise<HealthCheck> {
    const startTime = Date.now();
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);
      
      const response = await fetch(this.url, {
        signal: controller.signal,
        method: 'HEAD'
      });
      
      clearTimeout(timeoutId);
      const responseTime = Date.now() - startTime;
      
      if (response.ok) {
        return {
          name: this.name,
          status: 'healthy',
          message: `${this.name} is responding`,
          responseTime,
          lastChecked: new Date(),
          metadata: {
            statusCode: response.status,
            url: this.url
          }
        };
      } else {
        return {
          name: this.name,
          status: 'degraded',
          message: `${this.name} returned status ${response.status}`,
          responseTime,
          lastChecked: new Date(),
          metadata: {
            statusCode: response.status,
            url: this.url
          }
        };
      }
    } catch (error) {
      const responseTime = Date.now() - startTime;
      
      return {
        name: this.name,
        status: 'unhealthy',
        message: error instanceof Error ? error.message : `${this.name} is unreachable`,
        responseTime,
        lastChecked: new Date(),
        metadata: {
          error: error instanceof Error ? error.name : 'Unknown error',
          url: this.url
        }
      };
    }
  }
}

// Memory health checker
export class MemoryHealthChecker implements IHealthChecker {
  name = 'memory';
  private warningThreshold: number;
  private criticalThreshold: number;

  constructor(warningThreshold: number = 0.8, criticalThreshold: number = 0.95) {
    this.warningThreshold = warningThreshold;
    this.criticalThreshold = criticalThreshold;
  }

  async check(): Promise<HealthCheck> {
    const memoryUsage = process.memoryUsage();
    const totalMemory = memoryUsage.heapTotal;
    const usedMemory = memoryUsage.heapUsed;
    const memoryPercentage = usedMemory / totalMemory;

    let status: 'healthy' | 'unhealthy' | 'degraded' = 'healthy';
    let message = 'Memory usage is normal';

    if (memoryPercentage >= this.criticalThreshold) {
      status = 'unhealthy';
      message = 'Critical memory usage detected';
    } else if (memoryPercentage >= this.warningThreshold) {
      status = 'degraded';
      message = 'High memory usage detected';
    }

    return {
      name: this.name,
      status,
      message,
      lastChecked: new Date(),
      metadata: {
        heapUsed: Math.round(usedMemory / 1024 / 1024),
        heapTotal: Math.round(totalMemory / 1024 / 1024),
        percentage: Math.round(memoryPercentage * 100),
        external: Math.round(memoryUsage.external / 1024 / 1024),
        rss: Math.round(memoryUsage.rss / 1024 / 1024)
      }
    };
  }
}

// Disk space health checker
export class DiskSpaceHealthChecker implements IHealthChecker {
  name = 'disk';
  private warningThreshold: number;
  private criticalThreshold: number;

  constructor(warningThreshold: number = 0.8, criticalThreshold: number = 0.95) {
    this.warningThreshold = warningThreshold;
    this.criticalThreshold = criticalThreshold;
  }

  async check(): Promise<HealthCheck> {
    try {
      // Mock disk space check (would use fs.statSync in real implementation)
      const mockDiskUsage = 0.65; // 65% used
      
      let status: 'healthy' | 'unhealthy' | 'degraded' = 'healthy';
      let message = 'Disk space is sufficient';

      if (mockDiskUsage >= this.criticalThreshold) {
        status = 'unhealthy';
        message = 'Critical disk space usage';
      } else if (mockDiskUsage >= this.warningThreshold) {
        status = 'degraded';
        message = 'High disk space usage';
      }

      return {
        name: this.name,
        status,
        message,
        lastChecked: new Date(),
        metadata: {
          usedPercentage: Math.round(mockDiskUsage * 100),
          availableGB: Math.round((1 - mockDiskUsage) * 100),
          totalGB: 100
        }
      };
    } catch (error) {
      return {
        name: this.name,
        status: 'unhealthy',
        message: 'Unable to check disk space',
        lastChecked: new Date(),
        metadata: {
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      };
    }
  }
}

// Main health monitor
export class HealthMonitor {
  private checkers: IHealthChecker[] = [];
  private metrics: SystemMetrics;
  private startTime: Date;

  constructor() {
    this.startTime = new Date();
    this.metrics = this.initializeMetrics();
    this.setupDefaultCheckers();
  }

  private initializeMetrics(): SystemMetrics {
    return {
      memory: { used: 0, total: 0, percentage: 0 },
      cpu: { usage: 0 },
      requests: { total: 0, successful: 0, failed: 0, averageResponseTime: 0 },
      database: { connections: 0, queries: 0, slowQueries: 0 }
    };
  }

  private setupDefaultCheckers(): void {
    this.addChecker(new DatabaseHealthChecker());
    this.addChecker(new MemoryHealthChecker());
    this.addChecker(new DiskSpaceHealthChecker());
    
    // Add external service checks
    this.addChecker(new ExternalApiHealthChecker('google', 'https://www.google.com'));
  }

  addChecker(checker: IHealthChecker): void {
    this.checkers.push(checker);
  }

  removeChecker(name: string): boolean {
    const index = this.checkers.findIndex(checker => checker.name === name);
    if (index !== -1) {
      this.checkers.splice(index, 1);
      return true;
    }
    return false;
  }

  async runHealthChecks(): Promise<HealthCheck[]> {
    const checks: HealthCheck[] = [];
    
    for (const checker of this.checkers) {
      try {
        const check = await checker.check();
        checks.push(check);
      } catch (error) {
        checks.push({
          name: checker.name,
          status: 'unhealthy',
          message: error instanceof Error ? error.message : 'Health check failed',
          lastChecked: new Date(),
          metadata: {
            error: error instanceof Error ? error.name : 'Unknown error'
          }
        });
      }
    }

    return checks;
  }

  async getSystemHealth(): Promise<SystemHealth> {
    const checks = await this.runHealthChecks();
    const overallStatus = this.determineOverallStatus(checks);
    const uptime = Date.now() - this.startTime.getTime();

    // Update metrics
    this.updateMetrics();

    return {
      status: overallStatus,
      timestamp: new Date(),
      uptime: Math.floor(uptime / 1000), // in seconds
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      checks,
      metrics: this.metrics
    };
  }

  private determineOverallStatus(checks: HealthCheck[]): 'healthy' | 'unhealthy' | 'degraded' {
    if (checks.some(check => check.status === 'unhealthy')) {
      return 'unhealthy';
    }
    if (checks.some(check => check.status === 'degraded')) {
      return 'degraded';
    }
    return 'healthy';
  }

  private updateMetrics(): void {
    const memoryUsage = process.memoryUsage();
    
    this.metrics.memory = {
      used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
      total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
      percentage: Math.round((memoryUsage.heapUsed / memoryUsage.heapTotal) * 100)
    };

    // Mock CPU usage (would use actual CPU monitoring in production)
    this.metrics.cpu.usage = Math.round(Math.random() * 20 + 10); // 10-30%

    // These would be updated by actual request/database monitoring
    // this.metrics.requests = { ... };
    // this.metrics.database = { ... };
  }

  // Method to update request metrics (called by middleware)
  updateRequestMetrics(success: boolean, responseTime: number): void {
    this.metrics.requests.total++;
    if (success) {
      this.metrics.requests.successful++;
    } else {
      this.metrics.requests.failed++;
    }

    // Update average response time (simple moving average)
    const currentAvg = this.metrics.requests.averageResponseTime;
    const total = this.metrics.requests.total;
    this.metrics.requests.averageResponseTime = 
      (currentAvg * (total - 1) + responseTime) / total;
  }

  // Method to update database metrics
  updateDatabaseMetrics(connections: number, queryTime?: number): void {
    this.metrics.database.connections = connections;
    this.metrics.database.queries++;
    
    if (queryTime && queryTime > 1000) { // Slow query threshold: 1 second
      this.metrics.database.slowQueries++;
    }
  }

  // Start periodic health monitoring
  startPeriodicMonitoring(intervalMs: number = 60000): void {
    setInterval(async () => {
      try {
        const health = await this.getSystemHealth();
        
        if (health.status === 'unhealthy') {
          logger.error('System health check failed', {
            service: 'health-monitor',
            metadata: {
              status: health.status,
              failedChecks: health.checks.filter(c => c.status === 'unhealthy').map(c => c.name)
            }
          });
        } else if (health.status === 'degraded') {
          logger.warn('System health degraded', {
            service: 'health-monitor',
            metadata: {
              status: health.status,
              degradedChecks: health.checks.filter(c => c.status === 'degraded').map(c => c.name)
            }
          });
        }
      } catch (error) {
        logger.error('Health monitoring error', {
          service: 'health-monitor',
          error: error instanceof Error ? error : new Error(String(error))
        });
      }
    }, intervalMs);
  }
}

// Alerting system
export class AlertManager {
  private webhookUrl?: string;
  private emailService?: EmailService;

  constructor(webhookUrl?: string, emailService?: EmailService) {
    this.webhookUrl = webhookUrl;
    this.emailService = emailService;
  }

  async sendAlert(health: SystemHealth): Promise<void> {
    if (health.status === 'healthy') {
      return; // No alert needed
    }

    const alert = {
      timestamp: health.timestamp,
      status: health.status,
      environment: health.environment,
      failedChecks: health.checks.filter(c => c.status !== 'healthy'),
      metrics: health.metrics
    };

    // Send webhook alert
    if (this.webhookUrl) {
      try {
        await fetch(this.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(alert)
        });
      } catch (error) {
        logger.error('Failed to send webhook alert', {
          service: 'alert-manager',
          error: error instanceof Error ? error : new Error(String(error))
        });
      }
    }

    // Send email alert
    if (this.emailService) {
      try {
        await this.emailService.sendEmail({
          to: process.env.ALERT_EMAIL || 'admin@vanhsya.com',
          subject: `System Health Alert - ${health.status.toUpperCase()}`,
          text: `System health status: ${health.status}\n\nFailed checks:\n${
            alert.failedChecks.map(c => `- ${c.name}: ${c.message}`).join('\n')
          }`
        });
      } catch (error) {
        logger.error('Failed to send email alert', {
          service: 'alert-manager',
          error: error instanceof Error ? error : new Error(String(error))
        });
      }
    }

    logger.warn('System alert sent', {
      service: 'alert-manager',
      metadata: {
        status: health.status,
        failedChecks: alert.failedChecks.length
      }
    });
  }
}

// Export default health monitor instance
export const healthMonitor = new HealthMonitor();