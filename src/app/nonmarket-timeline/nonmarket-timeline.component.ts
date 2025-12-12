import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { map, Observable } from 'rxjs';
import { TradingLogEntry } from '../models/trading-log.model';
import { FsmEngineService } from '../services/fsm-engine.service';
import { TimeNavigatorComponent, TimeSelection } from '../time-navigator/time-navigator.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-nonmarket-timeline',
  standalone: true,
  imports: [CommonModule, ScrollingModule, TimeNavigatorComponent, MatButtonModule],
  templateUrl: './nonmarket-timeline.component.html',
  styleUrls: ['./nonmarket-timeline.component.css'],
})
export class NonMarketTimelineComponent {
  @ViewChild(CdkVirtualScrollViewport) viewport!: CdkVirtualScrollViewport;

  selected: TimeSelection = { hour: 0, minute: null };

logs$!: Observable<TradingLogEntry[]>;
filtered$!: Observable<TradingLogEntry[]>;

  constructor(private engine: FsmEngineService) {
      this.logs$ = this.engine.getLogs$();

  this.filtered$ = this.logs$.pipe(
    map((logs) => this.filterLogs(logs))
  );
  }

  onPick(sel: TimeSelection): void {
    this.selected = sel;
    queueMicrotask(() => this.viewport?.scrollToIndex(0));
  }

  seed(): void {
    this.engine.generateTestLogsForToday24h();
    queueMicrotask(() => this.viewport?.scrollToIndex(0));
  }

  clear(): void {
    this.engine.clearLogs();
    queueMicrotask(() => this.viewport?.scrollToIndex(0));
  }

  private filterLogs(logs: TradingLogEntry[]): TradingLogEntry[] {
    const { hour, minute } = this.selected;
    return logs
      .map(x => ({...x, _d: new Date(x.ts)} as any))
      .filter(x => {
        const d = x._d as Date;
        if (d.getHours() !== hour) return false;
        if (minute === null) return true;
        return d.getMinutes() === minute;
      })
      .sort((a: any, b: any) => (a._d as Date).getTime() - (b._d as Date).getTime())
      .map(({ _d, ...rest }: any) => rest);
  }

  fmtTime(iso: string): string {
    const d = new Date(iso);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }
}
