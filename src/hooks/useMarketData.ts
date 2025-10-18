'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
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

export function useMarketData() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['binance-24h'],
    queryFn: fetchAll24hTickers,
    staleTime: 30_000,
  });

  const [rows, setRows] = useState<MarketRow[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>('quoteVolume');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 20;

  useEffect(() => {
    if (!data) return;
    const mapped = data.map(normalizeTicker);
    setRows(mapped);
  }, [data]);

  const wsRef = useRef<WebSocket | null>(null);
  useEffect(() => {
    const url = 'wss://stream.binance.com:9443/ws/!ticker@arr';
    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data as string) as WsTicker[];
        setRows((prev) => {
          const map = new Map(prev.map((r) => [r.symbol, r]));
          for (const t of payload) {
            const n = normalizeTicker(t);
            if (!n.symbol.endsWith('USDT')) continue;
            map.set(n.symbol, n);
          }
          return Array.from(map.values());
        });
      } catch {}
    };
    return () => {
      ws.close();
    };
  }, []);

  const base = useMemo(() => {
    return rows
      .filter((r) => r.symbol.endsWith('USDT'))
      .filter((r) => r.symbol.toLowerCase().includes(query.toLowerCase()));
  }, [rows, query]);

  const sorted = useMemo(() => {
    const copy = [...base];
    copy.sort((a, b) => {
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
    return copy.slice(0, 400);
  }, [base, sortKey, sortDir]);

  const total = sorted.length;
  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page]);

  const topGainers = useMemo(
    () => [...base].sort((a, b) => b.changePct - a.changePct).slice(0, 5),
    [base]
  );
  const topLosers = useMemo(
    () => [...base].sort((a, b) => a.changePct - b.changePct).slice(0, 5),
    [base]
  );
  const totals = useMemo(() => {
    const totalQuote = base.reduce((acc, r) => acc + r.quoteVolume, 0);
    const btc = base.find((r) => r.symbol === 'BTCUSDT');
    const dominance =
      totalQuote > 0 && btc ? (btc.quoteVolume / totalQuote) * 100 : 0;
    return { totalQuoteVolume: totalQuote, btcDominance: dominance };
  }, [base]);

  const toggleSort = (key: SortKey) => {
    setSortKey((k) => (k === key ? k : key));
    setSortDir((d) =>
      sortKey === key ? (d === 'asc' ? 'desc' : 'asc') : 'desc'
    );
  };

  return {
    rows: paginated,
    isLoading,
    error,
    sortKey,
    sortDir,
    toggleSort,
    query,
    setQuery,
    page,
    setPage,
    pageSize,
    total,
    topGainers,
    topLosers,
    totals,
  };
}
