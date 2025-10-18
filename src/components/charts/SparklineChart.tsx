'use client';

import { useRef, useEffect, useMemo } from 'react';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

interface SparklineChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  positive?: boolean;
  className?: string;
}

export function SparklineChart({
  data,
  width = 120,
  height = 40,
  color,
  positive = true,
  className = '',
}: SparklineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  // Capture initial values and never change them
  const initialData = useMemo(() => data, []);
  const initialColor = useMemo(() => color, []);
  const initialPositive = useMemo(() => positive, []);
  const initialHeight = useMemo(() => height, []);

  useEffect(() => {
    if (!canvasRef.current || initialData.length === 0) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const gradientColor =
      initialColor || (initialPositive ? '#10b981' : '#ef4444');
    const gradient = ctx.createLinearGradient(0, 0, 0, initialHeight);
    gradient.addColorStop(0, `${gradientColor}40`);
    gradient.addColorStop(1, `${gradientColor}00`);

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: initialData.map((_, i) => i),
        datasets: [
          {
            data: initialData,
            borderColor: gradientColor,
            backgroundColor: gradient,
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 0,
          },
        ],
      },
      options: {
        responsive: false,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: false,
          },
        },
        scales: {
          x: {
            display: false,
            grid: {
              display: false,
            },
          },
          y: {
            display: false,
            grid: {
              display: false,
            },
          },
        },
        elements: {
          line: {
            tension: 0.4,
          },
        },
        animation: {
          duration: 300,
          easing: 'easeInOutQuart',
        },
      },
    };

    chartRef.current = new Chart(ctx, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [initialData, initialColor, initialPositive, initialHeight]); // Only depends on initial values

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    </div>
  );
}
