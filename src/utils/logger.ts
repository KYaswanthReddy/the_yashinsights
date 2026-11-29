export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export class Logger {
  private level: LogLevel;

  constructor(level: LogLevel = 'info') {
    this.level = level;
  }

  log(level: LogLevel, message: string, context?: Record<string, any>): void {
    const timestamp = new Date().toISOString();
    const formatted = `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
    
    if (level === 'error') {
      console.error(formatted, context || '');
    } else if (level === 'warn') {
      console.warn(formatted, context || '');
    } else {
      console.log(formatted, context || '');
    }
  }

  info(msg: string, ctx?: Record<string, any>) { this.log('info', msg, ctx); }
  warn(msg: string, ctx?: Record<string, any>) { this.log('warn', msg, ctx); }
  error(msg: string, ctx?: Record<string, any>) { this.log('error', msg, ctx); }
  debug(msg: string, ctx?: Record<string, any>) { this.log('debug', msg, ctx); }
}

export const logger = new Logger('info');
