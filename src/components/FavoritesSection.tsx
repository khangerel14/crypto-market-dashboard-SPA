"use client";

import { useSettings } from "@/components/SettingsProvider";
import { useMarketData } from "@/hooks/useMarketData";
import { CoinIcon } from "@/components/CoinIcon";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export function FavoritesSection() {
  const { favorites, toggleFavorite } = useSettings();
  const { rows } = useMarketData();
  const favoriteRows = rows.filter((r) => favorites.has(r.symbol));

  if (favoriteRows.length === 0) {
    return (
      <div className="rounded-xl border border-black/[.06] p-4">
        <h3 className="mb-3 font-semibold">Favorites</h3>
        <p className="text-sm text-foreground/70">No favorites yet. Click the star icon next to any coin to add it here.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-black/[.06] p-4">
      <h3 className="mb-3 font-semibold">Favorites</h3>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {favoriteRows.map((r) => {
          const positive = r.changePct >= 0;
          return (
            <div key={r.symbol} className="flex items-center justify-between rounded-lg border border-black/[.06] p-3">
              <div className="flex items-center gap-2">
                <CoinIcon symbol={r.symbol} size={16} />
                <span className="text-sm font-medium">{r.symbol.replace("USDT", "")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${positive ? "text-[#16a34a]" : "text-[#ef4444]"}`}>
                  {positive ? "+" : ""}{r.changePct.toFixed(2)}%
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleFavorite(r.symbol)}
                  className="h-6 w-6"
                >
                  <Star className="h-3 w-3 fill-current" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
