import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { TradingLogEntry } from '../models/trading-log.model';
export type Exchange = 'NFO' | 'BFO';

export interface Instr {
  symbol: string;
  exchange: Exchange;
  tradingsymbol: string;
  token: number;
  lot: number;
}

const MOCK_INSTRUMENTS: Instr[] = [
  { symbol: 'NIFTY251216C25900', exchange: 'NFO', tradingsymbol: 'NIFTY25D1625900CE', token: 12344322, lot: 75 },
  { symbol: 'NIFTY251216P25950', exchange: 'NFO', tradingsymbol: 'NIFTY25D1625950PE', token: 12345090, lot: 75 },
  { symbol: 'BANKNIFTY251230C59200', exchange: 'NFO', tradingsymbol: 'BANKNIFTY25DEC59200CE', token: 13163522, lot: 35 },
  { symbol: 'BANKNIFTY251230P59300', exchange: 'NFO', tradingsymbol: 'BANKNIFTY25DEC59300PE', token: 13168642, lot: 35 },
  { symbol: 'BSX251211C84600', exchange: 'BFO', tradingsymbol: 'SENSEX25D1184600CE', token: 290371077, lot: 20 },
  { symbol: 'BSX251211P84700', exchange: 'BFO', tradingsymbol: 'SENSEX25D1184700PE', token: 290365957, lot: 20 },
];

@Injectable({ providedIn: 'root' })
export class TradingStateService {
  private readonly baseUrl = 'http://localhost:4000';

  constructor(private http: HttpClient) {}

  getInstruments(): Observable<Instr[]> {
    // TODO: replace with real HTTP call when backend is ready:
    // return this.http.get<Instr[]>(`${this.baseUrl}/api/instruments`);
    console.log('[TradingStateService] returning mock instruments');
    return of(MOCK_INSTRUMENTS);
  }
getLogs(): Observable<{ logs: TradingLogEntry[] }> {
  return this.http.get<{ logs: TradingLogEntry[] }>(`${this.baseUrl}/api/logs`);
}
  // stubs for later use
  sendTvSignal(body: { symbol: string; signal: 'BUY' | 'SELL'; buyThreshold?: number }) {
    return this.http.post(`${this.baseUrl}/api/tv-signal`, body);
  }

  sendFakeLtp(body: { symbol: string; ltp: number }) {
    return this.http.post(`${this.baseUrl}/api/fake-ltp`, body);
  }
}
