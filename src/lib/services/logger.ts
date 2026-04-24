interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  timestamp: Date;
  context?: string;
  data?: any;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 1000;
  private isDevelopment = process.env.NODE_ENV === 'development';
  private rateLimits: Record<string, number> = { 'health-api': 60000 };
  private lastInfoLogTime: Record<string, number> = {};
  private levelOrder: Record<LogEntry['level'], number> = { error: 0, warn: 1, info: 2, debug: 3 };
  private currentLevel: LogEntry['level'] = (process.env.NEXT_PUBLIC_LOG_LEVEL as LogEntry['level']) || (this.isDevelopment ? 'debug' : 'warn');

  private sanitize(data: any): any {
    if (data == null) return data;
    const sensitiveKeys = new Set([
      'password','token','authorization','cookie','set-cookie','x-api-key','secret','apiKey','email','phone','address','card','payment','iban','ssn'
    ]);
    if (Array.isArray(data)) {
      return data.map((v) => this.sanitize(v));
    }
    if (typeof data === 'object') {
      const result: Record<string, any> = {};
      for (const [k, v] of Object.entries(data)) {
        if (sensitiveKeys.has(k.toLowerCase())) {
          result[k] = '[REDACTED]';
        } else {
          result[k] = this.sanitize(v);
        }
      }
      return result;
    }
    return data;
  }

  private addLog(entry: LogEntry) {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }
  }

  private formatMessage(level: string, message: string, context?: string): string {
    const timestamp = new Date().toISOString();
    const contextStr = context ? `[${context}] ` : '';
    return `[${timestamp}] [${level.toUpperCase()}] ${contextStr}${message}`;
  }

  setLevel(level: LogEntry['level']) {
    this.currentLevel = level;
  }

  getLevel(): LogEntry['level'] {
    return this.currentLevel;
  }

  private shouldPrint(level: LogEntry['level']): boolean {
    if (!this.isDevelopment) return false;
    return this.levelOrder[level] <= this.levelOrder[this.currentLevel];
  }

  debug(message: string, context?: string, data?: any) {
    
    const entry: LogEntry = {
      level: 'debug',
      message,
      timestamp: new Date(),
      context,
      data: this.sanitize(data)
    };
    
    this.addLog(entry);
    if (this.shouldPrint('debug')) {
      console.debug(this.formatMessage('DEBUG', message, context), entry.data || '');
    }
  }

  info(message: string, context?: string, data?: any) {
    if (context && this.rateLimits[context]) {
      const now = Date.now();
      const last = this.lastInfoLogTime[context] || 0;
      if (now - last < this.rateLimits[context]) {
        return;
      }
      this.lastInfoLogTime[context] = now;
    }
    const entry: LogEntry = {
      level: 'info',
      message,
      timestamp: new Date(),
      context,
      data: this.sanitize(data)
    };
    
    this.addLog(entry);
    if (this.shouldPrint('info')) {
      console.info(this.formatMessage('INFO', message, context), entry.data || '');
    }
  }

  warn(message: string, context?: string, data?: any) {
    const entry: LogEntry = {
      level: 'warn',
      message,
      timestamp: new Date(),
      context,
      data: this.sanitize(data)
    };
    
    this.addLog(entry);
    if (this.shouldPrint('warn')) {
      console.warn(this.formatMessage('WARN', message, context), entry.data || '');
    }
  }

  error(message: string, context?: string, error?: any) {
    const entry: LogEntry = {
      level: 'error',
      message,
      timestamp: new Date(),
      context,
      data: this.sanitize(error)
    };
    
    this.addLog(entry);
    if (this.shouldPrint('error')) {
      console.error(this.formatMessage('ERROR', message, context), entry.data || '');
    }
  }

  getLogs(level?: LogEntry['level']): LogEntry[] {
    if (level) {
      return this.logs.filter(log => log.level === level);
    }
    return [...this.logs];
  }

  clearLogs() {
    this.logs = [];
  }

  // Performance logging
  time(label: string) {
    if (!this.shouldPrint('debug')) return;
    console.time(label);
  }

  timeEnd(label: string) {
    if (!this.shouldPrint('debug')) return;
    console.timeEnd(label);
  }

  // Network request logging
  logRequest(method: string, url: string, status: number, duration: number) {
    const message = `${method} ${url} - ${status} (${duration}ms)`;
    const level = status >= 400 ? 'error' : status >= 300 ? 'warn' : 'info';
    
    this[level](message, 'HTTP', {
      method,
      url,
      status,
      duration
    });
  }

  // User action logging
  logUserAction(action: string, data?: any) {
    this.info(`User action: ${action}`, 'USER_ACTION', data);
  }

  // Error boundary logging
  logErrorBoundary(error: Error, errorInfo: any) {
    this.error('Error Boundary caught an error', 'ERROR_BOUNDARY', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack
    });
  }
}

export const logger = new Logger();
export default logger;
