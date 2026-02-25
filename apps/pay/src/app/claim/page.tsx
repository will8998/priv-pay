'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ClaimPayment } from '@/components/ClaimPayment';
import Link from 'next/link';

function ClaimContent() {
  const searchParams = useSearchParams();
  const escrow = searchParams.get('escrow');
  const secret = searchParams.get('secret');

  if (!escrow || !secret) {
    return (
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
          <svg className="w-16 h-16 text-yellow-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <h2 className="text-2xl font-bold text-white mb-3">Missing Payment Info</h2>
          <p className="text-gray-400 mb-6">
            This page requires a valid payment link with escrow address and claim secret.
          </p>
          <div className="bg-gray-900 border border-gray-600 rounded-lg p-4 mb-6 text-left">
            <p className="text-gray-300 text-sm font-mono">
              /claim?escrow=&lt;address&gt;&amp;secret=&lt;secret&gt;
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return <ClaimPayment escrowAddress={escrow} claimSecret={secret} />;
}

function ClaimLoading() {
  return (
    <div className="max-w-lg mx-auto text-center py-12">
      <div className="animate-spin h-8 w-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
      <p className="text-gray-400">Loading payment details...</p>
    </div>
  );
}

export default function ClaimPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Claim Payment
        </h1>
        <p className="text-gray-400 text-lg">
          Claim a private payment to your wallet.
        </p>
      </div>

      <Suspense fallback={<ClaimLoading />}>
        <ClaimContent />
      </Suspense>
    </div>
  );
}
