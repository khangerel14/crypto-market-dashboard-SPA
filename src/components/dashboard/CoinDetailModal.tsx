'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XIcon,
  StarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  BarChart3Icon,
  DollarSignIcon,
  VolumeIcon,
  ClockIcon,
  InfoIcon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Metric } from '@/components/ui/metric';
import { PriceChart } from '@/components/charts/PriceChart';
import { CoinIcon } from '@/components/CoinIcon';
import { useMarketStore } from '@/stores/useMarketStore';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { cn } from '@/components/ui/cn';
import { useI18n } from '@/components/I18nProvider';

interface CoinDetailModalProps {
  symbol: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Generate mock historical data for demo
const generateMockPriceHistory = (currentPrice: number, days: number = 30) => {
  const data = [];
  let price = currentPrice * 0.8; // Start 20% lower

  for (let i = 0; i < days * 24; i++) {
    // Hourly data
    const timestamp = new Date(
      Date.now() - (days * 24 - i) * 60 * 60 * 1000
    ).toISOString();

    const volatility = 0.02; // 2% volatility per hour
    const trend = 0.0008; // Slight upward trend
    const randomChange = (Math.random() - 0.5) * volatility;

    price = price * (1 + trend + randomChange);

    data.push({
      timestamp,
      price: Math.max(price, currentPrice * 0.1),
      volume: Math.random() * 1000000 + 500000,
      high: price * 1.02,
      low: price * 0.98,
      open: price * 0.99,
      close: price,
    });
  }

  return data;
};

export function CoinDetailModal({
  symbol,
  open,
  onOpenChange,
}: CoinDetailModalProps) {
  const { t } = useI18n();
  const { getFilteredRows } = useMarketStore();
  const { currency, rates, isFavorite, addFavorite, removeFavorite } =
    useSettingsStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'chart' | 'stats'>(
    'overview'
  );

  const coin = useMemo(() => {
    if (!symbol) return null;
    const allRows = getFilteredRows();
    return allRows.find((row) => row.symbol === symbol);
  }, [symbol, getFilteredRows]);

  const historicalData = useMemo(() => {
    if (!coin) return [];
    return generateMockPriceHistory(coin.price);
  }, [coin]);

  const rate = rates[currency];
  const isStarred = symbol ? isFavorite(symbol) : false;

  if (!coin) return null;

  const positive = coin.changePct >= 0;
  const priceColor = positive
    ? 'text-green-600 dark:text-green-400'
    : 'text-red-600 dark:text-red-400';

  const handleFavoriteToggle = () => {
    if (symbol) {
      if (isStarred) {
        removeFavorite(symbol);
      } else {
        addFavorite(symbol);
      }
    }
  };

  const tabs = [
    { id: 'overview', label: t('overview'), icon: InfoIcon },
    { id: 'chart', label: t('chart'), icon: BarChart3Icon },
    { id: 'stats', label: t('statistics'), icon: TrendingUpIcon },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0'
            onClick={() => onOpenChange(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className='fixed left-1/2 top-1/2 z-50 w-full max-w-4xl max-h-[90vh] transform -translate-x-1/2 -translate-y-1/2'
          >
            <Card className='border-0 shadow-2xl overflow-hidden'>
              {/* Header */}
              <CardHeader className='border-b'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-4'>
                    <CoinIcon symbol={coin.symbol} className='h-12 w-12' />
                    <div>
                      <CardTitle className='text-2xl'>
                        {coin.symbol.replace('USDT', '')}
                      </CardTitle>
                      <p className='text-gray-600 dark:text-gray-400'>
                        {coin.symbol.replace('USDT', ' / USDT')}
                      </p>
                    </div>

                    {/* Price and Change */}
                    <div className='ml-auto text-right'>
                      <div className='text-2xl font-bold text-gray-900 dark:text-white'>
                        {currency === 'USD'
                          ? '$'
                          : currency === 'EUR'
                          ? '€'
                          : '₮'}
                        {(coin.price * rate).toLocaleString(undefined, {
                          maximumFractionDigits: 6,
                        })}
                      </div>
                      <div className='flex items-center gap-1 justify-end'>
                        {positive ? (
                          <TrendingUpIcon className='h-4 w-4 text-green-500' />
                        ) : (
                          <TrendingDownIcon className='h-4 w-4 text-red-500' />
                        )}
                        <span className={cn('font-medium', priceColor)}>
                          {positive ? '+' : ''}
                          {coin.changePct.toFixed(2)}%
                        </span>
                        <Badge
                          variant={positive ? 'default' : 'danger'}
                          className='ml-1'
                        >
                          24h
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center gap-2'>
                    <Button
                      size='sm'
                      variant={isStarred ? 'default' : 'secondary'}
                      onClick={handleFavoriteToggle}
                      className='gap-2'
                    >
                      <StarIcon
                        className={cn('h-4 w-4', isStarred && 'fill-current')}
                      />
                      {isStarred ? t('favorited') : t('addToFavorites')}
                    </Button>

                    <Button
                      size='sm'
                      variant='ghost'
                      onClick={() => onOpenChange(false)}
                    >
                      <XIcon className='h-4 w-4' />
                    </Button>
                  </div>
                </div>

                {/* Tabs */}
                <div className='flex items-center gap-1 mt-4 p-1 bg-gray-100 rounded-lg w-fit'>
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <Button
                        key={tab.id}
                        size='sm'
                        variant={activeTab === tab.id ? 'default' : 'ghost'}
                        onClick={() =>
                          setActiveTab(tab.id as 'overview' | 'chart' | 'stats')
                        }
                        className={cn(
                          'gap-2',
                          activeTab === tab.id ? 'bg-violet-500' : ''
                        )}
                      >
                        <Icon className='h-4 w-4' />
                        {tab.label}
                      </Button>
                    );
                  })}
                </div>
              </CardHeader>

              <CardContent className='p-6 max-h-[60vh] overflow-auto'>
                <AnimatePresence mode='wait'>
                  {activeTab === 'overview' && (
                    <motion.div
                      key='overview'
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className='space-y-6'
                    >
                      {/* Key Metrics */}
                      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                        <Metric
                          label={t('volume24hLabel')}
                          value={coin.volume.toLocaleString()}
                          icon={
                            <VolumeIcon className='h-5 w-5 text-blue-500' />
                          }
                          size='sm'
                        />
                        <Metric
                          label={t('marketCap')}
                          value={Math.round(
                            coin.quoteVolume * rate
                          ).toLocaleString()}
                          prefix={
                            currency === 'USD'
                              ? '$'
                              : currency === 'EUR'
                              ? '€'
                              : '₮'
                          }
                          icon={
                            <DollarSignIcon className='h-5 w-5 text-purple-500' />
                          }
                          size='sm'
                        />
                        <Metric
                          label={t('lastUpdatedLabel')}
                          value={t('justNow')}
                          icon={
                            <ClockIcon className='h-5 w-5 text-orange-500' />
                          }
                          size='sm'
                        />
                      </div>

                      {/* Market Information */}
                      <Card>
                        <CardHeader>
                          <CardTitle className='text-lg'>
                            {t('marketInformation')}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                          <div className='grid grid-cols-2 gap-4 text-sm'>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('currentPrice')}:
                              </span>
                              <span className='font-mono font-semibold'>
                                {currency === 'USD'
                                  ? '$'
                                  : currency === 'EUR'
                                  ? '€'
                                  : '₮'}
                                {(coin.price * rate).toLocaleString(undefined, {
                                  maximumFractionDigits: 6,
                                })}
                              </span>
                            </div>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('change24hLabel')}:
                              </span>
                              <span className={cn('font-semibold', priceColor)}>
                                {positive ? '+' : ''}
                                {coin.changePct.toFixed(2)}%
                              </span>
                            </div>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('high24h')}:
                              </span>
                              <span className='font-mono'>
                                ${(coin.price * 1.05).toFixed(6)}
                              </span>
                            </div>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('low24h')}:
                              </span>
                              <span className='font-mono'>
                                ${(coin.price * 0.95).toFixed(6)}
                              </span>
                            </div>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('tradingPair')}:
                              </span>
                              <span className='font-semibold'>
                                {coin.symbol}
                              </span>
                            </div>
                            <div className='flex justify-between'>
                              <span className='text-gray-600 dark:text-gray-400'>
                                {t('baseCurrency')}:
                              </span>
                              <span className='font-semibold'>USDT</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {activeTab === 'chart' && (
                    <motion.div
                      key='chart'
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <PriceChart
                        data={historicalData}
                        symbol={coin.symbol}
                        showVolume={true}
                        height={400}
                      />
                    </motion.div>
                  )}

                  {activeTab === 'stats' && (
                    <motion.div
                      key='stats'
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className='space-y-6'
                    >
                      {/* Advanced Statistics */}
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <Card>
                          <CardHeader>
                            <CardTitle className='text-base'>
                              {t('priceStatistics')}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className='space-y-3'>
                            {[
                              {
                                label: t('day7High'),
                                value: `$${(coin.price * 1.15).toFixed(6)}`,
                              },
                              {
                                label: t('day7Low'),
                                value: `$${(coin.price * 0.85).toFixed(6)}`,
                              },
                              {
                                label: t('day30High'),
                                value: `$${(coin.price * 1.25).toFixed(6)}`,
                              },
                              {
                                label: t('day30Low'),
                                value: `$${(coin.price * 0.75).toFixed(6)}`,
                              },
                              {
                                label: t('allTimeHigh'),
                                value: `$${(coin.price * 2.5).toFixed(6)}`,
                              },
                              {
                                label: t('allTimeLow'),
                                value: `$${(coin.price * 0.1).toFixed(6)}`,
                              },
                            ].map((stat, index) => (
                              <div
                                key={index}
                                className='flex justify-between text-sm'
                              >
                                <span className='text-gray-600 dark:text-gray-400'>
                                  {stat.label}:
                                </span>
                                <span className='font-mono font-semibold'>
                                  {stat.value}
                                </span>
                              </div>
                            ))}
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className='text-base'>
                              {t('volumeStatistics')}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className='space-y-3'>
                            {[
                              {
                                label: t('volume24hLabel'),
                                value: coin.volume.toLocaleString(),
                              },
                              {
                                label: t('avg7dVolume'),
                                value: (coin.volume * 0.8).toLocaleString(),
                              },
                              {
                                label: t('avg30dVolume'),
                                value: (coin.volume * 0.9).toLocaleString(),
                              },
                              {
                                label: t('quoteVolume'),
                                value: `$${coin.quoteVolume.toLocaleString()}`,
                              },
                              {
                                label: t('volumeChange'),
                                value: `${(Math.random() * 20 - 10).toFixed(
                                  2
                                )}%`,
                              },
                              {
                                label: t('marketShare'),
                                value: `${(Math.random() * 5).toFixed(3)}%`,
                              },
                            ].map((stat, index) => (
                              <div
                                key={index}
                                className='flex justify-between text-sm'
                              >
                                <span className='text-gray-600 dark:text-gray-400'>
                                  {stat.label}:
                                </span>
                                <span className='font-mono font-semibold'>
                                  {stat.value}
                                </span>
                              </div>
                            ))}
                          </CardContent>
                        </Card>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
