'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUpIcon, DollarSignIcon, BarChart3Icon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Metric } from '@/components/ui/metric';
import { useMarketStore, initializeMarketData } from '@/stores/useMarketStore';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { useI18n } from '@/components/I18nProvider';

export function MarketOverview() {
  const { t } = useI18n();
  const { getTotals, isLoading, wsConnected, lastUpdated } = useMarketStore();

  const { currency, rates } = useSettingsStore();

  const totals = getTotals();
  const rate = rates[currency];
  const totalVolume = Math.round(totals.totalQuoteVolume * rate);
  const btcDominance = totals.btcDominance;

  useEffect(() => {
    initializeMarketData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial='hidden'
      animate='visible'
      className='space-y-6'
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className='flex items-center justify-between'
      >
        <div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
            {t('marketOverview')}
          </h2>
          <p className='text-gray-600 mt-1'>
            {t('marketOverviewSubtitle')}
          </p>
        </div>

        <div className='flex items-center gap-3'>
          {/* Connection Status */}
          <div className='flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100'>
            <div
              className={`h-2 w-2 rounded-full ${
                wsConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`}
            />
            <span className='text-xs text-gray-600'>
              {wsConnected ? t('live') : t('disconnected')}
            </span>
          </div>

          {/* Last Updated */}
          {lastUpdated && (
            <span className='text-xs text-gray-500'>
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        variants={itemVariants}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
      >
        {/* Total Market Volume */}
        <Card variant='gradient' glow className='relative overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -translate-y-16 translate-x-16' />
          <CardContent className='relative z-10'>
            <Metric
              label={t('totalVolume24h')}
              value={totalVolume.toLocaleString()}
              prefix={currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '₮'}
              icon={<DollarSignIcon className='h-5 w-5 text-blue-500' />}
              size='md'
              variant='minimal'
              animated={!isLoading}
            />
          </CardContent>
        </Card>

        {/* BTC Dominance */}
        <Card variant='gradient' glow className='relative overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-full -translate-y-16 translate-x-16' />
          <CardContent className='relative z-10'>
            <Metric
              label={t('btcDominance')}
              value={btcDominance.toFixed(2)}
              suffix='%'
              icon={<BarChart3Icon className='h-5 w-5 text-orange-500' />}
              size='md'
              variant='minimal'
              animated={!isLoading}
              trend={
                btcDominance > 40
                  ? 'up'
                  : btcDominance < 35
                  ? 'down'
                  : 'neutral'
              }
            />
          </CardContent>
        </Card>

        {/* Active Markets */}
        <Card variant='gradient' glow className='relative overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full -translate-y-16 translate-x-16' />
          <CardContent className='relative z-10'>
            <Metric
              label={t('activeMarkets')}
              value={t('usdtPairs')}
              icon={<TrendingUpIcon className='h-5 w-5 text-green-500' />}
              size='md'
              variant='minimal'
              animated={false}
            />
          </CardContent>
        </Card>

        {/* Market Status */}
        <Card variant='gradient' glow className='relative overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -translate-y-16 translate-x-16' />
          <CardContent className='relative z-10'>
            <div className='flex flex-col space-y-2'>
              <div className='flex items-center justify-between'>
                <span className='text-sm text-gray-600 font-medium'>
                  {t('marketStatus')}
                </span>
                <TrendingUpIcon className='h-5 w-5 text-purple-500' />
              </div>

              <div className='flex items-center gap-2'>
                <div className='h-3 w-3 bg-green-500 rounded-full animate-pulse' />
                <span className='text-2xl font-bold text-gray-900'>
                  {t('open')}
                </span>
              </div>

              <span className='text-xs text-green-600'>
                {t('trading247')}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Market Health Indicators */}
      <motion.div variants={itemVariants}>
        <Card className='p-6'>
          <div className='flex items-center justify-between mb-4'>
            <h3 className='text-lg font-semibold text-gray-900'>
              {t('marketHealth')}
            </h3>
            <div className='flex items-center gap-2'>
              <div className='h-2 w-2 bg-green-500 rounded-full animate-pulse' />
              <span className='text-sm text-green-600'>
                Healthy
              </span>
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {/* Volume Trend */}
            <div className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'>
              <div>
                <p className='text-sm text-gray-600'>
                  {t('volumeTrend')}
                </p>
                <p className='text-lg font-semibold text-green-600'>
                  {t('increasing')}
                </p>
              </div>
              <TrendingUpIcon className='h-6 w-6 text-green-500' />
            </div>

            {/* Market Volatility */}
            <div className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'>
              <div>
                <p className='text-sm text-gray-600'>
                  {t('volatility')}
                </p>
                <p className='text-lg font-semibold text-yellow-600'>
                  {t('moderate')}
                </p>
              </div>
              <BarChart3Icon className='h-6 w-6 text-yellow-500' />
            </div>

            {/* Sentiment */}
            <div className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'>
              <div>
                <p className='text-sm text-gray-600'>
                  {t('sentiment')}
                </p>
                <p className='text-lg font-semibold text-blue-600'>
                  {t('optimistic')}
                </p>
              </div>
              <TrendingUpIcon className='h-6 w-6 text-blue-500' />
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
