import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatCardModule, MatTabsModule, MatIconModule, MatTableModule, NgApexchartsModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
})
export class AnalyticsComponent implements OnInit {
  private mock = inject(MockDataService);
  a = this.mock.analytics;
  weekdayPerf = this.mock.weekdayPerformance;
  instrumentPerf = this.mock.instrumentPerformance;
  instrCols = ['symbol', 'trades', 'winRate', 'pnl'];

  weekdayOptions: any = {};
  weekdaySeries: any[] = [];
  heatmapOptions: any = {};
  heatmapSeries: any[] = [];

  ngOnInit(): void {
    this.buildWeekdayChart();
    this.buildHeatmap();
  }

  private buildWeekdayChart(): void {
    this.weekdaySeries = [{ name: 'PnL', data: this.weekdayPerf.map(w => w.pnl) }];
    this.weekdayOptions = {
      chart: { type: 'bar', height: 200, toolbar: { show: false } },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '50%' } },
      colors: this.weekdayPerf.map(w => w.pnl >= 0 ? '#2E7D32' : '#C62828'),
      xaxis: { categories: this.weekdayPerf.map(w => w.day), labels: { style: { fontSize: '12px' } } },
      yaxis: { labels: { formatter: (v: number) => '₹' + (v / 1000).toFixed(0) + 'k', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
      dataLabels: { enabled: false },
    };
  }

  private buildHeatmap(): void {
    const hours = ['9am','10am','11am','12pm','1pm','2pm','3pm'];
    const days = ['Mon','Tue','Wed','Thu','Fri'];
    this.heatmapSeries = days.map(d => ({
      name: d,
      data: hours.map(h => ({ x: h, y: Math.floor(Math.random() * 8000 - 2000) })),
    }));
    this.heatmapOptions = {
      chart: { type: 'heatmap', height: 200, toolbar: { show: false } },
      colors: ['#1565C0'],
      dataLabels: { enabled: false },
      grid: { show: false },
      tooltip: { y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
    };
  }

  abs = Math.abs;

  fmt(v: number): string {
    const s = v >= 0 ? '+' : '';
    return s + '₹' + Math.abs(v).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  fmtTime(mins: number): string {
    if (mins < 60) return mins + ' min';
    return Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm';
  }
}
