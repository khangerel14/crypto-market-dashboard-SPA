"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { CoinIcon } from "@/components/CoinIcon";
import { useSettings } from "@/components/SettingsProvider";
import axios from "axios";
import { StarIcon, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { cn } from "./ui/cn";

type Kline = [number, string, string, string, string]; 

async function fetchKlines(symbol: string): Promise<Kline[]> {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1m&limit=60`;
  const { data } = await axios.get(url, { timeout: 15000 });
  const arr: unknown = data;
  if (!Array.isArray(arr)) return [];
  return (arr as ReadonlyArray<ReadonlyArray<unknown>>).map((d) => [
    Number(d[0] as number),
    String(d[1] ?? "0"),
    String(d[2] ?? "0"),
    String(d[3] ?? "0"),
    String(d[4] ?? "0"),
  ]);
}

type SparkLineProps = Readonly<{ 
  points: number[]; 
  width?: number;
  height?: number;
  stroke?: string }>

function Sparkline({ points, width = 400, height = 120, stroke = "#5b8cfe" }: SparkLineProps) {
  if (points.length === 0) return null;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = Math.max(1e-9, max - min);
  const stepX = width / (points.length - 1);
  const d = points
    .map((p, i) => {
      const x = i * stepX;
      const y = height - ((p - min) / range) * height;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={d} fill="none" stroke={stroke} strokeWidth={2} />
    </svg>
  );
}

export function CoinDetailModal({ symbol, open, onOpenChange }: Readonly<{ symbol: string | null; open: boolean; onOpenChange: (v: boolean) => void }>) {
  const { currency, rates, favorites, toggleFavorite } = useSettings();
  const [klines, setKlines] = useState<Kline[]>([]);
  const last = klines.length ? Number(klines[klines.length - 1][4]) : 0;
  const high = Math.max(...klines.map((k) => Number(k[2]||0)));
  const low = Math.min(...klines.map((k) => Number(k[3]||0)));
  const rate = rates[currency];

  useEffect(() => {
    if (!open || !symbol) return;
    fetchKlines(symbol).then(setKlines).catch(() => setKlines([]));
  }, [open, symbol]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl shadow-2xl p-0 bg-white border-0 max-w-3xl">
        <div className="relative p-6">
          <DialogClose asChild>
            <Button variant={"ghost"} className="absolute right-4 top-4 rounded-full hover:bg-black/10 p-1">
              <X className="h-5 w-5 text-gray-300" />
            </Button>
          </DialogClose>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-4 text-xl font-bold text-black">
              {symbol && <CoinIcon symbol={symbol} />} {symbol?.replace("USDT", " / USDT")}
              {symbol && (
                <Button
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3 text-xs",
                    favorites.has(symbol)
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-100 text-black"
                  )}
                  onClick={() => toggleFavorite(symbol)}
                  aria-label="Toggle favorite"
                >
                  {favorites.has(symbol) ? (
                    <StarIcon size={13} fill="currentColor" />
                  ) : (
                    <StarIcon size={13} /> 
                  )}
                  {favorites.has(symbol) ? "Favorited" : "Add to favorites"}
                </Button>
              )}
            </DialogTitle>
            <DialogDescription className="text-base font-medium text-gray-400">Past 60 minutes, live updates every tick.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 mt-2">
            <div className="rounded-lg bg-white p-2 border border-black/[.06] flex items-center justify-center">
              <Sparkline points={klines.map((k) => Number(k[4]))} />
            </div>
            <div className="flex flex-row gap-4 justify-center">
              <div className="rounded px-3 py-2 bg-blue-50 text-blue-700 text-xs font-semibold text-center min-w-[90px]">
                <div>Last Price</div>
                <div className="text-base font-bold">{(last * rate).toLocaleString()}</div>
              </div>
              <div className="rounded px-3 py-2 bg-green-50 text-green-700 text-xs font-semibold text-center min-w-[90px]">
                <div>24h High</div>
                <div className="text-base font-bold">{(high * rate).toLocaleString()}</div>
              </div>
              <div className="rounded px-3 py-2 bg-red-50 text-red-700 text-xs font-semibold text-center min-w-[90px]">
                <div>24h Low</div>
                <div className="text-base font-bold">{(low * rate).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


