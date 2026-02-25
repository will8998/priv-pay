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
    <html lang="en" className="dark">
      <body className="bg-gray-900 text-white min-h-screen font-mono">
        <WalletContextProvider>
          <div className="flex flex-col min-h-screen">
            <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  PRIV
                </h1>
              </div>
            </header>
            <main className="flex-1">
              {children}
            </main>
            <footer className="border-t border-gray-800 bg-gray-900/50 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-6 text-center text-gray-400 text-sm">
                <p>Private payments on Solana</p>
              </div>
            </footer>
          </div>
        </WalletContextProvider>
      </body>
    </html>
  );
}
