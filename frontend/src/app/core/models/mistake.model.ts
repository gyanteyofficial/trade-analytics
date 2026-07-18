export type MistakeSeverity = 'HIGH' | 'MEDIUM' | 'LOW';
export type MistakeType =
  | 'OVERTRADING'
  | 'REVENGE_TRADING'
  | 'AVERAGING_DOWN'
  | 'EARLY_EXIT'
  | 'HOLDING_LOSER'
  | 'POOR_RR'
  | 'OVERSIZED_POSITION'
  | 'CONSECUTIVE_LOSSES'
  | 'EMOTIONAL_TRADING';

export interface Mistake {
  id: string;
  type: MistakeType;
  severity: MistakeSeverity;
  title: string;
  reason: string;
  suggestion: string;
  pnlImpact: number;
  historicalCount: number;
  detectedAt: string;
  tradeIds: string[];
}
