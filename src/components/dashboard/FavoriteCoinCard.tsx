'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { XIcon, TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CoinIcon } from '@/components/CoinIcon';
import { SparklineChart } from '@/components/charts/SparklineChart';
import { cn } from '@/components/ui/cn';

export interface FavoriteCoin {
  symbol: string;
  price: number;
  changePct: number;
  volume: number;
  quoteVolume: number;
}

interface FavoriteCoinCardProps {
  coin: FavoriteCoin;
  index: number;
  currency: string;
  rate: number;
  showSparklines: boolean;
  onCoinClick: (symbol: string) => void;
  onRemoveFavorite: (symbol: string) => void;
  t: (key: string) => string;
}

export const FavoriteCoinCard = memo<FavoriteCoinCardProps>(
  ({
    coin,
    index,
    currency,
    rate,
    showSparklines,
    onCoinClick,
    onRemoveFavorite,
    t,
  }) => {
    const positive = coin.changePct >= 0;
    const priceColor = positive
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400';

    // OPTIMIZED: Stable sparkline curve
    const sparklineData = useMemo(() => {
      return Array.from(
        { length: 24 },
        (_, i) => coin.price * (1 + Math.sin(i * 0.3) * 0.05)
      );
    }, [coin.price]);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
      >
        <Card
          className='relative overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300 hover:scale-[1.02]'
          onClick={() => onCoinClick(coin.symbol)}
        >
          <div className='absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity' />

          <div className='relative p-4'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <CoinIcon symbol={coin.symbol} className='h-8 w-8' />
                <div>
                  <h4 className='font-semibold text-gray-900 dark:text-white'>
                    {coin.symbol.replace('USDT', '')}
                  </h4>
                  <p className='text-xs text-gray-500'>
                    {coin.symbol.replace('USDT', '/USDT')}
                  </p>
                </div>
              </div>

              <Button
                size='sm'
                variant='ghost'
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(coin.symbol);
                }}
                className='h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity'
              >
                <XIcon className='h-4 w-4 text-red-500' />
              </Button>
            </div>

            <div className='mb-2'>
              <div className='text-lg font-bold text-gray-900 dark:text-white'>
                {currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '₮'}
                {(coin.price * rate).toLocaleString(undefined, {
                  maximumFractionDigits: 6,
                })}
              </div>
            </div>

            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-1'>
                {positive ? (
                  <TrendingUpIcon className='h-4 w-4 text-green-500' />
                ) : (
                  <TrendingDownIcon className='h-4 w-4 text-red-500' />
                )}
                <span className={cn('font-medium text-sm', priceColor)}>
                  {positive ? '+' : ''}
                  {coin.changePct.toFixed(2)}%
                </span>
              </div>
              <Badge
                variant={positive ? 'default' : 'danger'}
                className='text-xs'
              >
                24h
              </Badge>
            </div>

            {showSparklines && (
              <div className='flex items-center justify-center h-12 bg-gray-50 dark:bg-gray-800 rounded-lg'>
                <SparklineChart
                  data={sparklineData}
                  width={120}
                  height={40}
                  positive={positive}
                />
              </div>
            )}

            <div className='mt-3 text-xs text-gray-600 dark:text-gray-400'>
              {t('volumeShort')}: {coin.volume.toLocaleString()}
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }
);

FavoriteCoinCard.displayName = 'FavoriteCoinCard';
