
export type Ticker = 'BTC' | 'ETH' | 'ADA' | 'SOL' | 'LTC' | 'DOGE' | 'XRP' | 'BNB';

export interface MarketAsset {
  symbol: Ticker;
  price: number;
  change24h: number;
  history: { time: string; value: number }[];
}

export interface TradeDecision {
  id: string;
  timestamp: string;
  action: 'BUY' | 'SELL' | 'HOLD';
  pair: string;
  leverage: number;
  confidence: number;
  rationale: string;
  ai_log: string;
}

export interface NeuralInjectionData {
  orderbook: string;
  sentiment: string;
}
