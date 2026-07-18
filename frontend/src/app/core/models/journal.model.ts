export type Emotion = 'CONFIDENT' | 'FEARFUL' | 'GREEDY' | 'NEUTRAL' | 'ANXIOUS' | 'EXCITED';
export type Confidence = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Journal {
  id: string;
  tradeId: string;
  symbol: string;
  date: string;
  notes: string;
  emotion: Emotion;
  confidence: Confidence;
  setup: string;
  strategyName: string;
  lessonsLearned: string;
  tags: string[];
  screenshotUrl?: string;
  pnl: number;
}
