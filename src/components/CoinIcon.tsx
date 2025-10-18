"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/components/ui/cn";

function getBase(symbol: string) {
  // e.g., BTCUSDT -> BTC
  const m = symbol.match(/^[A-Z]+(?=USDT|BUSD|USDC|FDUSD|TUSD)/);
  return (m ? m[0] : symbol).toLowerCase();
}

export function CoinIcon({ symbol, className, size = 20 }: Readonly<{ symbol: string; className?: string; size?: number }>) {
  const base = getBase(symbol);
  const [err, setErr] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const src = `https://assets.coincap.io/assets/icons/${base}@2x.png`;
  
  // Show fallback if error occurred or if image failed to load after timeout
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (!imageLoaded && !err) {
        setErr(true);
      }
    }, 5000); // 5 second timeout
    
    return () => clearTimeout(timer);
  }, [imageLoaded, err]);
  
  if (err) {
    return (
      <div className={cn("grid place-items-center rounded-full bg-gray-100 text-[10px] font-semibold text-gray-600 border", className)} style={{ width: size, height: size }}>
        {base.slice(0, 3).toUpperCase()}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={`${symbol} icon`}
      width={size}
      height={size}
      className={cn("rounded-full", className)}
      onLoad={() => setImageLoaded(true)}
      onError={() => setErr(true)}
      unoptimized={true}
    />
  );
}


