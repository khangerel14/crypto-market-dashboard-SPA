'use client';

import React, { memo, useMemo } from 'react';
import { ArrowUpIcon, ArrowDownIcon, StarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SparklineChart } from '@/components/charts/SparklineChart';
import { CoinIcon } from '@/components/CoinIcon';
import { useMarketStore } from '@/stores/useMarketStore';
import { cn } from '@/components/ui/cn';
import { TableRow as UITableRow, TableCell } from '@/components/ui/table';
import { AnimatedNumber, AnimatedPercentage } from '@/components/ui/animated-number';

type TableRowProps = Readonly<{
  coin: {
    symbol: string;
    price: number;
    changePct: number;
    volume: number;
    quoteVolume: number;
  };
  index: number;
  currency: string;
  rate: number;
  onFavoriteToggle: (symbol: string) => void;
  onRowClick: (symbol: string) => void;
  isFavorite: boolean;
  showSparklines: boolean;
}>;

const TableRowComponent = ({
  coin,
  index,
  currency,
  rate,
  onFavoriteToggle,
  onRowClick,
  isFavorite,
  showSparklines,
}: TableRowProps) => {
  const positive = coin.changePct >= 0;

  // Use interpolated sparkline history for smooth updates
  const getInterpolatedSparkline = useMarketStore((s) => s.getInterpolatedSparkline);
  const sparklineData = useMemo(() => {
    const data = getInterpolatedSparkline(coin.symbol, coin.price);
    // Only return new data if it's actually different to prevent unnecessary re-renders
    return data && data.length > 0 ? data : null;
  }, [getInterpolatedSparkline, coin.symbol, coin.price]);

  const currencySymbol = useMemo(() => {
    if (currency === 'USD') return '$';
    if (currency === 'EUR') return '€';
    return '₮';
  }, [currency]);

  const convertedPrice = useMemo(() => coin.price * rate, [coin.price, rate]);
  const convertedVolume = useMemo(() => Math.round(coin.quoteVolume * rate), [coin.quoteVolume, rate]);

  return (
    <UITableRow
      className='group hover:bg-gray-50/50 cursor-pointer transition-all duration-300 hover:shadow-sm'
      onClick={() => onRowClick(coin.symbol)}
    >
      {/* Rank & Favorite */}
      <TableCell>
        <div className='flex items-center gap-3'>
          <span className='text-sm text-gray-500 font-mono w-6'>
            {index + 1}
          </span>
          <Button
            size='sm'
            variant='ghost'
            onClick={(e) => {
              e.stopPropagation();
              onFavoriteToggle(coin.symbol);
            }}
            className='h-6 w-6 p-0 hover:bg-transparent'
          >
            <StarIcon
              className={cn(
                'h-4 w-4 transition-colors',
                isFavorite
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-400 hover:text-yellow-400'
              )}
            />
          </Button>
        </div>
      </TableCell>
      <TableCell>
        <div className='flex items-center gap-3'>
          <CoinIcon symbol={coin.symbol} className='h-8 w-8' />
          <div>
            <div className='font-semibold text-gray-900'>
              {coin.symbol.replace('USDT', '')}
            </div>
            <div className='text-sm text-gray-500'>
              {coin.symbol.replace('USDT', '/USDT')}
            </div>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className='flex items-center gap-2 font-mono font-normal text-gray-900'>
          <AnimatedNumber 
            value={convertedPrice}
            decimals={6}
            className='text-base font-semibold'
          />
          <span>{currencySymbol}</span>
        </div>
      </TableCell>
      <TableCell>
        <div className='flex items-center gap-2'>
          {positive ? (
            <ArrowUpIcon className='h-4 w-4 text-green-500' />
          ) : (
            <ArrowDownIcon className='h-4 w-4 text-red-500' />
          )}
          <AnimatedPercentage 
            value={coin.changePct}
            showSign={true}
          />
        </div>
      </TableCell>
      <TableCell>
        <div className='font-mono text-gray-900'>
          <AnimatedNumber 
            value={coin.volume}
            decimals={0}
          />
        </div>
      </TableCell>
      <TableCell>
        <div className='flex items-center gap-2 font-mono text-gray-900'>
          <AnimatedNumber 
            value={convertedVolume}
            decimals={0}
            className='text-base font-semibold'
          />
          <span>{currencySymbol}</span>
        </div>
      </TableCell>
      <TableCell>
        {showSparklines && sparklineData && Array.isArray(sparklineData) && sparklineData.length > 0 && (
          <div className='flex items-center justify-end'>
            <div className='transform transition-all duration-300 hover:scale-105 opacity-70 group-hover:opacity-100'>
              <SparklineChart
                data={sparklineData}
                width={100}
                height={30}
                positive={positive}
                className='transition-all duration-200'
              />
            </div>
          </div>
        )}
      </TableCell>
    </UITableRow>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const TableRow = memo(TableRowComponent, (prevProps, nextProps) => {
  // Enhanced memoization logic for better performance
  const priceChanged = Math.abs(prevProps.coin.price - nextProps.coin.price) > (prevProps.coin.price * 0.0001);
  const changePctChanged = Math.abs(prevProps.coin.changePct - nextProps.coin.changePct) > 0.01;
  const volumeChanged = Math.abs(prevProps.coin.volume - nextProps.coin.volume) > (prevProps.coin.volume * 0.001);
  const quoteVolumeChanged = Math.abs(prevProps.coin.quoteVolume - nextProps.coin.quoteVolume) > (prevProps.coin.quoteVolume * 0.001);
  
  // Only re-render if there are significant changes
  return !(
    priceChanged ||
    changePctChanged ||
    volumeChanged ||
    quoteVolumeChanged ||
    prevProps.isFavorite !== nextProps.isFavorite ||
    prevProps.currency !== nextProps.currency ||
    prevProps.rate !== nextProps.rate ||
    prevProps.showSparklines !== nextProps.showSparklines
  );
});