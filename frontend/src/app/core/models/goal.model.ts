export type GoalType = 'MONTHLY_PROFIT' | 'MAX_DAILY_LOSS' | 'MAX_DRAWDOWN' | 'MAX_TRADES' | 'DAILY_TARGET';
export type GoalStatus = 'ACTIVE' | 'ACHIEVED' | 'FAILED' | 'PAUSED';

export interface Goal {
  id: string;
  type: GoalType;
  title: string;
  targetValue: number;
  currentValue: number;
  startDate: string;
  endDate: string;
  status: GoalStatus;
  progressPercent: number;
}
