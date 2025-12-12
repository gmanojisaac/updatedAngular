import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { TradingStateService, Instr } from '../services/trading-state.service';
import { MarketTimelineComponent } from '../market-timeline/market-timeline.component';
import { NonMarketTimelineComponent } from '../nonmarket-timeline/nonmarket-timeline.component';

@Component({
  selector: 'app-fsm-shell',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatStepperModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MarketTimelineComponent,
NonMarketTimelineComponent
  ],
  templateUrl: './fsm-shell.html',
  styleUrls: ['./fsm-shell.css'],
})
export class FsmShellComponent implements OnInit {
  instruments$!: Observable<Instr[]>;
  displayedColumns = ['symbol', 'exchange', 'tradingsymbol', 'lot', 'token'];

  // fake test controls for Step 3
  selectedSymbol: string | null = null;
  fakeSignal: 'BUY' | 'SELL' = 'BUY';
  fakeThreshold?: number;
  fakeLtp?: number;

  constructor(private svc: TradingStateService) {}

  ngOnInit(): void {
    this.instruments$ = this.svc.getInstruments();
  }

  sendFakeSignal(): void {
    if (!this.selectedSymbol) return;
    this.svc
      .sendTvSignal({
        symbol: this.selectedSymbol,
        signal: this.fakeSignal,
        buyThreshold: this.fakeThreshold,
      })
      .subscribe({
        next: () => console.log('[FSM] Fake signal sent'),
        error: (e) => console.error('[FSM] Fake signal error', e),
      });
  }

  sendFakeLtp(): void {
    if (!this.selectedSymbol || this.fakeLtp == null) return;
    this.svc
      .sendFakeLtp({
        symbol: this.selectedSymbol,
        ltp: this.fakeLtp,
      })
      .subscribe({
        next: () => console.log('[FSM] Fake LTP sent'),
        error: (e) => console.error('[FSM] Fake LTP error', e),
      });
  }
}
