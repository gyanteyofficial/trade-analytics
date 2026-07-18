import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MockDataService } from '../../core/services/mock-data.service';
import { Trade } from '../../core/models/trade.model';

@Component({
  selector: 'app-trades',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, FormsModule, MatTableModule, MatSortModule, MatPaginatorModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatTooltipModule, MatMenuModule,
  ],
  templateUrl: './trades.component.html',
  styleUrl: './trades.component.scss',
})
export class TradesComponent {
  private mock = inject(MockDataService);

  search = signal('');
  segmentFilter = signal('');
  productFilter = signal('');
  page = signal(0);
  pageSize = signal(10);

  allTrades = this.mock.trades;

  filtered = computed(() => {
    let t = this.allTrades;
    const q = this.search().toLowerCase();
    if (q) t = t.filter(x => x.symbol.toLowerCase().includes(q));
    if (this.segmentFilter()) t = t.filter(x => x.segment === this.segmentFilter());
    if (this.productFilter()) t = t.filter(x => x.productType === this.productFilter());
    return t;
  });

  paged = computed(() => {
    const s = this.page() * this.pageSize();
    return this.filtered().slice(s, s + this.pageSize());
  });

  cols = ['symbol', 'segment', 'type', 'qty', 'avgPrice', 'execPrice', 'pnl', 'netPnl', 'charges', 'holdTime', 'date', 'actions'];
  segments = ['EQUITY', 'FO', 'CURRENCY'];
  products = ['INTRADAY', 'DELIVERY', 'OPTIONS', 'FUTURES'];

  onPage(e: PageEvent): void {
    this.page.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }

  formatPnl(v: number): string {
    const s = v >= 0 ? '+' : '';
    return s + '₹' + Math.abs(v).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  formatTime(mins: number): string {
    if (mins < 60) return mins + 'm';
    return Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm';
  }

  exportCsv(): void {
    const headers = ['Symbol','Type','Segment','Qty','Avg Price','Exec Price','PnL','Net PnL','Charges','Date'];
    const rows = this.filtered().map(t => [
      t.symbol, t.tradeType, t.segment, t.quantity, t.averagePrice,
      t.executedPrice, t.pnl, t.netPnl, t.brokerCharges, t.executionTime,
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'trades.csv';
    a.click();
  }
}
