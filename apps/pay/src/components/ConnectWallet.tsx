'use client';

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export function ConnectWallet() {
  return (
    <WalletMultiButton 
      className="!bg-purple-600 hover:!bg-purple-700 !border-purple-500 !text-white !font-medium !px-6 !py-3 !rounded-lg !transition-all !duration-200 !shadow-lg hover:!shadow-xl"
    />
  );
}