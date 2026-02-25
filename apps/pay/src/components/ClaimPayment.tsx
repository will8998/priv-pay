'use client';

import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { ConnectWallet } from './ConnectWallet';
import { PaymentSuccess } from './PaymentSuccess';

interface ClaimPaymentProps {
  escrowAddress: string;
  claimSecret: string;
}

// TODO: Wire up @priv/sdk when client-side compatible
// Mock escrow data for MVP demonstration
function getMockEscrowData(escrowAddress: string) {
  return {
    amount: '10.000000',
    tokenSymbol: 'USDC',
    tokenMint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    expiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    creator: escrowAddress.slice(0, 8) + '...' + escrowAddress.slice(-4),
    status: 'active' as const,
  };
}

export function ClaimPayment({ escrowAddress, claimSecret }: ClaimPaymentProps) {
  const { connected, publicKey } = useWallet();
  const [isLoading, setIsLoading] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [txSignature, setTxSignature] = useState<string | null>(null);

  const escrowData = getMockEscrowData(escrowAddress);

  const handleClaim = async () => {
    // TODO: Wire up @priv/sdk when client-side compatible
    // In production, this would:
    // 1. Build claim transaction with SDK
    // 2. Send to relayer for gas sponsoring
    // 3. Wait for confirmation
    setIsLoading(true);

    // Mock delay to simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));

    setTxSignature('5xGz...mock...signature...ABC123');
    setClaimed(true);
    setIsLoading(false);
  };

  if (claimed && txSignature) {
    return <PaymentSuccess type="claimed" txSignature={txSignature} />;
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* Escrow Details Card */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 mb-6">
        <h2 className="text-2xl font-bold text-white mb-6">Payment Details</h2>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
            <span className="text-gray-400">Amount</span>
            <span className="text-2xl font-bold text-white">
              {escrowData.amount} {escrowData.tokenSymbol}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
            <span className="text-gray-400">Token</span>
            <span className="text-white font-mono text-sm">
              {escrowData.tokenMint.slice(0, 8)}...{escrowData.tokenMint.slice(-4)}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
            <span className="text-gray-400">Sender</span>
            <span className="text-white font-mono text-sm">{escrowData.creator}</span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
            <span className="text-gray-400">Expires</span>
            <span className="text-white">
              {new Date(escrowData.expiry).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-gray-400">Status</span>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Action Area */}
      {!connected ? (
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 text-center">
          <svg className="w-12 h-12 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
          <p className="text-gray-400 mb-6">
            Connect your Solana wallet to claim this payment.
          </p>
          <div className="flex justify-center">
            <ConnectWallet />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-1">Claiming to wallet</p>
            <p className="text-white font-mono text-sm truncate">
              {publicKey?.toBase58()}
            </p>
          </div>

          <button
            onClick={handleClaim}
            disabled={isLoading}
            className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Claiming Payment...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Claim Payment</span>
              </>
            )}
          </button>

          <p className="text-gray-500 text-xs text-center">
            Gas fees are sponsored by the PRIV relayer. No SOL needed.
          </p>
        </div>
      )}
    </div>
  );
}
