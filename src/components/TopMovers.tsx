"use client";

import { useMarketData } from "@/hooks/useMarketData";
import { CoinIcon } from "@/components/CoinIcon";

export function TopMovers() {
  const { topGainers, topLosers } = useMarketData();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-black/[.06] bg-gradient-to-br from-green-50 to-emerald-50 p-4">
        <h3 className="mb-3 font-semibold text-green-800">Top Gainers</h3>
        <ul className="space-y-2 text-sm">
          {topGainers.map((r) => (
            <li key={r.symbol} className="flex items-center justify-between rounded-lg bg-white/50 p-2">
              <span className="flex items-center gap-2"><CoinIcon symbol={r.symbol} size={16} /> {r.symbol.replace("USDT", "")}</span>
              <span className="font-semibold text-[#16a34a]">+{r.changePct.toFixed(2)}%</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-black/[.06] bg-gradient-to-br from-red-50 to-rose-50 p-4">
        <h3 className="mb-3 font-semibold text-red-800">Top Losers</h3>
        <ul className="space-y-2 text-sm">
          {topLosers.map((r) => (
            <li key={r.symbol} className="flex items-center justify-between rounded-lg bg-white/50 p-2">
              <span className="flex items-center gap-2 text-muted-foreground"><CoinIcon symbol={r.symbol} size={16} /> {r.symbol.replace("USDT", "")}</span>
              <span className="font-semibold text-[#ef4444]">{r.changePct.toFixed(2)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


