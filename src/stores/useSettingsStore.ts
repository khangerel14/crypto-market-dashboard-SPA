import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Currency = 'USD' | 'EUR' | 'MNT';
type ChartType = 'line' | 'candle' | 'area';
type Language = 'en' | 'mn';

interface SettingsState {
  // Currency & Rates
  currency: Currency;
  rates: Record<Currency, number>;

  // Language
  language: Language;

  // UI Preferences
  compactMode: boolean;
  showSparklines: boolean;
  autoRefresh: boolean;
  refreshInterval: number;

  // Chart Preferences
  defaultChartType: ChartType;
  showVolume: boolean;
  chartTimeframe: string;

  // Notifications
  enableNotifications: boolean;
  priceAlerts: boolean;

  // Favorites
  favorites: string[];
  watchlist: string[];

  // Actions
  setCurrency: (currency: Currency) => void;
  setRates: (rates: Record<Currency, number>) => void;
  setLanguage: (language: Language) => void;
  toggleCompactMode: () => void;
  toggleSparklines: () => void;
  toggleAutoRefresh: () => void;
  setRefreshInterval: (interval: number) => void;
  setDefaultChartType: (type: ChartType) => void;
  toggleVolume: () => void;
  setChartTimeframe: (timeframe: string) => void;
  toggleNotifications: () => void;
  togglePriceAlerts: () => void;
  addFavorite: (symbol: string) => void;
  removeFavorite: (symbol: string) => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  isFavorite: (symbol: string) => boolean;
  isInWatchlist: (symbol: string) => boolean;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // Initial state
      currency: 'USD',
      rates: { USD: 1, EUR: 0.85, MNT: 3400 },
      language: 'en',
      compactMode: false,
      showSparklines: true,
      autoRefresh: true,
      refreshInterval: 30000, // 30 seconds
      defaultChartType: 'line',
      showVolume: true,
      chartTimeframe: '1d',
      enableNotifications: false,
      priceAlerts: false,
      favorites: [],
      watchlist: [],

      // Actions
      setCurrency: (currency) => set({ currency }),
      setRates: (rates) => set({ rates }),
      setLanguage: (language) => set({ language }),
      toggleCompactMode: () =>
        set((state) => ({ compactMode: !state.compactMode })),
      toggleSparklines: () =>
        set((state) => ({ showSparklines: !state.showSparklines })),
      toggleAutoRefresh: () =>
        set((state) => ({ autoRefresh: !state.autoRefresh })),
      setRefreshInterval: (refreshInterval) => set({ refreshInterval }),
      setDefaultChartType: (defaultChartType) => set({ defaultChartType }),
      toggleVolume: () => set((state) => ({ showVolume: !state.showVolume })),
      setChartTimeframe: (chartTimeframe) => set({ chartTimeframe }),
      toggleNotifications: () =>
        set((state) => ({ enableNotifications: !state.enableNotifications })),
      togglePriceAlerts: () =>
        set((state) => ({ priceAlerts: !state.priceAlerts })),

      addFavorite: (symbol) =>
        set((state) => ({
          favorites: state.favorites.includes(symbol)
            ? state.favorites
            : [...state.favorites, symbol],
        })),

      removeFavorite: (symbol) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav !== symbol),
        })),

      addToWatchlist: (symbol) =>
        set((state) => ({
          watchlist: state.watchlist.includes(symbol)
            ? state.watchlist
            : [...state.watchlist, symbol],
        })),

      removeFromWatchlist: (symbol) =>
        set((state) => ({
          watchlist: state.watchlist.filter((item) => item !== symbol),
        })),

      isFavorite: (symbol) => get().favorites.includes(symbol),
      isInWatchlist: (symbol) => get().watchlist.includes(symbol),
    }),
    {
      name: 'crypto-dashboard-settings',
      partialize: (state) => ({
        currency: state.currency,
        language: state.language,
        compactMode: state.compactMode,
        showSparklines: state.showSparklines,
        autoRefresh: state.autoRefresh,
        refreshInterval: state.refreshInterval,
        defaultChartType: state.defaultChartType,
        showVolume: state.showVolume,
        chartTimeframe: state.chartTimeframe,
        enableNotifications: state.enableNotifications,
        priceAlerts: state.priceAlerts,
        favorites: state.favorites,
        watchlist: state.watchlist,
      }),
    }
  )
);
