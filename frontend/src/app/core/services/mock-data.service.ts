import { Injectable } from '@angular/core';
import { Trade } from '../models/trade.model';
import { AnalyticsSummary, DailyPnl, MonthlyPnl, WeekdayPerformance, InstrumentPerformance } from '../models/analytics.model';
import { Mistake } from '../models/mistake.model';
import { Goal } from '../models/goal.model';
import { BrokerAccount } from '../models/broker.model';
import { Journal } from '../models/journal.model';
import { Notification } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {

  readonly trades: Trade[] = [
    { id:'1', tradeId:'T001', orderId:'O001', symbol:'RELIANCE', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:100, averagePrice:2850, executedPrice:2920, brokerCharges:28.5, taxes:42, orderTime:'2026-07-18T09:15:00', executionTime:'2026-07-18T14:20:00', pnl:7000, netPnl:6929.5, holdingTime:305, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'2', tradeId:'T002', orderId:'O002', symbol:'TCS', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:20, averagePrice:3850, executedPrice:3780, brokerCharges:15.4, taxes:22, orderTime:'2026-07-18T10:00:00', executionTime:'2026-07-18T15:10:00', pnl:-1400, netPnl:-1437.4, holdingTime:310, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'3', tradeId:'T003', orderId:'O003', symbol:'INFY', exchange:'NSE', segment:'EQUITY', productType:'DELIVERY', tradeType:'BUY', quantity:50, averagePrice:1750, executedPrice:1820, brokerCharges:8.75, taxes:12, orderTime:'2026-07-17T09:30:00', executionTime:'2026-07-17T14:45:00', pnl:3500, netPnl:3479.25, holdingTime:435, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'4', tradeId:'T004', orderId:'O004', symbol:'HDFCBANK', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:30, averagePrice:1550, executedPrice:1590, brokerCharges:11.25, taxes:16, orderTime:'2026-07-17T11:00:00', executionTime:'2026-07-17T13:30:00', pnl:1200, netPnl:1172.75, holdingTime:150, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'5', tradeId:'T005', orderId:'O005', symbol:'NIFTY26JUL24000CE', exchange:'NFO', segment:'FO', productType:'OPTIONS', tradeType:'BUY', quantity:100, averagePrice:145, executedPrice:175, brokerCharges:14.5, taxes:20, orderTime:'2026-07-16T09:20:00', executionTime:'2026-07-16T11:45:00', pnl:3000, netPnl:2965.5, holdingTime:145, strikePrice:24000, expiryDate:'2026-07-31', optionType:'CE', brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'6', tradeId:'T006', orderId:'O006', symbol:'WIPRO', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:200, averagePrice:520, executedPrice:508, brokerCharges:20.8, taxes:30, orderTime:'2026-07-16T10:30:00', executionTime:'2026-07-16T14:20:00', pnl:-2400, netPnl:-2450.8, holdingTime:230, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'7', tradeId:'T007', orderId:'O007', symbol:'SBIN', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:150, averagePrice:780, executedPrice:798, brokerCharges:17.55, taxes:25, orderTime:'2026-07-15T09:45:00', executionTime:'2026-07-15T12:00:00', pnl:2700, netPnl:2657.45, holdingTime:135, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'8', tradeId:'T008', orderId:'O008', symbol:'AXISBANK', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:80, averagePrice:1120, executedPrice:1145, brokerCharges:12.8, taxes:18, orderTime:'2026-07-15T11:15:00', executionTime:'2026-07-15T14:50:00', pnl:2000, netPnl:1969.2, holdingTime:215, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'9', tradeId:'T009', orderId:'O009', symbol:'BANKNIFTY26JUL51000PE', exchange:'NFO', segment:'FO', productType:'OPTIONS', tradeType:'BUY', quantity:50, averagePrice:230, executedPrice:185, brokerCharges:11.5, taxes:16, orderTime:'2026-07-14T09:15:00', executionTime:'2026-07-14T10:30:00', pnl:-2250, netPnl:-2277.5, holdingTime:75, strikePrice:51000, expiryDate:'2026-07-24', optionType:'PE', brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'10', tradeId:'T010', orderId:'O010', symbol:'ICICIBANK', exchange:'NSE', segment:'EQUITY', productType:'DELIVERY', tradeType:'BUY', quantity:60, averagePrice:1280, executedPrice:1320, brokerCharges:9.6, taxes:14, orderTime:'2026-07-14T13:00:00', executionTime:'2026-07-14T15:00:00', pnl:2400, netPnl:2376.4, holdingTime:120, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'11', tradeId:'T011', orderId:'O011', symbol:'TATAMOTORS', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:250, averagePrice:930, executedPrice:952, brokerCharges:22.25, taxes:32, orderTime:'2026-07-11T09:20:00', executionTime:'2026-07-11T13:45:00', pnl:5500, netPnl:5445.75, holdingTime:265, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'12', tradeId:'T012', orderId:'O012', symbol:'NIFTY26JUL23500PE', exchange:'NFO', segment:'FO', productType:'OPTIONS', tradeType:'BUY', quantity:75, averagePrice:95, executedPrice:72, brokerCharges:7.5, taxes:10, orderTime:'2026-07-11T10:00:00', executionTime:'2026-07-11T11:30:00', pnl:-1725, netPnl:-1742.5, holdingTime:90, strikePrice:23500, expiryDate:'2026-07-31', optionType:'PE', brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'13', tradeId:'T013', orderId:'O013', symbol:'MARUTI', exchange:'NSE', segment:'EQUITY', productType:'DELIVERY', tradeType:'BUY', quantity:10, averagePrice:12500, executedPrice:12780, brokerCharges:12.5, taxes:18, orderTime:'2026-07-10T09:30:00', executionTime:'2026-07-10T14:00:00', pnl:2800, netPnl:2769.5, holdingTime:270, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'14', tradeId:'T014', orderId:'O014', symbol:'LTIM', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:25, averagePrice:5200, executedPrice:5140, brokerCharges:13, taxes:18, orderTime:'2026-07-10T11:00:00', executionTime:'2026-07-10T14:30:00', pnl:-1500, netPnl:-1531, holdingTime:210, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
    { id:'15', tradeId:'T015', orderId:'O015', symbol:'ONGC', exchange:'NSE', segment:'EQUITY', productType:'INTRADAY', tradeType:'BUY', quantity:400, averagePrice:270, executedPrice:281, brokerCharges:10.8, taxes:15, orderTime:'2026-07-09T09:15:00', executionTime:'2026-07-09T13:00:00', pnl:4400, netPnl:4374.2, holdingTime:225, brokerName:'DHAN', brokerAccountId:'1102989376', status:'CLOSED' },
  ];

  readonly analytics: AnalyticsSummary = {
    totalTrades: 187,
    winningTrades: 109,
    losingTrades: 73,
    breakEvenTrades: 5,
    winRate: 58.3,
    lossRate: 39.0,
    profitFactor: 1.72,
    expectancy: 242,
    riskRewardRatio: 1.45,
    totalPnl: 45230,
    grossProfit: 98400,
    grossLoss: 53170,
    netProfit: 45230,
    totalBrokerCharges: 2340,
    totalTaxes: 3200,
    todayPnl: 6929.5,
    weeklyPnl: 14180,
    monthlyPnl: 28650,
    yearlyPnl: 45230,
    averageWin: 9028,
    averageLoss: -7284,
    averageTrade: 242,
    largestWin: 18500,
    largestLoss: -9800,
    maxDrawdown: -18400,
    currentDrawdown: -3200,
    maxConsecutiveWins: 7,
    maxConsecutiveLosses: 4,
    averageHoldingTime: 185,
    averageDailyTrades: 6.2,
    tradeFrequency: 8.5,
    bestTradingDay: '2026-06-12',
    worstTradingDay: '2026-05-28',
    bestMonth: 'June 2026',
    worstMonth: 'May 2026',
  };

  readonly dailyPnl: DailyPnl[] = this.generateDailyPnl();
  readonly monthlyPnl: MonthlyPnl[] = [
    { month: 'Jan', pnl: 3200, trades: 22, winRate: 54.5 },
    { month: 'Feb', pnl: -1800, trades: 18, winRate: 44.4 },
    { month: 'Mar', pnl: 8700, trades: 28, winRate: 64.3 },
    { month: 'Apr', pnl: 5400, trades: 25, winRate: 60.0 },
    { month: 'May', pnl: -3200, trades: 31, winRate: 41.9 },
    { month: 'Jun', pnl: 14280, trades: 35, winRate: 68.6 },
    { month: 'Jul', pnl: 18650, trades: 28, winRate: 64.3 },
  ];

  readonly weekdayPerformance: WeekdayPerformance[] = [
    { day: 'Mon', pnl: 12400, trades: 38, winRate: 60.5 },
    { day: 'Tue', pnl: 8900, trades: 42, winRate: 57.1 },
    { day: 'Wed', pnl: 15200, trades: 35, winRate: 65.7 },
    { day: 'Thu', pnl: 5700, trades: 40, winRate: 55.0 },
    { day: 'Fri', pnl: 3030, trades: 32, winRate: 53.1 },
  ];

  readonly instrumentPerformance: InstrumentPerformance[] = [
    { symbol: 'RELIANCE', pnl: 18400, trades: 22, winRate: 72.7 },
    { symbol: 'NIFTY OPTIONS', pnl: 14200, trades: 30, winRate: 60.0 },
    { symbol: 'BANKNIFTY OPTIONS', pnl: -4800, trades: 18, winRate: 38.9 },
    { symbol: 'TCS', pnl: 8700, trades: 15, winRate: 66.7 },
    { symbol: 'HDFCBANK', pnl: 6300, trades: 20, winRate: 65.0 },
    { symbol: 'SBIN', pnl: 5100, trades: 18, winRate: 61.1 },
    { symbol: 'ICICIBANK', pnl: 4200, trades: 16, winRate: 62.5 },
    { symbol: 'INFY', pnl: -1870, trades: 14, winRate: 42.9 },
  ];

  readonly mistakes: Mistake[] = [
    { id:'1', type:'OVERTRADING', severity:'HIGH', title:'Overtrading Detected', reason:'Executed 12 trades on 2026-07-11, exceeding your configured limit of 8 trades/day.', suggestion:'Stick to your daily trade limit. Quality over quantity leads to better results.', pnlImpact:-3200, historicalCount:8, detectedAt:'2026-07-11', tradeIds:['11','12'] },
    { id:'2', type:'REVENGE_TRADING', severity:'HIGH', title:'Revenge Trading Pattern', reason:'3 trades placed within 20 minutes of a ₹2,250 loss on BANKNIFTY PE.', suggestion:'Take a 30-minute break after significant losses to reset your mindset.', pnlImpact:-2800, historicalCount:5, detectedAt:'2026-07-14', tradeIds:['9'] },
    { id:'3', type:'HOLDING_LOSER', severity:'MEDIUM', title:'Holding Losing Position Too Long', reason:'TCS trade was held 310 minutes with increasing unrealized loss before exit.', suggestion:'Set strict stop-loss levels and honor them without hesitation.', pnlImpact:-1437, historicalCount:12, detectedAt:'2026-07-18', tradeIds:['2'] },
    { id:'4', type:'POOR_RR', severity:'MEDIUM', title:'Poor Risk-Reward Ratio', reason:'WIPRO trade had a risk of ₹2,400 for a potential reward of only ₹600 (RR: 0.25).', suggestion:'Only enter trades with minimum 1:1.5 risk-reward ratio.', pnlImpact:-2450, historicalCount:18, detectedAt:'2026-07-16', tradeIds:['6'] },
    { id:'5', type:'EARLY_EXIT', severity:'LOW', title:'Exiting Winners Too Early', reason:'RELIANCE trade closed at ₹2,920 while momentum suggested ₹3,050+ target.', suggestion:'Let your winners run. Use trailing stop-loss instead of fixed targets.', pnlImpact:-1300, historicalCount:9, detectedAt:'2026-07-18', tradeIds:['1'] },
  ];

  readonly goals: Goal[] = [
    { id:'1', type:'MONTHLY_PROFIT', title:'July Profit Goal', targetValue:25000, currentValue:18650, startDate:'2026-07-01', endDate:'2026-07-31', status:'ACTIVE', progressPercent:74.6 },
    { id:'2', type:'MAX_DAILY_LOSS', title:'Daily Loss Limit', targetValue:5000, currentValue:2450, startDate:'2026-07-01', endDate:'2026-07-31', status:'ACTIVE', progressPercent:49 },
    { id:'3', type:'WIN_RATE', title:'Win Rate Target', targetValue:60, currentValue:58.3, startDate:'2026-07-01', endDate:'2026-07-31', status:'ACTIVE', progressPercent:97.2 } as any,
    { id:'4', type:'MAX_TRADES', title:'Daily Trade Limit', targetValue:8, currentValue:6.2, startDate:'2026-07-01', endDate:'2026-07-31', status:'ACTIVE', progressPercent:77.5 },
    { id:'5', type:'MONTHLY_PROFIT', title:'June Profit Goal', targetValue:15000, currentValue:14280, startDate:'2026-06-01', endDate:'2026-06-30', status:'ACHIEVED', progressPercent:100 },
  ];

  readonly brokerAccounts: BrokerAccount[] = [
    { id:'1', brokerName:'DHAN', brokerDisplayName:'Dhan', clientId:'1102989376', accountName:'Primary Trading Account', status:'CONNECTED', lastSyncedAt:'2026-07-18T14:30:00', totalTradesSynced:187, isDefault:true },
  ];

  readonly journals: Journal[] = [
    { id:'1', tradeId:'1', symbol:'RELIANCE', date:'2026-07-18', notes:'Strong breakout on heavy volume. Entry on retest of breakout level.', emotion:'CONFIDENT', confidence:'HIGH', setup:'Breakout Retest', strategyName:'Momentum Breakout', lessonsLearned:'Should have held longer — trend continued for 2 more days.', tags:['breakout','momentum','nse'], pnl:6929.5 },
    { id:'2', tradeId:'2', symbol:'TCS', date:'2026-07-18', notes:'Earnings expectations trade went wrong. Market digested good results negatively.', emotion:'ANXIOUS', confidence:'MEDIUM', setup:'Earnings Play', strategyName:'Event-Based', lessonsLearned:'Avoid trading around earnings unless there is clear technical setup.', tags:['earnings','avoid'], pnl:-1437.4 },
    { id:'3', tradeId:'5', symbol:'NIFTY CE', date:'2026-07-16', notes:'Index at key support. Bought calls for bounce play.', emotion:'NEUTRAL', confidence:'HIGH', setup:'Support Bounce', strategyName:'Options Scalping', lessonsLearned:'Good trade, but premium decay was working against. Need to manage theta better.', tags:['options','index','support'], pnl:2965.5 },
  ];

  readonly notifications: Notification[] = [
    { id:'1', type:'BROKER_SYNC', title:'Sync Completed', message:'Successfully synced 15 new trades from DHAN account.', priority:'LOW', read:false, createdAt:'2026-07-18T14:30:00' },
    { id:'2', type:'MISTAKE_DETECTED', title:'Overtrading Alert', message:'You\'ve placed 8 trades today. Your limit is 8 trades/day.', priority:'HIGH', read:false, createdAt:'2026-07-18T13:45:00', actionUrl:'/mistakes' },
    { id:'3', type:'MONTHLY_GOAL', title:'Goal Progress', message:'You\'re 74.6% towards your July profit goal of ₹25,000!', priority:'MEDIUM', read:false, createdAt:'2026-07-18T09:00:00', actionUrl:'/goals' },
    { id:'4', type:'WINNING_STREAK', title:'Winning Streak!', message:'You have 5 consecutive winning trades. Keep it up!', priority:'LOW', read:true, createdAt:'2026-07-17T15:30:00' },
    { id:'5', type:'LARGE_DRAWDOWN', title:'Drawdown Warning', message:'Current drawdown is ₹3,200. Monitor positions closely.', priority:'MEDIUM', read:true, createdAt:'2026-07-14T10:00:00' },
  ];

  private generateDailyPnl(): DailyPnl[] {
    const data: DailyPnl[] = [];
    const pnls = [1200,-800,3500,2100,-1400,4200,1800,-600,3100,2800,1500,-900,5500,-1200,3200,2600,4800,-300,1900,3700,2400,1100,-2100,6200,1800,3500,-800,4100,2700,6929];
    let cumulative = 0;
    const now = new Date('2026-07-18');
    for (let i = pnls.length - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - (pnls.length - 1 - i));
      // skip weekends
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      cumulative += pnls[i];
      data.push({
        date: d.toISOString().split('T')[0],
        pnl: pnls[i],
        trades: Math.floor(Math.random() * 8) + 2,
        cumulativePnl: cumulative,
      });
    }
    return data.sort((a, b) => a.date.localeCompare(b.date));
  }
}
