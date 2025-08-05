import { LogLevel } from './types';

export const LOG_LEVEL_COLORS: Record<LogLevel, string> = {
  [LogLevel.INF]: 'bg-success-container text-on-success-container border-green-300',
  [LogLevel.ERR]: 'bg-error-container text-on-error-container border-red-300',
  [LogLevel.WRN]: 'bg-warning-container text-on-warning-container border-yellow-400',
  [LogLevel.DBG]: 'bg-secondary-container text-on-secondary-container border-purple-300',
  [LogLevel.FTL]: 'bg-tertiary-container text-on-tertiary-container border-pink-300',
  [LogLevel.VRB]: 'bg-surface-variant text-on-surface-variant border-gray-400',
  [LogLevel.UNKNOWN]: 'bg-surface-variant text-on-surface-variant border-gray-400',
};

export const LOG_LEVEL_TEXT_COLORS: Record<LogLevel, string> = {
  [LogLevel.INF]: 'text-success',
  [LogLevel.ERR]: 'text-error',
  [LogLevel.WRN]: 'text-warning',
  [LogLevel.DBG]: 'text-secondary',
  [LogLevel.FTL]: 'text-tertiary',
  [LogLevel.VRB]: 'text-on-surface-variant',
  [LogLevel.UNKNOWN]: 'text-on-surface-variant',
};

export const ITEMS_PER_PAGE = 25;
