'use client';

import { useEffect } from 'react';
import { useSettingsStore } from '@/stores/useSettingsStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { language } = useSettingsStore();

  useEffect(() => {
    // Apply language attribute
    document.documentElement.lang = language;
  }, [language]);

  return <>{children}</>;
}
