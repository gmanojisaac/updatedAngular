import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TradingStateService } from './trading-state.service';
import { TradingLogEntry } from '../models/trading-log.model';
import { timer, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class FsmEngineService {
  private logs: TradingLogEntry[] = [];
  private logs$ = new BehaviorSubject<TradingLogEntry[]>([]);
  private pollSub?: Subscription;

  private seen = new Set<string>(); // dedupe key set

  constructor(private api: TradingStateService) {}

  getLogs$(): Observable<TradingLogEntry[]> {
    return this.logs$.asObservable();
  }

  startServerPolling(): void {
    if (this.pollSub) return;

    this.pollSub = timer(0, 1000)
      .pipe(switchMap(() => this.api.getLogs()))
      .subscribe({
        next: (resp) => this.ingest(resp.logs ?? []),
        error: (e) => console.error('[FsmEngine] poll error', e),
      });
  }

  stopServerPolling(): void {
    this.pollSub?.unsubscribe();
    this.pollSub = undefined;
  }

  private ingest(incoming: TradingLogEntry[]): void {
    let added = 0;

    for (const x of incoming) {
      const key = this.keyOf(x);
      if (this.seen.has(key)) continue;

      this.seen.add(key);
      this.logs.push(x);
      added++;
    }

    if (added) {
      this.logs.sort((a, b) => +new Date(a.ts) - +new Date(b.ts));
      this.logs$.next(this.logs);
    }
  }

  private keyOf(x: TradingLogEntry): string {
    return `${x.ts}|${x.symbol}|${x.source}|${x.event}|${x.details ?? ''}`;
  }




  pushLog(entry: TradingLogEntry): void {
    this.logs.push(entry);
    this.logs$.next(this.logs);
  }

  clearLogs(): void {
    this.logs = [];
    this.logs$.next(this.logs);
  }

  // --------- test helper (no backend needed) ----------
  generateTestLogsForToday24h(symbol = 'NIFTY251216C25900'): void {
    const now = new Date();
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const mk = (h: number, m: number, s: number, event: string, details: string) => ({
      ts: new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, m, s).toISOString(),
      symbol,
      source: 'TEST' as const,
      event,
      details
    });

    this.clearLogs();
    this.pushLog(mk(9, 15, 0, 'TV_BUY_SIGNAL', 'BUY'));
    this.pushLog(mk(9, 15, 2, 'NEW_BFLAG_TRUE', 'set'));
    this.pushLog(mk(9, 15, 5, 'SESSION_START', 'pnl=0'));
    this.pushLog(mk(9, 16, 1, 'TICK', 'unreal=10'));
    this.pushLog(mk(9, 16, 10, 'ANGULAR_BUY', 'dynamic>0 & unreal>0'));
    this.pushLog(mk(9, 17, 0, 'TV_SELL_SIGNAL', 'SELL'));
    this.pushLog(mk(9, 17, 1, 'NEW_SFLAG_TRUE', 'set'));
    this.pushLog(mk(9, 17, 5, 'SESSION_END', 'pnl=12'));
    this.pushLog(mk(9, 17, 6, 'ANGULAR_SELL', 'newSFlagTrue'));
    this.pushLog(mk(15, 30, 0, 'MARKET_CLOSE', 'done'));

    // Add a few non-market examples
    this.pushLog(mk(2, 10, 0, 'TEST_MODE', 'weekend replay'));
    this.pushLog(mk(22, 45, 30, 'TEST_TICK', 'ltp=25920'));
  }
}
