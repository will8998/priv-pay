import type { Metadata } from 'next';
import { WalletContextProvider } from '@/components/WalletProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'PRIV - Private Payments',
  description: 'Create and claim private payment links on Solana',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#0a0a0a] min-h-screen font-sans">
        <WalletContextProvider>
          <div className="flex flex-col min-h-screen">
            <header className="border-b border-[#e5e5e5] bg-white sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <h1 className="text-[#0a0a0a] font-semibold text-xl tracking-tight">
                  PRIV
                </h1>
              </div>
            </header>
            <main className="flex-1">
              {children}
            </main>
            <footer className="border-t border-[#e5e5e5] bg-white">
              <div className="container mx-auto px-4 py-6 text-center text-[#737373] text-sm">
                <p>Private payments on Solana</p>
              </div>
            </footer>
          </div>
        </WalletContextProvider>
      </body>
    </html>
  );
}
