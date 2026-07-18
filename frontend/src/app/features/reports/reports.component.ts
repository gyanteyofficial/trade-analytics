import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTabsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
})
export class ReportsComponent {
  private mock = inject(MockDataService);
  a = this.mock.analytics;
  monthlyPnl = this.mock.monthlyPnl;

  abs = Math.abs;

  fmt(v: number, prefix = '₹'): string {
    const s = v >= 0 ? '+' : '-';
    return s + prefix + Math.abs(v).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  exportCsv(): void {
    const blob = new Blob(['Trade Analytics Report\nGenerated: ' + new Date().toLocaleString()], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'report.csv'; a.click();
  }
}
