'use client';

import React, { Suspense, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MarketOverview } from '@/components/dashboard/MarketOverview';
import { MarketTable } from '@/components/dashboard/MarketTable';
import { FavoritesSheet } from '@/components/dashboard/FavoritesSheet';
import { CoinDetailModal } from '@/components/dashboard/CoinDetailModal';
import { TrendingUpIcon, BarChart3Icon, StarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DashboardSkeleton } from '@/components/dashboard/DashboarSkeleton';
import { useI18n } from '@/components/I18nProvider';
import { MainChart } from '@/components/charts/MainChart';
import { SettingsPopover } from '@/components/SettingPopover';

export default function Home() {
  const { t } = useI18n();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null);
  const [coinModalOpen, setCoinModalOpen] = useState(false);
  const marketTableRef = useRef<HTMLDivElement>(null);

  const handleCoinSelect = (symbol: string) => {
    setSelectedCoin(symbol);
    setCoinModalOpen(true);
  };

  const handleCoinModalClose = (open: boolean) => {
    setCoinModalOpen(open);
    if (!open) {
      setSelectedCoin(null);
    }
  };

  const handleMarketsClick = () => {
    marketTableRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <main className='min-h-screen'>
      <header className='sticky top-0 z-50 glass border-b border-gray-200/50'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='flex h-16 items-center justify-between'>
            <div className='flex items-center gap-4'>
              <div className='flex items-center gap-2'>
                <div className='h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center'>
                  <BarChart3Icon className='h-5 w-5 text-white' />
                </div>
                <h1 className='text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                  CryptoFlow
                </h1>
              </div>
            </div>

            <nav className='hidden md:flex items-center gap-6'>
              <Button
                variant='ghost'
                size='sm'
                className='gap-2'
                onClick={handleMarketsClick}
              >
                <TrendingUpIcon className='h-4 w-4' />
                {t('markets')}
              </Button>
              <Button
                variant='ghost'
                size='sm'
                className='gap-2'
                onClick={() => setFavoritesOpen(true)}
              >
                <StarIcon className='h-4 w-4' />
                {t('favorites')}
              </Button>
              <SettingsPopover />
            </nav>
          </div>
        </div>
      </header>

      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
        <motion.div
          variants={containerVariants}
          initial='hidden'
          animate='visible'
          className='space-y-8'
        >
          <motion.div variants={itemVariants}>
            <Suspense fallback={<DashboardSkeleton />}>
              <MarketOverview />
            </Suspense>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Suspense fallback={<DashboardSkeleton />}>
              <MainChart symbol='BTCUSDT' height={450} />
            </Suspense>
          </motion.div>

          <motion.div variants={itemVariants} ref={marketTableRef}>
            <Suspense fallback={<DashboardSkeleton />}>
              <MarketTable onCoinSelect={handleCoinSelect} />
            </Suspense>
          </motion.div>
        </motion.div>
      </div>

      <FavoritesSheet
        open={favoritesOpen}
        onOpenChange={setFavoritesOpen}
        onCoinSelect={handleCoinSelect}
      />

      <CoinDetailModal
        symbol={selectedCoin}
        open={coinModalOpen}
        onOpenChange={handleCoinModalClose}
      />
    </main>
  );
}
