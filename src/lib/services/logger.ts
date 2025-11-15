// Structured logger with timestamps and severity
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
  private ts() {
    return new Date().toISOString();
  }

  private serialize(context?: Partial<LogContext>) {
    if (!context) return '';
    const base: Record<string, unknown> = { ...context };
    if (context.error instanceof Error) {
      base.error = {
        message: context.error.message,
        stack: context.error.stack,
        name: context.error.name,
      };
    }
    try {
      return ` ${JSON.stringify(base)}`;
    } catch {
      return ' [context-unserializable]';
    }
  }

  debug(message: string, context?: Partial<LogContext>): void {
    if (process.env.NODE_ENV === 'production') return; // suppress in prod
    console.log(`[${this.ts()}] [DEBUG] ${message}${this.serialize(context)}`);
  }

  info(message: string, context?: Partial<LogContext>): void {
    console.log(`[${this.ts()}] [INFO] ${message}${this.serialize(context)}`);
  }

  warn(message: string, context?: Partial<LogContext>): void {
    console.warn(`[${this.ts()}] [WARN] ${message}${this.serialize(context)}`);
  }

  error(message: string, context?: Partial<LogContext>): void {
    console.error(`[${this.ts()}] [ERROR] ${message}${this.serialize(context)}`);
  }

  fatal(message: string, context?: Partial<LogContext>): void {
    console.error(`[${this.ts()}] [FATAL] ${message}${this.serialize(context)}`);
  }
}

export const logger = new SimpleLogger();
