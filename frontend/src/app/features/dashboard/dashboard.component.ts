import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { NgApexchartsModule } from 'ng-apexcharts';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { MockDataService } from '../../core/services/mock-data.service';
import { Trade } from '../../core/models/trade.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatTableModule,
    MatChipsModule, MatProgressBarModule, MatTooltipModule, MatDividerModule,
    NgApexchartsModule, StatCardComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private mock = inject(MockDataService);

  a = this.mock.analytics;
  recentTrades: Trade[] = this.mock.trades.slice(0, 8);
  mistakes = this.mock.mistakes.slice(0, 3);
  goals = this.mock.goals.filter(g => g.status === 'ACTIVE').slice(0, 3);

  tradeCols = ['symbol', 'type', 'qty', 'price', 'pnl', 'time'];

  // ── Equity Curve ───────────────────────────────────
  equityOptions: any = {};
  equitySeries: any[] = [];

  // ── Monthly PnL ────────────────────────────────────
  monthlyOptions: any = {};
  monthlySeries: any[] = [];

  // ── Win/Loss Pie ───────────────────────────────────
  pieOptions: any = {};
  pieSeries: number[] = [];

  ngOnInit(): void {
    this.buildEquityChart();
    this.buildMonthlyChart();
    this.buildPieChart();
  }

  private buildEquityChart(): void {
    const dp = this.mock.dailyPnl;
    this.equitySeries = [{
      name: 'Cumulative PnL',
      data: dp.map(d => ({ x: d.date, y: d.cumulativePnl })),
    }];
    this.equityOptions = {
      chart: { type: 'area', height: 220, toolbar: { show: false }, sparkline: { enabled: false } },
      stroke: { curve: 'smooth', width: 2 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02 } },
      colors: ['#1565C0'],
      xaxis: { type: 'datetime', labels: { style: { fontSize: '11px' } }, axisBorder: { show: false } },
      yaxis: { labels: { formatter: (v: number) => '₹' + (v/1000).toFixed(0) + 'k', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { x: { format: 'dd MMM' }, y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
      dataLabels: { enabled: false },
    };
  }

  private buildMonthlyChart(): void {
    const mp = this.mock.monthlyPnl;
    this.monthlySeries = [{ name: 'PnL (₹)', data: mp.map(m => m.pnl) }];
    this.monthlyOptions = {
      chart: { type: 'bar', height: 220, toolbar: { show: false } },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '50%' } },
      colors: mp.map(m => m.pnl >= 0 ? '#2E7D32' : '#C62828'),
      xaxis: { categories: mp.map(m => m.month), labels: { style: { fontSize: '11px' } } },
      yaxis: { labels: { formatter: (v: number) => '₹' + (v/1000).toFixed(0) + 'k', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
      dataLabels: { enabled: false },
    };
  }

  private buildPieChart(): void {
    const a = this.a;
    this.pieSeries = [a.winningTrades, a.losingTrades, a.breakEvenTrades];
    this.pieOptions = {
      chart: { type: 'donut', height: 220 },
      labels: ['Wins', 'Losses', 'Break Even'],
      colors: ['#2E7D32', '#C62828', '#E65100'],
      legend: { position: 'bottom', fontSize: '12px' },
      plotOptions: { pie: { donut: { size: '60%' } } },
      dataLabels: { formatter: (v: number) => v.toFixed(1) + '%' },
      tooltip: { y: { formatter: (v: number) => v + ' trades' } },
    };
  }

  formatCurrency(v: number): string {
    const abs = Math.abs(v);
    const fmt = abs >= 100000
      ? '₹' + (abs / 100000).toFixed(2) + 'L'
      : '₹' + abs.toLocaleString('en-IN');
    return (v < 0 ? '-' : '+') + fmt;
  }

  severityColor(s: string): 'warn' | 'accent' | 'primary' {
    return s === 'HIGH' ? 'warn' : s === 'MEDIUM' ? 'accent' : 'primary';
  }
}
