import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MockDataService } from '../../core/services/mock-data.service';
import { Notification } from '../../core/models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss',
})
export class NotificationsComponent {
  private mock = inject(MockDataService);
  notifications = signal([...this.mock.notifications]);

  markRead(id: string): void {
    this.notifications.update(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  }

  markAllRead(): void {
    this.notifications.update(ns => ns.map(n => ({ ...n, read: true })));
  }

  typeIcon(t: string): string {
    const map: Record<string, string> = {
      DAILY_LOSS_LIMIT: 'money_off', TRADE_COUNT_LIMIT: 'exposure', LARGE_DRAWDOWN: 'trending_down',
      WINNING_STREAK: 'local_fire_department', MONTHLY_GOAL: 'flag', BROKER_SYNC: 'sync', MISTAKE_DETECTED: 'error_outline', GENERAL: 'notifications',
    };
    return map[t] || 'notifications';
  }

  priorityClass(p: string): string {
    return p === 'HIGH' ? 'prio-high' : p === 'MEDIUM' ? 'prio-medium' : 'prio-low';
  }

  unreadCount = () => this.notifications().filter(n => !n.read).length;
}
