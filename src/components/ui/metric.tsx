import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/ui/cn';
import { motion } from 'framer-motion';
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
import { AnimatedNumber } from './animated-number';

interface MetricProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  change?: number;
  changeType?: 'percentage' | 'absolute';
  trend?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
  prefix?: string;
  suffix?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gradient' | 'minimal';
  animated?: boolean;
}

const Metric = forwardRef<HTMLDivElement, MetricProps>(
  ({ 
    className,
    label,
    value,
    trend,
    icon,
    prefix = '',
    suffix = '',
    size = 'md',
    variant = 'default',
    animated = true,
    ...props 
  }, ref) => {
    const sizeClasses = {
      sm: {
        container: 'p-3',
        label: 'text-xs',
        value: 'text-lg font-semibold',
        change: 'text-xs',
        icon: 'h-3 w-3'
      },
      md: {
        container: 'p-4',
        label: 'text-sm',
        value: 'text-2xl font-bold',
        change: 'text-sm',
        icon: 'h-4 w-4'
      },
      lg: {
        container: 'p-6',
        label: 'text-base',
        value: 'text-3xl font-bold',
        change: 'text-base',
        icon: 'h-5 w-5'
      }
    };

    const variants = {
      default: 'bg-white border border-gray-200',
      gradient: 'bg-gradient-to-br from-white to-gray-50 border border-gray-200',
      minimal: 'bg-transparent'
    };


    const MetricContent = () => (
      <div
        className={cn(
          'rounded-xl transition-all duration-300',
          variants[variant],
          sizeClasses[size].container,
          'hover:shadow-md transform-gpu',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between mb-2">
          <span className={cn(
            'text-gray-600 font-medium',
            sizeClasses[size].label
          )}>
            {label}
          </span>
          {icon && (
            <div className="text-gray-500">
              {icon}
            </div>
          )}
        </div>
        
        <div className="flex items-baseline justify-between">
          <div className={cn(
            'text-gray-900',
            sizeClasses[size].value
          )}>
            {typeof value === 'number' ? (
              <AnimatedNumber 
                value={value}
                prefix={prefix}
                suffix={suffix}
                showFlash={animated}
                className=""
              />
            ) : (
              <span>{prefix}{value}{suffix}</span>
            )}
          </div>
        </div>
        
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            {trend === 'up' && <TrendingUpIcon className="h-3 w-3 text-green-500" />}
            {trend === 'down' && <TrendingDownIcon className="h-3 w-3 text-red-500" />}
            <span className={cn(
              'text-xs',
              trend === 'up' && 'text-green-600',
              trend === 'down' && 'text-red-600',
              trend === 'neutral' && 'text-gray-600'
            )}>
              {trend === 'up' && 'Trending up'}
              {trend === 'down' && 'Trending down'}
              {trend === 'neutral' && 'Stable'}
            </span>
          </div>
        )}
      </div>
    );

    return animated ? (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.02 }}
      >
        <MetricContent />
      </motion.div>
    ) : (
      <div ref={ref}>
        <MetricContent />
      </div>
    );
  }
);

Metric.displayName = 'Metric';

export { Metric };
export type { MetricProps };