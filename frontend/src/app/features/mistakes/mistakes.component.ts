import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-mistakes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatChipsModule, MatExpansionModule],
  templateUrl: './mistakes.component.html',
  styleUrl: './mistakes.component.scss',
})
export class MistakesComponent {
  private mock = inject(MockDataService);
  mistakes = this.mock.mistakes;
  highCount   = this.mock.mistakes.filter(m => m.severity === 'HIGH').length;
  mediumCount = this.mock.mistakes.filter(m => m.severity === 'MEDIUM').length;
  lowCount    = this.mock.mistakes.filter(m => m.severity === 'LOW').length;

  severityIcon(s: string): string {
    return s === 'HIGH' ? 'error' : s === 'MEDIUM' ? 'warning' : 'info';
  }

  fmt(v: number): string {
    return (v >= 0 ? '+' : '') + '₹' + Math.abs(v).toLocaleString('en-IN');
  }
}
