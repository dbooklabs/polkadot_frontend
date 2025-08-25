// src/utils/logger.ts

// Local log level enum (replaces @grafana/faro-web-sdk)
export enum LogLevel {
  TRACE = "trace",
  DEBUG = "debug",
  LOG = "log",
  INFO = "info",
  WARN = "warn",
  ERROR = "error",
}

interface LogOptions<T extends Record<string, unknown> = Record<string, unknown>> {
  context?: string; // e.g. 'auth', 'api', 'deposit'
  data?: T;         // Structured log data
}

// Priority mapping for thresholding
const LOG_LEVELS: Record<LogLevel, number> = {
  [LogLevel.TRACE]: 0,
  [LogLevel.DEBUG]: 1,
  [LogLevel.LOG]: 2,
  [LogLevel.INFO]: 3,
  [LogLevel.WARN]: 4,
  [LogLevel.ERROR]: 5,
};

function parseLogLevel(raw?: string | null): LogLevel | undefined {
  if (!raw) return undefined;
  const v = raw.toLowerCase();
  switch (v) {
    case LogLevel.TRACE:
      return LogLevel.TRACE;
    case LogLevel.DEBUG:
      return LogLevel.DEBUG;
    case LogLevel.LOG:
      return LogLevel.LOG;
    case LogLevel.INFO:
      return LogLevel.INFO;
    case LogLevel.WARN:
      return LogLevel.WARN;
    case LogLevel.ERROR:
      return LogLevel.ERROR;
    default:
      return undefined;
  }
}

// Resolve current threshold:
// - VITE_LOG_LEVEL takes precedence if valid
// - default: INFO in production, DEBUG otherwise
const ENV_LEVEL = parseLogLevel(import.meta.env.VITE_LOG_LEVEL as string | undefined);
const CURRENT_LEVEL: LogLevel =
  ENV_LEVEL ?? (import.meta.env.MODE === "production" ? LogLevel.INFO : LogLevel.DEBUG);

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS[level] >= LOG_LEVELS[CURRENT_LEVEL];
}

function formatMessage(level: LogLevel, msg: string, context?: string) {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}]${context ? ` [${context}]` : ""} - ${msg}`;
}

function log<T extends Record<string, unknown>>(
  level: LogLevel,
  msg: string,
  options?: LogOptions<T>
) {
  if (!shouldLog(level)) return;

  const formatted = formatMessage(level, msg, options?.context);
  const contextObj = {
    ...(options?.context ? { module: options.context } : {}),
    ...(options?.data || {}),
  };

  // Console only (no Faro)
  switch (level) {
    case LogLevel.TRACE:
    case LogLevel.DEBUG:
    case LogLevel.LOG:
      console.debug(formatted, contextObj);
      break;
    case LogLevel.INFO:
      console.info(formatted, contextObj);
      break;
    case LogLevel.WARN:
      console.warn(formatted, contextObj);
      break;
    case LogLevel.ERROR:
      console.error(formatted, contextObj);
      break;
  }
}

export const logger = {
  trace: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.TRACE, msg, options),
  debug: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.DEBUG, msg, options),
  log: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.LOG, msg, options),
  info: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.INFO, msg, options),
  warn: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.WARN, msg, options),
  error: <T extends Record<string, unknown>>(msg: string, options?: LogOptions<T>) =>
    log(LogLevel.ERROR, msg, options),
};
