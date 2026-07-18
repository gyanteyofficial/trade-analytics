export type TradeType = 'BUY' | 'SELL';
export type Segment = 'EQUITY' | 'FO' | 'CURRENCY' | 'COMMODITY';
export type ProductType = 'INTRADAY' | 'DELIVERY' | 'OPTIONS' | 'FUTURES';
export type Exchange = 'NSE' | 'BSE' | 'MCX' | 'NFO';
export type OptionType = 'CE' | 'PE' | null;

export interface Trade {
  id: string;
  tradeId: string;
  orderId: string;
  symbol: string;
  exchange: Exchange;
  segment: Segment;
  productType: ProductType;
  tradeType: TradeType;
  quantity: number;
  averagePrice: number;
  executedPrice: number;
  brokerCharges: number;
  taxes: number;
  orderTime: string;
  executionTime: string;
  pnl: number;
  netPnl: number;
  holdingTime: number; // minutes
  strikePrice?: number;
  expiryDate?: string;
  optionType?: OptionType;
  brokerName: string;
  brokerAccountId: string;
  status: 'OPEN' | 'CLOSED';
}

export interface TradeFilters {
  search?: string;
  segment?: Segment | '';
  productType?: ProductType | '';
  exchange?: Exchange | '';
  dateFrom?: string;
  dateTo?: string;
  pnlMin?: number;
  pnlMax?: number;
  brokerName?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}

export interface PagedTrades {
  content: Trade[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}
