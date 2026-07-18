export type NotificationType =
  | 'DAILY_LOSS_LIMIT'
  | 'TRADE_COUNT_LIMIT'
  | 'LARGE_DRAWDOWN'
  | 'WINNING_STREAK'
  | 'MONTHLY_GOAL'
  | 'BROKER_SYNC'
  | 'MISTAKE_DETECTED'
  | 'GENERAL';

export type NotificationPriority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}
