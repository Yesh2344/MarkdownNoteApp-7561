/**
 * Centralised configuration loader.
 *
 * Reads environment variables prefixed with VITE_ (Vite injects them at build time).
 * Provides default fallbacks and validates required values.
 */

interface Config {
  APP_TITLE: string;
  LOG_LEVEL: 'error' | 'warn' | 'info' | 'debug';
}

/**
 * Simple logger that respects the configured log level.
 */
class Logger {
  private level: number;
  private levels = { error: 0, warn: 1, info: 2, debug: 3 };

  constructor(level: Config['LOG_LEVEL']) {
    this.level = this.levels[level] ?? this.levels.info;
  }

  private shouldLog(methodLevel: number) {
    return methodLevel <= this.level;
  }

  error(message: string, ...args: unknown[]) {
    if (this.shouldLog(this.levels.error)) console.error(`[ERROR] ${message}`, ...args);
  }

  warn(message: string, ...args: unknown[]) {
    if (this.shouldLog(this.levels.warn)) console.warn(`[WARN] ${message}`, ...args);
  }

  info(message: string, ...args: unknown[]) {
    if (this.shouldLog(this.levels.info)) console.info(`[INFO] ${message}`, ...args);
  }

  debug(message: string, ...args: unknown[]) {
    if (this.shouldLog(this.levels.debug)) console.debug(`[DEBUG] ${message}`, ...args);
  }
}

/**
 * Load and validate configuration.
 */
function loadConfig(): Config {
  const APP_TITLE = import.meta.env.VITE_APP_TITLE?.trim();
  const LOG_LEVEL = (import.meta.env.VITE_LOG_LEVEL?.trim() as Config['LOG_LEVEL']) ?? 'info';

  if (!APP_TITLE) {
    throw new Error('VITE_APP_TITLE is required in environment configuration.');
  }

  if (!['error', 'warn', 'info', 'debug'].includes(LOG_LEVEL)) {
    throw new Error(`Invalid VITE_LOG_LEVEL: ${LOG_LEVEL}. Expected one of error|warn|info|debug.`);
  }

  return { APP_TITLE, LOG_LEVEL };
}

export const config = loadConfig();
export const logger = new Logger(config.LOG_LEVEL);