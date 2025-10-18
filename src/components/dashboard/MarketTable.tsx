'use client';

import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Loader2Icon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useMarketStore } from '@/stores/useMarketStore';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { Table, TableBody, TableRow, TableCell } from '@/components/ui/table';
import { MarketRow } from '@/lib/binance';
import { TableRow as MarketTableRow } from './TableRow';
import { useI18n } from '@/components/I18nProvider';
import { TableHeader } from './TableHeader';
import { SearchBar } from './SearchBar';
import { ViewModeFilter } from './ViewModeFilter';
import Pagination from './Pagination';

type EnhancedMarketTableProps = Readonly<{
  onCoinSelect?: (symbol: string) => void;
}>;

type RenderTableBodyContentParams = Readonly<{
  isLoading: boolean;
  paginatedRows: MarketRow[];
  page: number;
  pageSize: number;
  currency: string;
  rate: number;
  handleFavoriteToggle: (symbol: string) => void;
  handleCoinClick: (symbol: string) => void;
  isFavorite: (symbol: string) => boolean;
  showSparklines: boolean;
}>;

function renderTableBodyContent({
  isLoading,
  paginatedRows,
  page,
  pageSize,
  currency,
  rate,
  handleFavoriteToggle,
  handleCoinClick,
  isFavorite,
  showSparklines,
}: RenderTableBodyContentParams) {
  if (isLoading) {
    return (
      <TableRow>
        <TableCell colSpan={7} className='px-6 py-12 text-center'>
          <div className='flex items-center justify-center gap-3'>
            <Loader2Icon className='h-6 w-6 animate-spin text-blue-500' />
            <span className='text-gray-600'>Loading market data...</span>
          </div>
        </TableCell>
      </TableRow>
    );
  } else if (paginatedRows.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={7} className='px-6 py-12 text-center'>
          <div className='text-gray-500'>
            No coins found matching your search.
          </div>
        </TableCell>
      </TableRow>
    );
  } else {
    return paginatedRows.map((coin: MarketRow, index: number) => (
      <MarketTableRow
        key={coin.symbol}
        coin={coin}
        index={(page - 1) * pageSize + index}
        currency={currency}
        rate={rate}
        onFavoriteToggle={handleFavoriteToggle}
        onRowClick={handleCoinClick}
        isFavorite={isFavorite(coin.symbol)}
        showSparklines={showSparklines}
      />
    ));
  }
}

export function MarketTable({ onCoinSelect }: EnhancedMarketTableProps) {
  const { t } = useI18n();
  const isLoading = useMarketStore((s) => s.isLoading);
  const wsConnected = useMarketStore((s) => s.wsConnected);
  const query = useMarketStore((s) => s.query);
  const page = useMarketStore((s) => s.page);
  const pageSize = useMarketStore((s) => s.pageSize);
  const sortKey = useMarketStore((s) => s.sortKey);
  const sortDir = useMarketStore((s) => s.sortDir);

  const setQuery = useMarketStore((s) => s.setQuery);
  const setPage = useMarketStore((s) => s.setPage);
  const toggleSort = useMarketStore((s) => s.toggleSort);

  const currency = useSettingsStore((s) => s.currency);
  const rates = useSettingsStore((s) => s.rates);
  const showSparklines = useSettingsStore((s) => s.showSparklines);
  const favorites = useSettingsStore((s) => s.favorites);
  const addFavorite = useSettingsStore((s) => s.addFavorite);
  const removeFavorite = useSettingsStore((s) => s.removeFavorite);
  const isFavorite = useSettingsStore((s) => s.isFavorite);

  const [viewMode, setViewMode] = useState<
    'all' | 'favorites' | 'gainers' | 'losers'
  >('all');

  // Get rows reactively from the store state
  const rows = useMarketStore((s) => s.rows);

  const filteredRows = useMemo(() => {
    const searchFiltered = query.trim()
      ? rows.filter(
          (r) =>
            r.symbol.endsWith('USDT') &&
            r.symbol.toLowerCase().includes(query.toLowerCase())
        )
      : rows.filter((r) => r.symbol.endsWith('USDT'));

    const sorted = [...searchFiltered].sort((a, b) => {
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

    if (viewMode === 'gainers') return sorted.filter((r) => r.changePct > 0);
    if (viewMode === 'losers') return sorted.filter((r) => r.changePct < 0);
    if (viewMode === 'favorites') {
      return sorted.filter((r) => favorites.includes(r.symbol));
    }
    return sorted;
  }, [rows, viewMode, favorites, query, sortKey, sortDir]);

  const paginatedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const totalFilteredRows = filteredRows.length;

  const rate = rates[currency];

  const handleFavoriteToggle = useCallback(
    (symbol: string) => {
      if (isFavorite(symbol)) {
        removeFavorite(symbol);
      } else {
        addFavorite(symbol);
      }
    },
    [addFavorite, removeFavorite, isFavorite]
  );

  const handleSort = useCallback(
    (key: string) => {
      toggleSort(
        key as 'symbol' | 'price' | 'changePct' | 'volume' | 'quoteVolume'
      );
    },
    [toggleSort]
  );

  const handleCoinClick = useCallback(
    (symbol: string) => {
      onCoinSelect?.(symbol);
    },
    [onCoinSelect]
  );

  return (
    <Card>
      <div className='p-6 border-b border-gray-200'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-4'>
            <div>
              <h3 className='text-xl font-semibold text-gray-900'>
                {t('marketData')}
              </h3>
              <p className='text-sm text-gray-600'>
                Live cryptocurrency prices and market data
              </p>
            </div>

            <Badge
              variant={wsConnected ? 'default' : 'danger'}
              className='gap-2'
            >
              {wsConnected && (
                <div className='h-2 w-2 bg-green-500 rounded-full animate-pulse' />
              )}
              {wsConnected ? 'Live' : 'Offline'}
            </Badge>
          </div>

          <div className='flex items-center gap-3'>
            <SearchBar query={query} onQueryChange={setQuery} />
            <ViewModeFilter
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </div>
        </div>
      </div>
      <div className='overflow-x-auto'>
        <Table>
          <TableHeader
            currency={currency}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={handleSort}
          />
          <TableBody>
            <AnimatePresence mode='wait'>
              {renderTableBodyContent({
                isLoading,
                paginatedRows,
                page,
                pageSize,
                currency,
                rate,
                handleFavoriteToggle,
                handleCoinClick,
                isFavorite,
                showSparklines,
              })}
            </AnimatePresence>
          </TableBody>
        </Table>
      </div>
      <Pagination
        page={page}
        pageSize={pageSize}
        totalItems={totalFilteredRows}
        onPageChange={setPage}
        onPageSizeChange={(newPageSize) => {
          const currentItem = (page - 1) * pageSize + 1;
          const newPage = Math.ceil(currentItem / newPageSize);
          setPage(newPage);
        }}
      />
    </Card>
  );
}
