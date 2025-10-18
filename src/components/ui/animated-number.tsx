'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
  showFlash?: boolean;
}

export function AnimatedNumber({ 
  value, 
  decimals = 0, 
  prefix = '', 
  suffix = '', 
  className = '',
  showFlash = true
}: AnimatedNumberProps) {
  const [isIncreasing, setIsIncreasing] = useState<boolean | null>(null);
  const [shouldFlash, setShouldFlash] = useState(false);
  const prevValueRef = useRef(value);

  const spring = useSpring(value, { 
    stiffness: 100, 
    damping: 30,
    mass: 1
  });

  const animatedValue = useTransform(spring, (latest) => {
    const formatted = latest.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return formatted;
  });

  useEffect(() => {
    if (prevValueRef.current !== value) {
      const wasIncreasing = value > prevValueRef.current;
      setIsIncreasing(wasIncreasing);
      
      if (showFlash) {
        setShouldFlash(true);
        setTimeout(() => setShouldFlash(false), 600);
      }
      
      prevValueRef.current = value;
    }
    spring.set(value);
  }, [value, spring, showFlash]);

  const flashClass = shouldFlash 
    ? isIncreasing 
      ? 'price-flash-green' 
      : 'price-flash-red'
    : '';

  return (
    <motion.span 
      className={`${className} ${flashClass} transition-all duration-200`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {prefix}
      <motion.span>{animatedValue}</motion.span>
      {suffix}
    </motion.span>
  );
}

interface AnimatedPercentageProps {
  value: number;
  className?: string;
  showSign?: boolean;
  showFlash?: boolean;
}

export function AnimatedPercentage({ 
  value, 
  className = '',
  showSign = true,
  showFlash = true
}: AnimatedPercentageProps) {
  const [shouldFlash, setShouldFlash] = useState(false);
  const prevValueRef = useRef(value);
  const isPositive = value >= 0;

  const spring = useSpring(value, { 
    stiffness: 120, 
    damping: 25,
    mass: 0.8
  });

  const animatedValue = useTransform(spring, (latest) => {
    return latest.toFixed(2);
  });

  useEffect(() => {
    if (prevValueRef.current !== value && showFlash) {
      setShouldFlash(true);
      setTimeout(() => setShouldFlash(false), 600);
      prevValueRef.current = value;
    }
    spring.set(value);
  }, [value, spring, showFlash]);

  const colorClass = isPositive ? 'text-green-600' : 'text-red-600';
  const flashClass = shouldFlash 
    ? isPositive 
      ? 'price-flash-green' 
      : 'price-flash-red'
    : '';

  return (
    <motion.span 
      className={`${className} ${colorClass} ${flashClass} font-medium transition-all duration-200`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {showSign && (isPositive ? '+' : '')}
      <motion.span>{animatedValue}</motion.span>%
    </motion.span>
  );
}