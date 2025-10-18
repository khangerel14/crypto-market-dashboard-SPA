'use client';

import { motion } from 'framer-motion';
import { StarIcon, HeartIcon } from 'lucide-react';
import {
  Sheet,
  SheetHeader,
  SheetTitle,
  SheetContent,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { FavoriteCoinCard } from './FavoriteCoinCard';
import { useMarketStore } from '@/stores/useMarketStore';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { useI18n } from '@/components/I18nProvider';
import { ScrollArea } from '../ui/scroll-area';

type FavoritesSheetProps = Readonly<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCoinSelect: (symbol: string) => void;
}>;

export function FavoritesSheet({
  open,
  onOpenChange,
  onCoinSelect,
}: FavoritesSheetProps) {
  const { t } = useI18n();
  const { getFilteredRows } = useMarketStore();
  const { favorites, removeFavorite, currency, rates, showSparklines } =
    useSettingsStore();

  const allRows = getFilteredRows();
  const favoriteCoins = allRows.filter((coin) =>
    favorites.includes(coin.symbol)
  );
  const rate = rates[currency];

  const handleCoinClick = (symbol: string) => {
    onCoinSelect(symbol);
    onOpenChange(false);
  };

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side='right'
      className='max-w-96 w-full'
    >
      <SheetHeader className='border-b border-gray-200 dark:border-gray-800 pb-4'>
        <div className='flex items-center justify-between gap-2'>
          <div className='flex items-center gap-2'>
            <StarIcon className='h-5 w-5 text-yellow-500' />
            <SheetTitle>{t('favorites')}</SheetTitle>
          </div>
          <Badge variant='outline'>{favoriteCoins.length}</Badge>
        </div>
      </SheetHeader>

      <SheetContent className='p-0 overflow-y-auto pt-2'>
        <ScrollArea className='h-[91vh] p-4'>
          {favoriteCoins.length === 0 ? (
            <div className='flex flex-col items-center justify-center h-full py-12 text-center'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='space-y-4'
              >
                <div className='h-16 w-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto'>
                  <HeartIcon className='h-8 w-8 text-gray-400' />
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
                    {t('noFavoritesYet')}
                  </h3>
                  <p className='text-sm text-gray-600 dark:text-gray-400 max-w-xs'>
                    {t('clickStarToAdd')}
                  </p>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className='space-y-3'>
              <div className='grid grid-cols-2 gap-6 pt-4 pb-2'>
                <div className='flex flex-col items-center py-2 rounded-xl shadow-sm'>
                  <div className='text-lg font-bold text-green-600 dark:text-green-400'>
                    {favoriteCoins.filter((coin) => coin.changePct > 0).length}
                  </div>
                  <div className='text-xs text-gray-600 dark:text-gray-400'>
                    {t('gainers')}
                  </div>
                </div>
                <div className='flex flex-col items-center py-2 rounded-xl shadow-sm'>
                  <div className='text-lg font-bold text-red-600 dark:text-red-400'>
                    {favoriteCoins.filter((coin) => coin.changePct < 0).length}
                  </div>
                  <div className='text-xs text-gray-600 dark:text-gray-400'>
                    {t('losers')}
                  </div>
                </div>
              </div>
              <div className='space-y-2'>
                {favoriteCoins.map((coin, index) => (
                  <FavoriteCoinCard
                    key={coin.symbol}
                    coin={coin}
                    index={index}
                    currency={currency}
                    rate={rate}
                    showSparklines={showSparklines}
                    onCoinClick={handleCoinClick}
                    onRemoveFavorite={removeFavorite}
                    t={t}
                  />
                ))}
              </div>
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
