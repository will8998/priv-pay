'use client';

import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { CreatePaymentForm } from '@/components/CreatePaymentForm';
import { PaymentSuccess } from '@/components/PaymentSuccess';
import { ConnectWallet } from '@/components/ConnectWallet';

// TODO: Wire up @priv/sdk when client-side compatible
// In production, this would build real transactions
function generateMockPaymentUrl(): string {
  const randomId = Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  return `https://pay.priv.so/claim?escrow=${randomId}&secret=${randomId}`;
}

export default function CreatePage() {
  const { connected } = useWallet();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);

  const handleSubmit = async (data: {
    recipientMetaAddress: string;
    amount: string;
    tokenMint: string;
    expiry: string;
  }) => {
    // TODO: Wire up @priv/sdk when client-side compatible
    // In production, this would:
    // 1. Derive stealth address from recipient meta-address
    // 2. Create escrow via SDK
    // 3. Generate payment link with claim secret
    setIsLoading(true);

    // Mock delay to simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));

    const url = generateMockPaymentUrl();
    setPaymentUrl(url);
    setIsLoading(false);
  };

  if (paymentUrl) {
    return (
      <div className="container mx-auto px-4 py-12">
        <PaymentSuccess type="created" paymentUrl={paymentUrl} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Create Payment
          </h1>
          <p className="text-gray-400 text-lg">
            Generate a private payment link to share with the recipient.
          </p>
        </div>

        {!connected ? (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 text-center">
            <svg className="w-12 h-12 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
            <p className="text-gray-400 mb-6">
              Connect your Solana wallet to create a payment link.
            </p>
            <div className="flex justify-center">
              <ConnectWallet />
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8">
            <CreatePaymentForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        )}

        {/* Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Payment links use stealth addresses — the recipient&apos;s identity stays private.
          </p>
        </div>
      </div>
    </div>
  );
}
