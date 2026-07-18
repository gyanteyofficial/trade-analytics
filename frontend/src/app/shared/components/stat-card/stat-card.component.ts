import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent {
  title  = input.required<string>();
  value  = input.required<string>();
  icon   = input.required<string>();
  sub    = input<string>('');
  trend  = input<'up' | 'down' | 'neutral'>('neutral');
  color  = input<'default' | 'success' | 'error' | 'warning'>('default');
}
