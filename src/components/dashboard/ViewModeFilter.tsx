'use client';

import { TrendingUp, TrendingDown, Star, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/components/I18nProvider';
import { cn } from '../ui/cn';

type ViewModeFilterProps = Readonly<{
  viewMode: 'all' | 'favorites' | 'gainers' | 'losers';
  onViewModeChange: (mode: 'all' | 'favorites' | 'gainers' | 'losers') => void;
}>;

export function ViewModeFilter({
  viewMode,
  onViewModeChange,
}: ViewModeFilterProps) {
  const { t } = useI18n();
  const viewModes = [
    { key: 'all' as const, label: t('all'), icon: List },
    { key: 'favorites' as const, label: t('favorites'), icon: Star },
    { key: 'gainers' as const, label: t('gainers'), icon: TrendingUp },
    { key: 'losers' as const, label: t('losers'), icon: TrendingDown },
  ];

  return (
    <div className='flex items-center gap-1 p-1 bg-gray-100 rounded-lg'>
      {viewModes.map(({ key, label }) => (
        <Button
          key={key}
          size='sm'
          variant={viewMode === key ? 'default' : 'ghost'}
          className={
            (cn('h-8 px-3 text-xs'), viewMode === key ? 'bg-violet-500' : '')
          }
          onClick={() => onViewModeChange(key)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
