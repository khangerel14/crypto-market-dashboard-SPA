"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

type Currency = "USD" | "EUR" | "MNT";

type SettingsState = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  favorites: Set<string>;
  toggleFavorite: (symbol: string) => void;
  rates: Record<Currency, number>; 
};

const defaultRates: Record<Currency, number> = { USD: 1, EUR: 0.92, MNT: 3450 };

const Ctx = createContext<SettingsState | undefined>(undefined);

export function SettingsProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [currency, setCurrency] = useState<Currency>(() => {
    if (typeof window === "undefined") return "USD";
    return (localStorage.getItem("cm.currency") as Currency) || "USD";
  });
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    const raw = localStorage.getItem("cm.favorites");
    return new Set(raw ? JSON.parse(raw) : []);
  });

  useEffect(() => {
    localStorage.setItem("cm.currency", currency);
  }, [currency]);
  useEffect(() => {
    localStorage.setItem("cm.favorites", JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  const toggleFavorite = (s: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s); else next.add(s);
      return next;
    });
  };

  const value = useMemo<SettingsState>(() => ({
    currency,
    setCurrency,
    favorites,
    toggleFavorite,
    rates: defaultRates,
  }), [currency, favorites]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("SettingsProvider missing");
  return ctx;
}


