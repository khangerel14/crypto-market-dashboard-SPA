import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import {
  fetchAll24hTickers,
  normalizeTicker,
  type MarketRow,
  type WsTicker,
} from '@/lib/binance';

export type SortKey =
  | 'symbol'
  | 'price'
  | 'changePct'
  | 'volume'
  | 'quoteVolume';

interface MarketState {
  // Data
  rows: MarketRow[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;

  // Sorting & Filtering
  sortKey: SortKey;
  sortDir: 'asc' | 'desc';
  query: string;

  // Pagination
  page: number;
  pageSize: number;

  // WebSocket
  wsConnected: boolean;

  // Actions
  setRows: (rows: MarketRow[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  toggleSort: (key: SortKey) => void;
  setQuery: (query: string) => void;
  setPage: (page: number) => void;
  updateTicker: (ticker: WsTicker) => void;
  setWsConnected: (connected: boolean) => void;

  // Computed getters
  getFilteredRows: () => MarketRow[];
  getSortedRows: () => MarketRow[];
  getPaginatedRows: () => MarketRow[];
  getTopGainers: (limit?: number) => MarketRow[];
  getTopLosers: (limit?: number) => MarketRow[];
  getTotals: () => { totalQuoteVolume: number; btcDominance: number };
  getInterpolatedSparkline: (
    symbol: string,
    currentPrice: number
  ) => number[] | null;
}

export const useMarketStore = create<MarketState>()(
  subscribeWithSelector((set, get) => ({
    rows: [],
    isLoading: true,
    error: null,
    lastUpdated: null,
    sortKey: 'quoteVolume',
    sortDir: 'desc',
    query: '',
    page: 1,
    pageSize: 20,
    wsConnected: false,

    // Actions
    setRows: (rows) => set({ rows, lastUpdated: new Date() }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),
    setWsConnected: (wsConnected) => set({ wsConnected }),

    toggleSort: (key) => {
      const { sortKey, sortDir } = get();
      set({
        sortKey: key,
        sortDir:
          sortKey === key ? (sortDir === 'asc' ? 'desc' : 'asc') : 'desc',
        page: 1,
      });
    },

    setQuery: (query) => set({ query, page: 1 }),
    setPage: (page) => set({ page }),

    updateTicker: (ticker) => {
      const normalized = normalizeTicker(ticker);
      if (!normalized.symbol.endsWith('USDT')) return;

      set((state) => ({
        rows: state.rows.map((row) =>
          row.symbol === normalized.symbol ? normalized : row
        ),
        lastUpdated: new Date(),
      }));
    },

    // Computed getters
    getFilteredRows: () => {
      const { rows, query } = get();
      return rows
        .filter((r) => r.symbol.endsWith('USDT'))
        .filter((r) => r.symbol.toLowerCase().includes(query.toLowerCase()));
    },

    getSortedRows: () => {
      const { sortKey, sortDir } = get();
      const filtered = get().getFilteredRows();

      return [...filtered].sort((a, b) => {
        if (sortKey === 'symbol') {
          const res = a.symbol.localeCompare(b.symbol);
          return sortDir === 'asc' ? res : -res;
        }
        const va = a[sortKey] as number;
        const vb = b[sortKey] as number;
        if (va === vb) return 0;
        const res = va < vb ? -1 : 1;
        return sortDir === 'asc' ? res : -res;
      });
    },

    getPaginatedRows: () => {
      const { page, pageSize } = get();
      const sorted = get().getSortedRows();
      const start = (page - 1) * pageSize;
      return sorted.slice(start, start + pageSize);
    },

    getTopGainers: (limit = 5) => {
      return [...get().getFilteredRows()]
        .sort((a, b) => b.changePct - a.changePct)
        .slice(0, limit);
    },

    getTopLosers: (limit = 5) => {
      return [...get().getFilteredRows()]
        .sort((a, b) => a.changePct - b.changePct)
        .slice(0, limit);
    },

    getTotals: () => {
      const filtered = get().getFilteredRows();
      const totalQuote = filtered.reduce((acc, r) => acc + r.quoteVolume, 0);
      const btc = filtered.find((r) => r.symbol === 'BTCUSDT');
      const dominance =
        totalQuote > 0 && btc ? (btc.quoteVolume / totalQuote) * 100 : 0;
      return { totalQuoteVolume: totalQuote, btcDominance: dominance };
    },

    getInterpolatedSparkline: (symbol: string, currentPrice: number) => {
      // Generate a simple mock sparkline data for now
      // In a real implementation, this would fetch historical data and interpolate
      const points = 20;
      const variation = currentPrice * 0.02; // 2% variation
      const data: number[] = [];

      for (let i = 0; i < points; i++) {
        const randomVariation = (Math.random() - 0.5) * variation;
        data.push(currentPrice + randomVariation);
      }

      return data;
    },
  }))
);

// WebSocket connection manager
let ws: WebSocket | null = null;

export const connectWebSocket = () => {
  if (ws?.readyState === WebSocket.OPEN) return;

  ws = new WebSocket('wss://stream.binance.com:9443/ws/!ticker@arr');

  ws.onopen = () => {
    useMarketStore.getState().setWsConnected(true);
  };

  ws.onclose = () => {
    useMarketStore.getState().setWsConnected(false);
  };

  ws.onmessage = (event) => {
    try {
      const payload = JSON.parse(event.data) as WsTicker[];
      payload.forEach((ticker) => {
        useMarketStore.getState().updateTicker(ticker);
      });
    } catch (error) {
      console.error('WebSocket message error:', error);
    }
  };

  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
    useMarketStore.getState().setWsConnected(false);
  };
};

export const disconnectWebSocket = () => {
  if (ws) {
    ws.close();
    ws = null;
    useMarketStore.getState().setWsConnected(false);
  }
};

// Initial data fetcher
export const initializeMarketData = async () => {
  try {
    useMarketStore.getState().setLoading(true);
    useMarketStore.getState().setError(null);

    const data = await fetchAll24hTickers();
    const normalized = data.map(normalizeTicker);

    useMarketStore.getState().setRows(normalized);
    useMarketStore.getState().setLoading(false);

    // Connect WebSocket after initial data load
    connectWebSocket();
  } catch (error) {
    useMarketStore
      .getState()
      .setError(
        error instanceof Error ? error.message : 'Failed to fetch market data'
      );
    useMarketStore.getState().setLoading(false);
  }
};
