import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-goals',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatProgressBarModule, MatButtonModule, MatIconModule, MatChipsModule],
  templateUrl: './goals.component.html',
  styleUrl: './goals.component.scss',
})
export class GoalsComponent {
  private mock = inject(MockDataService);
  goals = this.mock.goals;

  statusColor(s: string): string {
    return s === 'ACHIEVED' ? 'positive' : s === 'FAILED' ? 'negative' : s === 'ACTIVE' ? 'primary' : 'neutral';
  }

  fmt(v: number): string {
    return '₹' + Math.abs(v).toLocaleString('en-IN');
  }

  progressColor(pct: number, status: string): string {
    if (status === 'ACHIEVED') return 'accent';
    return pct >= 80 ? 'primary' : pct >= 50 ? 'primary' : 'warn';
  }
}
