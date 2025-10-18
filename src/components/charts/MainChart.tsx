'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useMarketStore } from '@/stores/useMarketStore';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { AnimatedNumber } from '@/components/ui/animated-number';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  BarChart3Icon,
  LineChart,
} from 'lucide-react';
import { CURRENCIES, TIMEFRAMES } from '@/constants';
import { cn } from '../ui/cn';
import { fetchKlineData } from '@/lib/binance';

Chart.register(...registerables);

interface MainChartProps {
  symbol?: string;
  height?: number;
}

interface PriceData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function MainChart({
  symbol = 'BTCUSDT',
  height = 400,
}: Readonly<MainChartProps>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const [chartType, setChartType] = useState<'line' | 'candle'>('line');
  const [timeframe, setTimeframe] = useState('1h');
  const [priceData, setPriceData] = useState<PriceData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPrice, setCurrentPrice] = useState<number>(0);

  const { rows, wsConnected } = useMarketStore();
  const { currency, rates } = useSettingsStore();

  const coinData = useMemo(
    () => rows.find((row) => row.symbol === symbol),
    [rows, symbol]
  );

  useEffect(() => {
    if (coinData) {
      setCurrentPrice(coinData.price);
    }
  }, [coinData]);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      try {
        setIsLoading(true);

        // Map timeframe to Binance interval
        const intervalMap: Record<string, string> = {
          '1m': '1m',
          '5m': '5m',
          '15m': '15m',
          '30m': '30m',
          '1h': '1h',
          '4h': '4h',
          '24h': '1d',
          '7d': '1w',
          '30d': '1M',
        };

        const interval = intervalMap[timeframe];
        if (!interval) {
          throw new Error(`Unsupported timeframe: ${timeframe}`);
        }

        // Fetch kline data directly from Binance
        const data = await fetchKlineData(symbol, interval, 500);

        const formattedData: PriceData[] = data.map((item) => ({
          time: item[0],
          open: Number.parseFloat(String(item[1])),
          high: Number.parseFloat(String(item[2])),
          low: Number.parseFloat(String(item[3])),
          close: Number.parseFloat(String(item[4])),
          volume: Number.parseFloat(String(item[5])),
        }));
        setPriceData(formattedData);
      } catch (error) {
        console.error('Failed to fetch historical data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistoricalData();
  }, [symbol, timeframe]);
  // Create/update chart
  useEffect(() => {
    if (!canvasRef.current || priceData.length === 0 || isLoading) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const prices = priceData.map((d) => d.close);
    const labels = priceData.map((d) => new Date(d.time).toLocaleDateString());
    const isPositive =
      priceData.length > 1 &&
      priceData[priceData.length - 1].close > priceData[0].close;
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    const lineColor = isPositive ? '#10b981' : '#ef4444';
    gradient.addColorStop(0, `${lineColor}40`);
    gradient.addColorStop(1, `${lineColor}00`);

    const config: ChartConfiguration = {
      type: chartType === 'candle' ? 'bar' : 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: `${symbol.replace('USDT', '')} Price`,
            data: prices,
            borderColor: lineColor,
            backgroundColor: chartType === 'line' ? gradient : lineColor + '80',
            borderWidth: 2,
            fill: chartType === 'line',
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: lineColor,
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index',
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            borderColor: lineColor,
            borderWidth: 1,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              title: (context) => {
                const dataIndex = context[0].dataIndex;
                return new Date(priceData[dataIndex].time).toLocaleString();
              },
              label: (context) => {
                const dataIndex = context.dataIndex;
                const data = priceData[dataIndex];
                const rate = rates[currency];
                const cDef = CURRENCIES.find((c) => c.value === currency);
                const currencySymbol = cDef ? cDef.symbol : currency;
                const convertedPrice = data.close * rate;
                return [
                  `Price: ${currencySymbol}${convertedPrice.toLocaleString(
                    undefined,
                    {
                      maximumFractionDigits: 6,
                    }
                  )}`,
                  `Volume: ${data.volume.toLocaleString()}`,
                  ...(chartType === 'candle'
                    ? [
                        `Open: ${currencySymbol}${(
                          data.open * rate
                        ).toLocaleString()}`,
                        `High: ${currencySymbol}${(
                          data.high * rate
                        ).toLocaleString()}`,
                        `Low: ${currencySymbol}${(
                          data.low * rate
                        ).toLocaleString()}`,
                      ]
                    : []),
                ];
              },
            },
          },
        },
        scales: {
          x: {
            display: true,
            grid: { display: false },
            ticks: { maxTicksLimit: 8, color: '#6b7280' },
          },
          y: {
            display: true,
            position: 'right',
            grid: { color: '#f3f4f6' },
            ticks: {
              color: '#6b7280',
              callback: function (value) {
                const rate = rates[currency];
                const cDef = CURRENCIES.find((c) => c.value === currency);
                const currencySymbol = cDef ? cDef.symbol : currency;
                const convertedValue = (value as number) * rate;
                return `${currencySymbol}${convertedValue.toLocaleString()}`;
              },
            },
          },
        },
        animation: { duration: 750, easing: 'easeInOutQuart' },
      },
    };
    try {
      chartRef.current = new Chart(ctx, config);
    } catch (error) {
      console.error('Error creating main chart:', error);
    }
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [priceData, chartType, currency, rates, symbol, height, isLoading]);

  const rate = rates[currency];
  const convertedPrice = currentPrice * rate;
  const cDef = useMemo(
    () => CURRENCIES.find((c) => c.value === currency),
    [currency]
  );
  const currencySymbol = cDef ? cDef.symbol : currency;
  const priceChange = coinData ? coinData.changePct : 0;
  const isPositive = priceChange >= 0;

  return (
    <Card className='overflow-hidden'>
      <div className='p-6 border-b border-gray-200'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-4'>
            <div>
              <div className='flex items-center gap-3'>
                <h3 className='text-2xl font-bold text-gray-900'>
                  {symbol.replace('USDT', '/USDT')}
                </h3>
                <Badge
                  variant={wsConnected ? 'default' : 'danger'}
                  className='gap-1'
                >
                  {wsConnected && (
                    <div className='h-2 w-2 bg-green-500 rounded-full animate-pulse' />
                  )}
                  {wsConnected ? 'Live' : 'Offline'}
                </Badge>
              </div>
              <div className='flex items-center gap-4 mt-2'>
                <div className='flex items-baseline gap-2'>
                  <AnimatedNumber
                    value={convertedPrice}
                    decimals={6}
                    prefix={currencySymbol}
                    className='text-3xl font-bold text-gray-900'
                  />
                </div>
                <div
                  className={`flex items-center gap-1 ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isPositive ? (
                    <TrendingUpIcon className='h-4 w-4' />
                  ) : (
                    <TrendingDownIcon className='h-4 w-4' />
                  )}
                  <span className='font-medium'>
                    {isPositive ? '+' : ''}
                    {priceChange.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            {/* Chart Type Toggle */}
            <div className='flex items-center gap-1 bg-gray-100 rounded-lg p-1'>
              <Button
                variant={chartType === 'line' ? 'default' : 'ghost'}
                size='sm'
                onClick={() => setChartType('line')}
                className={
                  (cn('h-8 px-3'), chartType === 'line' ? 'bg-violet-500' : '')
                }
              >
                <LineChart className='h-4 w-4' />
              </Button>
              <Button
                variant={chartType === 'candle' ? 'default' : 'ghost'}
                size='sm'
                onClick={() => setChartType('candle')}
                className={
                  (cn('h-8 px-3'),
                  chartType === 'candle' ? 'bg-violet-500' : '')
                }
              >
                <BarChart3Icon className='h-4 w-4' />
              </Button>
            </div>
            <div className='flex items-center gap-1 bg-gray-100 rounded-lg p-1'>
              {TIMEFRAMES.slice(0, 4).map(
                (tf: { value: string; label: string }) => (
                  <Button
                    key={tf.value}
                    variant={timeframe === tf.value ? 'default' : 'ghost'}
                    size='sm'
                    onClick={() => setTimeframe(tf.value)}
                    className={
                      (cn('h-8 px-3 text-xs'),
                      timeframe === tf.value ? ' bg-violet-500' : '')
                    }
                  >
                    {tf.label}
                  </Button>
                )
              )}
            </div>
          </div>
        </div>
      </div>
      <CardContent className='p-0'>
        {isLoading ? (
          <div
            className='flex items-center justify-center'
            style={{ height: `${height}px` }}
          >
            <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
          </div>
        ) : (
          <div style={{ height: `${height}px` }} className='relative'>
            <canvas
              ref={canvasRef}
              width={800}
              height={height}
              className='w-full h-full'
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
