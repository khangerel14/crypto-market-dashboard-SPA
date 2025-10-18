'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useSettingsStore } from '@/stores/useSettingsStore';

interface I18nContextType {
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const translations = {
  en: {
    // Common
    loading: 'Loading...',
    error: 'Error',
    retry: 'Retry',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    search: 'Search',
    clear: 'Clear',
    sort: 'Sort',
    settings: 'Settings',
    selectCurrency: 'Select Currency',
    selectLanguage: 'Select Language',
    language: 'Language',
    english: 'English',
    mongolian: 'Mongolian',

    // Market Table
    rank: 'Rank',
    name: 'Name',
    coin: 'Coin',
    price: 'Price',
    change: '24h Change',
    volume: 'Volume',
    volumeShort: 'Vol',
    quoteVolume: 'Quote Volume',
    marketCap: 'Market Cap',
    sparkline: 'Last 7 Days',
    marketData: 'Market Data',
    live: 'Live',
    offline: 'Offline',
    disconnected: 'Disconnected',
    all: 'All',
    favorites: 'Favorites',
    gainers: 'Gainers',
    losers: 'Losers',
    loadingMarketData: 'Loading market data...',
    noCoinsFound: 'No coins found matching your search.',
    liveCryptocurrencyPrices: 'Live cryptocurrency prices and market data',

    // Market Overview
    marketOverview: 'Market Overview',
    marketOverviewSubtitle: 'Real-time cryptocurrency market data and insights',
    totalVolume24h: 'Total Volume 24h',
    activeMarkets: 'Active Markets',
    usdtPairs: 'USDT Pairs',
    marketStatus: 'Market Status',
    open: 'Open',
    trading247: 'Trading 24/7',
    marketHealth: 'Market Health',
    healthy: 'Healthy',
    volumeTrend: 'Volume Trend',
    increasing: 'Increasing',
    volatility: 'Volatility',
    moderate: 'Moderate',
    sentiment: 'Sentiment',
    optimistic: 'Optimistic',

    // Global Stats
    totalQuoteVolume: 'Total Quote Volume',
    btcDominanceByQuoteVol: 'BTC Dominance (by quote vol)',
    marketsTracked: 'Markets Tracked',
    spotUsdtPairs: 'Spot (USDT pairs)',

    // Top Movers
    topGainers: 'Top Gainers',
    topLosers: 'Top Losers',

    // Coin Detail Modal
    overview: 'Overview',
    chart: 'Chart',
    statistics: 'Statistics',
    favorited: 'Favorited',
    volume24hLabel: 'Volume 24h',
    lastUpdatedLabel: 'Last Updated',
    justNow: 'Just now',
    marketInformation: 'Market Information',
    currentPrice: 'Current Price',
    change24hLabel: 'Change 24h',
    high24h: 'High 24h',
    low24h: 'Low 24h',
    tradingPair: 'Trading Pair',
    baseCurrency: 'Base Currency',
    priceStatistics: 'Price Statistics',
    day7High: '7d High',
    day7Low: '7d Low',
    day30High: '30d High',
    day30Low: '30d Low',
    allTimeHigh: 'All Time High',
    allTimeLow: 'All Time Low',
    volumeStatistics: 'Volume Statistics',
    avg7dVolume: 'Avg 7d Volume',
    avg30dVolume: 'Avg 30d Volume',
    volumeChange: 'Volume Change',
    marketShare: 'Market Share',

    // Favorites Sheet
    noFavoritesYet: 'No Favorites Yet',
    clickStarToAdd:
      'Click the star icon next to any cryptocurrency to add it to your favorites list.',
    yourFavorites: 'Your Favorites',

    // Pagination
    showing: 'Showing',
    to: 'to',
    of: 'of',
    items: 'items',
    itemsPerPage: 'Items per page:',
    previous: 'Previous',
    next: 'Next',
    page: 'Page',
    noItemsToDisplay: 'No items to display',

    // Filters and Settings
    showSparklines: 'Show Sparklines',
    currency: 'Currency',
    theme: 'Theme',
    allCoins: 'All Coins',
    favoritesOnly: 'Favorites Only',

    // Stats
    totalMarketCap: 'Total Market Cap',
    totalVolume: 'Total Volume',
    btcDominance: 'BTC Dominance',

    // Time periods
    '1h': '1h',
    '24h': '24h',
    '7d': '7d',
    '30d': '30d',
    '1y': '1y',
  },
  mn: {
    // Common
    loading: 'Ачааллаж байна...',
    error: 'Алдаа',
    retry: 'Дахин оролдох',
    close: 'Хаах',
    save: 'Хадгалах',
    cancel: 'Цуцлах',
    search: 'Хайх',
    clear: 'Цэвэрлэх',
    sort: 'Эрэмбэлэх',
    settings: 'Тохиргоо',
    selectCurrency: 'Валют сонгох',
    selectLanguage: 'Хэл сонгох',
    language: 'Хэл',
    english: 'Англи',
    mongolian: 'Монгол',

    // Market Table
    rank: 'Байр',
    name: 'Нэр',
    coin: 'Зоос',
    price: 'Үнэ',
    change: '24ц өөрчлөлт',
    volume: 'Эзлэхүүн',
    volumeShort: 'Эзл.',
    quoteVolume: 'Худалдааны эзлэхүүн',
    marketCap: 'Зах зээлийн үнэлгээ',
    sparkline: 'Сүүлийн 7 хоног',
    marketData: 'Зах зээлийн мэдээлэл',
    live: 'Шууд',
    offline: 'Офлайн',
    disconnected: 'Холболт тасарсан',
    all: 'Бүгд',
    favorites: 'Дуртай',
    gainers: 'Өсөлттэй',
    losers: 'Уналттай',
    loadingMarketData: 'Зах зээлийн мэдээлэл ачааллаж байна...',
    noCoinsFound: 'Таны хайлтад тохирох зоос олдсонгүй.',
    liveCryptocurrencyPrices:
      'Шууд криптовалютын үнэ болон зах зээлийн мэдээлэл',

    // Market Overview
    marketOverview: 'Зах зээлийн тойм',
    marketOverviewSubtitle:
      'Бодит цагийн криптовалютын зах зээлийн мэдээлэл болон шинжилгээ',
    totalVolume24h: 'Нийт эзлэхүүн 24ц',
    activeMarkets: 'Идэвхтэй зах зээлүүд',
    usdtPairs: 'USDT хослолууд',
    marketStatus: 'Зах зээлийн төлөв',
    open: 'Нээлттэй',
    trading247: '24/7 худалдаа',
    marketHealth: 'Зах зээлийн эрүүл мэнд',
    healthy: 'Эрүүл',
    volumeTrend: 'Эзлэхүүний чиг хандлага',
    increasing: 'Нэмэгдэж байна',
    volatility: 'Хэлбэлзэл',
    moderate: 'Дундаж',
    sentiment: 'Сэтгэл санаа',
    optimistic: 'Эерэг',

    // Global Stats
    totalQuoteVolume: 'Нийт худалдааны эзлэхүүн',
    btcDominanceByQuoteVol: 'BTC ноёрхол (худалдааны эзлэхүүнээр)',
    marketsTracked: 'Хянагдаж буй зах зээлүүд',
    spotUsdtPairs: 'Spot (USDT хослолууд)',

    // Top Movers
    topGainers: 'Тэргүүлэгч өсөлттэй',
    topLosers: 'Тэргүүлэгч уналттай',

    // Coin Detail Modal
    overview: 'Тойм',
    chart: 'График',
    statistics: 'Статистик',
    favorited: 'Дуртай болгосон',
    volume24hLabel: 'Эзлэхүүн 24ц',
    lastUpdatedLabel: 'Сүүлд шинэчилсэн',
    justNow: 'Саяхан',
    marketInformation: 'Зах зээлийн мэдээлэл',
    currentPrice: 'Одоогийн үнэ',
    change24hLabel: 'Өөрчлөлт 24ц',
    high24h: 'Өндөр 24ц',
    low24h: 'Бага 24ц',
    tradingPair: 'Худалдааны хослол',
    baseCurrency: 'Суурь валют',
    priceStatistics: 'Үнийн статистик',
    day7High: '7 хоногийн өндөр',
    day7Low: '7 хоногийн бага',
    day30High: '30 хоногийн өндөр',
    day30Low: '30 хоногийн бага',
    allTimeHigh: 'Бүх цагийн өндөр',
    allTimeLow: 'Бүх цагийн бага',
    volumeStatistics: 'Эзлэхүүний статистик',
    avg7dVolume: '7 хоногийн дундаж эзлэхүүн',
    avg30dVolume: '30 хоногийн дундаж эзлэхүүн',
    volumeChange: 'Эзлэхүүний өөрчлөлт',
    marketShare: 'Зах зээлийн эзлэхүүн',

    // Favorites Sheet
    noFavoritesYet: 'Одоогоор дуртай зүйлс байхгүй',
    clickStarToAdd:
      'Дуртай болгохын тулд криптовалютын хажууд байгаа одны дүрс дээр дарна уу.',
    yourFavorites: 'Таны дуртай зүйлс',

    // Pagination
    showing: 'Харуулж байна',
    to: 'хүртэл',
    of: 'нийт',
    items: 'зүйлс',
    itemsPerPage: 'Хуудас тутамд:',
    previous: 'Өмнөх',
    next: 'Дараах',
    page: 'Хуудас',
    noItemsToDisplay: 'Харуулах зүйл байхгүй',

    // Filters and Settings
    showSparklines: 'Sparkline харуулах',
    currency: 'Валют',
    theme: 'Сэдэв',
    allCoins: 'Бүх зооснууд',
    favoritesOnly: 'Зөвхөн дуртай',

    // Stats
    totalMarketCap: 'Нийт зах зээлийн үнэлгээ',
    totalVolume: 'Нийт эзлэхүүн',
    btcDominance: 'BTC ноёрхол',

    // Time periods
    '1h': '1ц',
    '24h': '24ц',
    '7d': '7х',
    '30d': '30х',
    '1y': '1ж',
  },
};

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const language = useSettingsStore((state) => state.language);

  const t = (key: string): string => {
    const currentTranslations = translations[language];
    return currentTranslations[key as keyof typeof currentTranslations] || key;
  };

  return <I18nContext.Provider value={{ t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
