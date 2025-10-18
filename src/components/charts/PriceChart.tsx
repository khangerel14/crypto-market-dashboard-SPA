'use client';

import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  BarChart3Icon,
  LineChartIcon,
  AreaChartIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/components/ui/cn';
import { useI18n } from '@/components/I18nProvider';
import { TIMEFRAMES } from '@/constants';

type PriceDataPoint = Readonly<{
  timestamp: string;
  price: number;
  volume?: number;
  high?: number;
  low?: number;
  open?: number;
  close?: number;
}>;

type PriceChartProps = Readonly<{
  data: PriceDataPoint[];
  symbol: string;
  className?: string;
  height?: number;
  showVolume?: boolean;
}>;

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    color: string;
    name: string;
    value: number;
  }>;
  label?: string;
}

function CustomTooltip({
  active,
  payload,
  label,
}: Readonly<CustomTooltipProps>) {
  if (active && payload && payload.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-lg'
      >
        <p className='text-sm text-gray-600 dark:text-gray-400'>{label}</p>
        <div className='space-y-1'>
          {payload.map((entry) => (
            <div
              key={entry.name}
              className='flex items-center justify-between gap-4'
            >
              <span
                className='text-sm font-medium'
                style={{ color: entry.color }}
              >
                {entry.name}:
              </span>
              <span className='text-sm font-mono'>
                {entry.name === 'Volume'
                  ? entry.value.toLocaleString()
                  : `$${entry.value.toFixed(6)}`}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }
  return null;
}

export function PriceChart({
  data,
  symbol,
  className,
  height = 400,
  showVolume = false,
}: Readonly<PriceChartProps>) {
  const { t } = useI18n();
  const [chartType, setChartType] = useState<'line' | 'area' | 'composed'>(
    'area'
  );
  const [selectedTimeframe, setSelectedTimeframe] = useState('1d');

  const { processedData, trend, change, changePercent } = useMemo(() => {
    if (data?.length === 0)
      return {
        processedData: [],
        trend: 'neutral',
        change: 0,
        changePercent: 0,
      };
    const processed = data.map((item) => ({
      ...item,
      formattedTime: format(parseISO(item.timestamp), 'MMM dd, HH:mm'),
      shortTime: format(parseISO(item.timestamp), 'HH:mm'),
    }));
    const firstPrice = processed[0]?.price || 0;
    const lastPrice = processed[processed.length - 1]?.price || 0;
    const priceChange = lastPrice - firstPrice;
    const percentChange = firstPrice > 0 ? (priceChange / firstPrice) * 100 : 0;
    return {
      processedData: processed,
      trend: priceChange > 0 ? 'up' : priceChange < 0 ? 'down' : 'neutral',
      change: priceChange,
      changePercent: percentChange,
    };
  }, [data]);

  const colors = {
    primary: '#3b82f6',
    success: '#10b981',
    danger: '#ef4444',
    grid: '#f1f5f9',
    text: '#64748b',
    background: '#ffffff',
  };
  const currentColors = colors;
  let trendColor = currentColors.primary;
  if (trend === 'up') {
    trendColor = currentColors.success;
  } else if (trend === 'down') {
    trendColor = currentColors.danger;
  }

  const renderChart = () => {
    const commonProps = {
      data: processedData,
      margin: { top: 20, right: 30, left: 20, bottom: 20 },
    };
    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray='3 3' stroke={currentColors.grid} />
            <XAxis
              dataKey='shortTime'
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            <YAxis
              domain={['dataMin - 10', 'dataMax + 10']}
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type='monotone'
              dataKey='price'
              stroke={trendColor}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: trendColor }}
              name='Price'
            />
            {showVolume && (
              <Bar dataKey='volume' fill={`${trendColor}40`} name='Volume' />
            )}
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray='3 3' stroke={currentColors.grid} />
            <XAxis
              dataKey='shortTime'
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            <YAxis
              domain={['dataMin - 10', 'dataMax + 10']}
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient
                id={`gradient-${symbol}`}
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop offset='5%' stopColor={trendColor} stopOpacity={0.3} />
                <stop offset='95%' stopColor={trendColor} stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <Area
              type='monotone'
              dataKey='price'
              stroke={trendColor}
              strokeWidth={2}
              fill={`url(#gradient-${symbol})`}
              name='Price'
            />
          </AreaChart>
        );
      case 'composed':
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray='3 3' stroke={currentColors.grid} />
            <XAxis
              dataKey='shortTime'
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            <YAxis
              yAxisId='price'
              domain={['dataMin - 10', 'dataMax + 10']}
              tick={{ fontSize: 12, fill: currentColors.text }}
              axisLine={{ stroke: currentColors.grid }}
            />
            {showVolume && (
              <YAxis
                yAxisId='volume'
                orientation='right'
                tick={{ fontSize: 12, fill: currentColors.text }}
                axisLine={{ stroke: currentColors.grid }}
              />
            )}
            <Tooltip content={<CustomTooltip />} />
            <Area
              yAxisId='price'
              type='monotone'
              dataKey='price'
              stroke={trendColor}
              strokeWidth={2}
              fill={`${trendColor}20`}
              name='Price'
            />
            {showVolume && (
              <Bar
                yAxisId='volume'
                dataKey='volume'
                fill={`${trendColor}40`}
                name='Volume'
              />
            )}
          </ComposedChart>
        );
      default:
        return <div>{t('notSupported')}</div>;
    }
  };
  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800',
        className
      )}
    >
      {/* Header */}
      <div className='p-6 border-b border-gray-200 dark:border-gray-800'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-3'>
            <h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
              {symbol} {t('priceChart')}
            </h3>
            <div className='flex items-center gap-2'>
              {trend === 'up' && (
                <TrendingUpIcon className='h-4 w-4 text-green-500' />
              )}
              {trend === 'down' && (
                <TrendingDownIcon className='h-4 w-4 text-red-500' />
              )}
              <span
                className={cn(
                  'text-sm font-medium',
                  trend === 'up' && 'text-green-600 dark:text-green-400',
                  trend === 'down' && 'text-red-600 dark:text-red-400',
                  trend === 'neutral' && 'text-gray-600 dark:text-gray-400'
                )}
              >
                {change >= 0 ? '+' : ''}
                {changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            {/* Chart Type Controls */}
            <div className='flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg'>
              <Button
                size='sm'
                variant={chartType === 'line' ? 'default' : 'ghost'}
                onClick={() => setChartType('line')}
                className='h-8 w-8 p-0'
              >
                <LineChartIcon className='h-4 w-4' />
              </Button>
              <Button
                size='sm'
                variant={chartType === 'area' ? 'default' : 'ghost'}
                onClick={() => setChartType('area')}
                className='h-8 w-8 p-0'
              >
                <AreaChartIcon className='h-4 w-4' />
              </Button>
              <Button
                size='sm'
                variant={chartType === 'composed' ? 'default' : 'ghost'}
                onClick={() => setChartType('composed')}
                className='h-8 w-8 p-0'
              >
                <BarChart3Icon className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </div>
        {/* Timeframe Selection */}
        <div className='flex items-center gap-2'>
          {TIMEFRAMES.map((tf) => (
            <Button
              key={tf.value}
              size='sm'
              variant={selectedTimeframe === tf.value ? 'default' : 'ghost'}
              onClick={() => setSelectedTimeframe(tf.value)}
              className='h-7 px-3 text-xs'
            >
              {tf.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Chart */}
      <div className='p-6'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={chartType}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{ height }}
          >
            <ResponsiveContainer width='100%' height='100%'>
              {renderChart()}
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
