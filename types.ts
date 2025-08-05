export enum LogLevel {
  INF = 'INF',
  ERR = 'ERR',
  WRN = 'WRN',
  DBG = 'DBG',
  FTL = 'FTL',
  VRB = 'VRB',
  UNKNOWN = 'UNKNOWN'
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  route: string | null;
  responseTime: string | null;
  exception: string | null;
  raw: string;
}
