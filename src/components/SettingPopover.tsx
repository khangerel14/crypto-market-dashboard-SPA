import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSettingsStore } from '@/stores/useSettingsStore';
import type { Currency } from '@/stores/useSettingsStore';
import { SettingsIcon } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { SettingSelect } from '@/components/SettingSelect';
import { CURRENCIES, LANGUAGES } from '@/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function SettingsPopover() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const currency = useSettingsStore((s) => s.currency);
  const setCurrency = useSettingsStore((s) => s.setCurrency);
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  function handleCurrencyChange(val: string) {
    if (CURRENCIES.some((c) => c.value === val)) {
      setCurrency(val as Currency);
    }
  }

  function handleLanguageChange(val: string) {
    if (LANGUAGES.some((l) => l.value === val)) {
      setLanguage(val as 'en' | 'mn');
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='ghost'
          size='sm'
          className='gap-2 transition-all duration-200 relative group'
          aria-label={t('settings')}
        >
          <SettingsIcon className='h-4 w-4 group-hover:rotate-12 transition-transform duration-200' />
          <span className='text-xs font-medium'>{t('settings')}</span>
          <div className='absolute -inset-1 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10' />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className='w-64 p-0 mt-2 border-0'
        side='bottom'
        align='end'
        sideOffset={8}
      >
        <Card className='shadow-lg border-0'>
          <CardHeader className='pb-3'>
            <CardTitle className='text-lg font-semibold text-foreground flex items-center gap-2'>
              <SettingsIcon className='h-5 w-5 text-primary' />
              {t('settings')}
            </CardTitle>
          </CardHeader>

          <CardContent className='p-0'>
            <div className='space-y-1'>
              <div className='p-2'>
                <SettingSelect
                  label={t('currency')}
                  options={CURRENCIES}
                  value={currency}
                  onChange={handleCurrencyChange}
                  onItemClick={() => setOpen(false)}
                  placeholder={t('selectCurrency')}
                />
              </div>

              <Separator className='my-0' />

              <div className='p-2'>
                <SettingSelect
                  label={t('language')}
                  options={LANGUAGES.map((l) => ({
                    ...l,
                    label: t(l.label.toLowerCase()),
                  }))}
                  value={language}
                  onChange={handleLanguageChange}
                  onItemClick={() => setOpen(false)}
                  placeholder={t('selectLanguage')}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
