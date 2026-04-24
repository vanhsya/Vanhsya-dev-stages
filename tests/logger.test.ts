import type { LogEntry } from '@/lib/services/logger';

describe('Logger environment behavior', () => {
  const originalEnv = process.env.NODE_ENV;
  let consoleDebugSpy: jest.SpyInstance;
  let consoleInfoSpy: jest.SpyInstance;
  let consoleWarnSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.resetModules();
    consoleDebugSpy = jest.spyOn(console, 'debug').mockImplementation(() => {});
    consoleInfoSpy = jest.spyOn(console, 'info').mockImplementation(() => {});
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    jest.restoreAllMocks();
  });

  it('prints logs in development according to level', () => {
    process.env.NODE_ENV = 'development';
    const { logger } = require('@/lib/services/logger');
    logger.setLevel('debug');
    logger.debug('dev debug', 'test');
    logger.info('dev info', 'test');
    logger.warn('dev warn', 'test');
    logger.error('dev error', 'test');
    expect(consoleDebugSpy).toHaveBeenCalled();
    expect(consoleInfoSpy).toHaveBeenCalled();
    expect(consoleWarnSpy).toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalled();
  });

  it('does not print logs in production but retains entries', () => {
    process.env.NODE_ENV = 'production';
    const { logger } = require('@/lib/services/logger');
    logger.setLevel('debug');
    logger.debug('prod debug', 'test');
    logger.info('prod info', 'test');
    logger.warn('prod warn', 'test');
    logger.error('prod error', 'test');
    expect(consoleDebugSpy).not.toHaveBeenCalled();
    expect(consoleInfoSpy).not.toHaveBeenCalled();
    expect(consoleWarnSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    const logs: LogEntry[] = require('@/lib/services/logger').logger.getLogs();
    expect(logs.length).toBeGreaterThanOrEqual(4);
    expect(logs.find(l => l.level === 'error')).toBeTruthy();
  });

  it('redacts sensitive data from logs', () => {
    process.env.NODE_ENV = 'development';
    const { logger } = require('@/lib/services/logger');
    logger.setLevel('debug');
    logger.info('sensitive test', 'test', { email: 'user@example.com', password: 'secret', token: 'abc' });
    const logs: LogEntry[] = require('@/lib/services/logger').logger.getLogs('info');
    const entry = logs[logs.length - 1];
    expect(entry.data.email).toBe('[REDACTED]');
    expect(entry.data.password).toBe('[REDACTED]');
    expect(entry.data.token).toBe('[REDACTED]');
  });
});

