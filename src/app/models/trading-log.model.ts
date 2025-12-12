export type MinuteMode = 'idle' | 'blocked' | 'tracking';
export type LogSource = 'SERVER' | 'ANGULAR' | 'TEST';

export interface TradingLogEntry {
  ts: string;            // ISO string from server or sim
  symbol: string;
  source: LogSource;
  event: string;
  details?: string;
  minuteMode?: MinuteMode;
}
