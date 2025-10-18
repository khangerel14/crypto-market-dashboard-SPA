'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SettingsProvider } from '@/components/SettingsProvider';
import { I18nProvider } from '@/components/I18nProvider';
import * as React from 'react';

export function Providers({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [queryClient] = React.useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <I18nProvider>{children}</I18nProvider>
      </SettingsProvider>
    </QueryClientProvider>
  );
}
