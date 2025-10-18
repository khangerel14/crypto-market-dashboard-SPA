import axios from 'axios';

export type Rest24hTicker = {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  volume: string;
  quoteVolume: string;
  highPrice: string;
  lowPrice: string;
};

export type WsTicker = {
  s: string;
  c: string;
  P: string;
  v: string;
  q: string;
  h: string;
  l: string;
};

export async function fetchAll24hTickers(): Promise<Rest24hTicker[]> {
  const url = 'https://api.binance.com/api/v3/ticker/24hr';
  const { data } = await axios.get(url, { timeout: 15000 });
  const arr: unknown = data;
  if (!Array.isArray(arr)) return [];
  return (arr as Record<string, string>[]).map((d) => ({
    symbol: d.symbol,
    lastPrice: d.lastPrice,
    priceChangePercent: d.priceChangePercent,
    volume: d.volume,
    quoteVolume: d.quoteVolume,
    highPrice: d.highPrice,
    lowPrice: d.lowPrice,
  }));
}

export type MarketRow = {
  symbol: string;
  price: number;
  changePct: number;
  volume: number;
  quoteVolume: number;
  high: number;
  low: number;
};

export function normalizeTicker(t: Rest24hTicker | WsTicker): MarketRow {
  if ((t as Partial<Rest24hTicker>).symbol) {
    const r = t as Rest24hTicker;
    return {
      symbol: r.symbol,
      price: Number(r.lastPrice),
      changePct: Number(r.priceChangePercent),
      volume: Number(r.volume),
      quoteVolume: Number(r.quoteVolume),
      high: Number(r.highPrice),
      low: Number(r.lowPrice),
    };
  }
  const w = t as WsTicker;
  return {
    symbol: w.s,
    price: Number(w.c),
    changePct: Number(w.P),
    volume: Number(w.v),
    quoteVolume: Number(w.q),
    high: Number(w.h),
    low: Number(w.l),
  };
}

export type KlineData = [
  number,
  string,
  string,
  string,
  string,
  string,
  number,
  string,
  number,
  string,
  string,
  string
];

export async function fetchKlineData(
  symbol: string,
  interval: string,
  limit: number = 500
): Promise<KlineData[]> {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
  const { data } = await axios.get(url, { timeout: 15000 });
  return data as KlineData[];
}
