import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { ThemeProvider } from '@/components/ThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CryptoFlow - Advanced Market Dashboard',
  description:
    'Professional-grade cryptocurrency market analysis with real-time data, advanced charts, and portfolio tracking',
  keywords:
    'cryptocurrency, bitcoin, ethereum, trading, market data, portfolio, charts',
  authors: [{ name: 'CryptoFlow Team' }],
  openGraph: {
    title: 'CryptoFlow - Advanced Crypto Market Dashboard',
    description:
      'Professional-grade cryptocurrency market analysis with real-time data',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <ThemeProvider> */}
        <Providers>
          <div className='min-h-screen crypto-gradient'>{children}</div>
        </Providers>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
