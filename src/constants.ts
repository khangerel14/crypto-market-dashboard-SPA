// ------- Types -------
export type Currency = 'USD' | 'EUR' | 'MNT';
export type Language = 'en' | 'mn';
export type ChartType = 'line' | 'candle' | 'area';
export type Option = { value: string; label: string; symbol?: string };

// ------- Constants -------
export const CURRENCIES: Option[] = [
  { value: 'USD', label: 'USD', symbol: '$' },
  { value: 'EUR', label: 'EUR', symbol: '€' },
  { value: 'MNT', label: 'MNT', symbol: '₮' },
];

export const LANGUAGES: Option[] = [
  { value: 'en', label: 'English' },
  { value: 'mn', label: 'Монгол' },
];

export const TIMEFRAMES: Option[] = [
  { value: '1h', label: '1h' },
  { value: '24h', label: '24h' },
  { value: '7d', label: '7d' },
  { value: '30d', label: '30d' },
  { value: '1y', label: '1y' },
];
