import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import { WalletContextProvider } from '@/components/WalletProvider';
import { NetworkProvider } from '@/lib/network-config';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { CommandPaletteProvider, CommandPalette } from '@/components/CommandPalette';
import { Toaster } from 'sonner';
import './globals.css';
import { UnicornBackground } from '@/components/UnicornBackground';
import { BottomTabBar } from '@/components/BottomTabBar';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PRIV — Confidential Payments',
  description: 'Send and receive confidential payments on Solana with stealth addresses. Zero traceability, instant settlement.',
  metadataBase: new URL('https://app.priv.ing'),
  openGraph: {
    title: 'PRIV — Confidential Payments',
    description: 'Send and receive confidential payments on Solana with stealth addresses. Zero traceability, instant settlement.',
    url: 'https://app.priv.ing',
    siteName: 'PRIV',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRIV — Confidential Payments',
    description: 'Send and receive confidential payments on Solana with stealth addresses.',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-transparent text-[#0A2540] font-[family-name:var(--font-sans)] antialiased">
        <UnicornBackground />
        <WalletContextProvider>
          <NetworkProvider>
            <div className="relative z-10 flex h-dvh overflow-hidden">
              <Sidebar />
              <Toaster
                position="top-center"
                richColors
                toastOptions={{
                  className: 'font-[family-name:var(--font-sans)]',
                }}
              />
              <CommandPaletteProvider>
                <div className="flex-1 flex flex-col overflow-hidden">
                  <TopBar />
                  <main className="flex-1 overflow-y-auto bg-white/40 backdrop-blur-md pb-20 md:pb-0">
                    {children}
                  </main>
                </div>
                <CommandPalette />
              </CommandPaletteProvider>
              <BottomTabBar />
            </div>
          </NetworkProvider>
        </WalletContextProvider>
      </body>
    </html>
  );
}
