'use client';

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export function ConnectWallet() {
  return (
    <WalletMultiButton 
      className="!bg-[#059669] hover:!bg-[#047857] !border-[#059669] hover:!border-[#047857] !text-white !font-medium !px-6 !py-3 !rounded-none !transition-colors !duration-200"
    />
  );
}