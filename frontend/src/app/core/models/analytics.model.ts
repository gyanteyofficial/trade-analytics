export interface AnalyticsSummary {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  breakEvenTrades: number;
  winRate: number;
  lossRate: number;
  profitFactor: number;
  expectancy: number;
  riskRewardRatio: number;

  totalPnl: number;
  grossProfit: number;
  grossLoss: number;
  netProfit: number;
  totalBrokerCharges: number;
  totalTaxes: number;

  todayPnl: number;
  weeklyPnl: number;
  monthlyPnl: number;
  yearlyPnl: number;

  averageWin: number;
  averageLoss: number;
  averageTrade: number;
  largestWin: number;
  largestLoss: number;

  maxDrawdown: number;
  currentDrawdown: number;
  maxConsecutiveWins: number;
  maxConsecutiveLosses: number;

  averageHoldingTime: number; // minutes
  averageDailyTrades: number;
  tradeFrequency: number;

  bestTradingDay: string;
  worstTradingDay: string;
  bestMonth: string;
  worstMonth: string;
}

export interface DailyPnl {
  date: string;
  pnl: number;
  trades: number;
  cumulativePnl: number;
}

export interface MonthlyPnl {
  month: string;
  pnl: number;
  trades: number;
  winRate: number;
}

export interface WeekdayPerformance {
  day: string;
  pnl: number;
  trades: number;
  winRate: number;
}

export interface InstrumentPerformance {
  symbol: string;
  pnl: number;
  trades: number;
  winRate: number;
}
