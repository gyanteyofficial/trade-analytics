import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-charts',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatTabsModule, MatIconModule, NgApexchartsModule],
  templateUrl: './charts.component.html',
  styleUrl: './charts.component.scss',
})
export class ChartsComponent implements OnInit {
  private mock = inject(MockDataService);

  // Equity curve
  equityOptions: any = {};
  equitySeries: any[] = [];

  // Daily PnL bar
  dailyOptions: any = {};
  dailySeries: any[] = [];

  // Drawdown
  drawdownOptions: any = {};
  drawdownSeries: any[] = [];

  // Profit distribution
  distOptions: any = {};
  distSeries: any[] = [];

  ngOnInit(): void {
    this.buildEquity();
    this.buildDaily();
    this.buildDrawdown();
    this.buildDist();
  }

  private buildEquity(): void {
    const dp = this.mock.dailyPnl;
    this.equitySeries = [{ name: 'Equity', data: dp.map(d => ({ x: d.date, y: d.cumulativePnl })) }];
    this.equityOptions = {
      chart: { type: 'area', height: 300, toolbar: { show: true } },
      stroke: { curve: 'smooth', width: 2 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.01 } },
      colors: ['#1565C0'],
      xaxis: { type: 'datetime', labels: { style: { fontSize: '11px' } } },
      yaxis: { labels: { formatter: (v: number) => '₹' + (v / 1000).toFixed(0) + 'k', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { x: { format: 'dd MMM yyyy' }, y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
      dataLabels: { enabled: false },
      annotations: { yaxis: [{ y: 0, strokeDashArray: 0, borderColor: 'var(--border)', label: { text: 'Break Even' } }] },
    };
  }

  private buildDaily(): void {
    const dp = this.mock.dailyPnl;
    this.dailySeries = [{ name: 'Daily PnL', data: dp.map(d => d.pnl) }];
    this.dailyOptions = {
      chart: { type: 'bar', height: 300, toolbar: { show: true } },
      plotOptions: { bar: { borderRadius: 4, columnWidth: '60%' } },
      colors: dp.map(d => d.pnl >= 0 ? '#2E7D32' : '#C62828'),
      xaxis: { categories: dp.map(d => d.date.slice(5)), labels: { rotate: -45, style: { fontSize: '10px' } } },
      yaxis: { labels: { formatter: (v: number) => '₹' + (v / 1000).toFixed(0) + 'k', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { y: { formatter: (v: number) => '₹' + v.toLocaleString('en-IN') } },
      dataLabels: { enabled: false },
    };
  }

  private buildDrawdown(): void {
    const dp = this.mock.dailyPnl;
    let peak = 0, dds: number[] = [];
    for (const d of dp) {
      if (d.cumulativePnl > peak) peak = d.cumulativePnl;
      dds.push(peak > 0 ? ((d.cumulativePnl - peak) / peak) * 100 : 0);
    }
    this.drawdownSeries = [{ name: 'Drawdown %', data: dp.map((d, i) => ({ x: d.date, y: parseFloat(dds[i].toFixed(2)) })) }];
    this.drawdownOptions = {
      chart: { type: 'area', height: 300, toolbar: { show: true } },
      stroke: { curve: 'smooth', width: 2 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.01 } },
      colors: ['#C62828'],
      xaxis: { type: 'datetime', labels: { style: { fontSize: '11px' } } },
      yaxis: { labels: { formatter: (v: number) => v.toFixed(1) + '%', style: { fontSize: '11px' } }, reversed: false },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { x: { format: 'dd MMM' }, y: { formatter: (v: number) => v.toFixed(2) + '%' } },
      dataLabels: { enabled: false },
    };
  }

  private buildDist(): void {
    const buckets = ['<-5k', '-5k to -2k', '-2k to 0', '0 to 2k', '2k to 5k', '>5k'];
    const trades = this.mock.trades;
    const counts = [
      trades.filter(t => t.pnl < -5000).length,
      trades.filter(t => t.pnl >= -5000 && t.pnl < -2000).length,
      trades.filter(t => t.pnl >= -2000 && t.pnl < 0).length,
      trades.filter(t => t.pnl >= 0 && t.pnl < 2000).length,
      trades.filter(t => t.pnl >= 2000 && t.pnl < 5000).length,
      trades.filter(t => t.pnl >= 5000).length,
    ];
    this.distSeries = [{ name: 'Trades', data: counts }];
    this.distOptions = {
      chart: { type: 'bar', height: 300, toolbar: { show: false } },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '55%', distributed: true } },
      colors: ['#C62828', '#D32F2F', '#EF5350', '#66BB6A', '#43A047', '#2E7D32'],
      xaxis: { categories: buckets, labels: { style: { fontSize: '11px' } } },
      yaxis: { labels: { formatter: (v: number) => v + ' trades', style: { fontSize: '11px' } } },
      grid: { borderColor: 'var(--border)', strokeDashArray: 4 },
      tooltip: { y: { formatter: (v: number) => v + ' trades' } },
      dataLabels: { enabled: true, style: { fontSize: '11px' } },
      legend: { show: false },
    };
  }
}
