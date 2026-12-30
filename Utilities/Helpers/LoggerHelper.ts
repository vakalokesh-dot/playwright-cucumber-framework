/**
 * LoggerHelper.ts
 * Helper functions for logging
 */

import { mkdirSync, appendFileSync } from 'fs';
import path from 'path';
import { readFileSync } from 'fs';

const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));

const LOG_LEVELS = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
};

/**
 * Get current timestamp
 */
function getTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Format log message
 */
function formatMessage(level: string, message: string): string {
  return `[${getTimestamp()}] [${level}] ${message}`;
}

/**
 * Log to console
 */
function logToConsole(level: string, message: string): void {
  const formatted = formatMessage(level, message);
  
  switch (level) {
    case LOG_LEVELS.DEBUG:
      console.debug(formatted);
      break;
    case LOG_LEVELS.INFO:
      console.info(formatted);
      break;
    case LOG_LEVELS.WARN:
      console.warn(formatted);
      break;
    case LOG_LEVELS.ERROR:
      console.error(formatted);
      break;
    default:
      console.log(formatted);
  }
}

/**
 * Log to file
 */
function logToFile(level: string, message: string): void {
  if (!settings.logging.enabled) {
    return;
  }

  const logPath = settings.logging.logPath;
  mkdirSync(logPath, { recursive: true });

  const logFile = path.join(logPath, `test-${new Date().toISOString().split('T')[0]}.log`);
  const formatted = formatMessage(level, message);

  appendFileSync(logFile, `${formatted}\n`);
}

/**
 * Main logger function
 */
function log(level: string, message: string): void {
  logToConsole(level, message);
  logToFile(level, message);
}

export const Logger = {
  debug: (message: string) => log(LOG_LEVELS.DEBUG, message),
  info: (message: string) => log(LOG_LEVELS.INFO, message),
  warn: (message: string) => log(LOG_LEVELS.WARN, message),
  error: (message: string) => log(LOG_LEVELS.ERROR, message),
};
