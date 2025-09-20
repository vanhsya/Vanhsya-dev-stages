// Simple logger replacement to maintain compatibility
export interface LogContext {
  userId?: string;
  sessionId?: string;
  service?: string;
  metadata?: Record<string, unknown>;
  error?: Error;
}

export interface ILogger {
  debug(message: string, context?: Partial<LogContext>): void;
  info(message: string, context?: Partial<LogContext>): void;
  warn(message: string, context?: Partial<LogContext>): void;
  error(message: string, context?: Partial<LogContext>): void;
  fatal(message: string, context?: Partial<LogContext>): void;
}

class SimpleLogger implements ILogger {
  debug(message: string, context?: Partial<LogContext>): void {
    console.log(`[DEBUG] ${message}`, context || {});
  }

  info(message: string, context?: Partial<LogContext>): void {
    console.log(`[INFO] ${message}`, context || {});
  }

  warn(message: string, context?: Partial<LogContext>): void {
    console.warn(`[WARN] ${message}`, context || {});
  }

  error(message: string, context?: Partial<LogContext>): void {
    console.error(`[ERROR] ${message}`, context || {});
  }

  fatal(message: string, context?: Partial<LogContext>): void {
    console.error(`[FATAL] ${message}`, context || {});
  }
}

export const logger = new SimpleLogger();