import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { map, Observable } from 'rxjs';
import { TradingLogEntry } from '../models/trading-log.model';
import { FsmEngineService } from '../services/fsm-engine.service';
import { TimeNavigatorComponent, TimeSelection } from '../time-navigator/time-navigator.component';


@Component({
  selector: 'app-market-timeline',
  standalone: true,
  imports: [CommonModule, ScrollingModule, TimeNavigatorComponent],
  templateUrl: './market-timeline.component.html',
  styleUrls: ['./market-timeline.component.css'],
})
export class MarketTimelineComponent {
  @ViewChild(CdkVirtualScrollViewport) viewport!: CdkVirtualScrollViewport;

  selected: TimeSelection = { hour: 9, minute: 15 };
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
    // jump after selection: scroll to first matching log (or top if none)
    this.filtered$.pipe(map(list => list.length)).subscribe(() => {
      queueMicrotask(() => this.viewport?.scrollToIndex(0));
    });
  }

  private filterLogs(logs: TradingLogEntry[]): TradingLogEntry[] {
    const { hour, minute } = this.selected;
    return logs
      .map(x => ({...x, _d: new Date(x.ts)} as any))
      .filter(x => {
        const d = x._d as Date;
        const h = d.getHours();
        const m = d.getMinutes();
        const inMarket =
          (h > 9 || (h === 9 && m >= 15)) &&
          (h < 15 || (h === 15 && m <= 30));
        if (!inMarket) return false;
        if (h !== hour) return false;
        if (minute === null) return true;
        return m === minute;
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
