"use client";

import { useMarketData } from "@/hooks/useMarketData";
import { useSettings } from "@/components/SettingsProvider";

export function GlobalStats() {
  const { totals } = useMarketData();
  const { currency, rates } = useSettings();
  const rate = rates[currency];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="flex flex-col gap-2 rounded-xl border border-black/[.06] p-4">
        <div className="text-sm text-gray-500">Total Quote Volume</div>
        <div className="text-xl font-semibold text-blue-600">{Math.round(totals.totalQuoteVolume * rate).toLocaleString()} {currency}</div>
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-black/[.06] p-4">
        <div className="text-sm text-gray-500">BTC Dominance (by quote vol)</div>
        <div className="text-xl font-semibold text-orange-600">{totals.btcDominance.toFixed(2)}%</div>
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-black/[.06] p-4">
        <div className="text-sm text-gray-500">Markets Tracked</div>
        <div className="text-xl font-semibold text-green-600">Spot (USDT pairs)</div>
      </div>
    </div>
  );
}


