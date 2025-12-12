import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

export type TimelineMode = 'market' | 'nonmarket';

export interface TimeSelection {
  hour: number;
  minute: number | null; // null = whole hour
}

@Component({
  selector: 'app-time-navigator',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './time-navigator.component.html',
  styleUrls: ['./time-navigator.component.css'],
})
export class TimeNavigatorComponent {
  @Input({ required: true }) mode!: TimelineMode;
  @Output() selectTime = new EventEmitter<TimeSelection>();

  selectedHour: number | null = null;
  selectedMinute: number | null = null;

  get hours(): number[] {
    if (this.mode === 'market') return [9, 10, 11, 12, 13, 14, 15];
    return Array.from({ length: 24 }, (_, i) => i);
  }

  minutesForHour(h: number): number[] {
    if (this.mode === 'nonmarket') return Array.from({ length: 60 }, (_, i) => i);

    // market: 09:15–15:30
    if (h === 9) return Array.from({ length: 45 }, (_, i) => i + 15); // 15..59
    if (h === 15) return Array.from({ length: 31 }, (_, i) => i);     // 00..30
    return Array.from({ length: 60 }, (_, i) => i);
  }

  pickHour(h: number): void {
    this.selectedHour = h;
    this.selectedMinute = null;
    this.selectTime.emit({ hour: h, minute: null });
  }

  pickMinute(m: number): void {
    if (this.selectedHour == null) return;
    this.selectedMinute = m;
    this.selectTime.emit({ hour: this.selectedHour, minute: m });
  }

  pad2(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
