'use client';

import { useState } from 'react';

interface PaymentSuccessProps {
  type: 'created' | 'claimed';
  paymentUrl?: string;
  txSignature?: string;
}

export function PaymentSuccess({ type, paymentUrl, txSignature }: PaymentSuccessProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!paymentUrl) return;
    try {
      await navigator.clipboard.writeText(paymentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = paymentUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const explorerUrl = txSignature
    ? `https://explorer.solana.com/tx/${txSignature}?cluster=devnet`
    : undefined;

  return (
    <div className="text-center py-8">
      {/* Success Icon */}
      <div className="mb-6 flex justify-center">
        <div className="w-20 h-20 bg-[#059669] flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h2 className="text-3xl font-semibold mb-2 text-[#0a0a0a] tracking-tight">
        {type === 'created' ? 'Payment Link Created!' : 'Payment Claimed!'}
      </h2>

      <p className="text-[#525252] mb-8">
        {type === 'created'
          ? 'Share this link with the recipient to receive payment.'
          : 'Tokens have been transferred to your wallet.'}
      </p>

      {/* Created: Show payment URL + copy */}
      {type === 'created' && paymentUrl && (
        <div className="border border-[#e5e5e5] bg-white p-6 max-w-lg mx-auto">
          <label className="block text-[11px] uppercase tracking-[0.15em] text-[#737373] font-medium mb-3 text-left">
            Payment Link
          </label>
          <div className="flex items-center gap-3">
            <input
              readOnly
              value={paymentUrl}
              className="flex-1 px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] text-[#0a0a0a] font-mono text-sm truncate"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-3 bg-[#059669] hover:bg-[#047857] text-white border border-[#059669] hover:border-[#047857] transition-colors whitespace-nowrap font-medium"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-[#737373] text-xs mt-3 text-left">
            Anyone with this link can claim the payment. Share it securely.
          </p>
        </div>
      )}

      {/* Claimed: Show transaction signature + explorer link */}
      {type === 'claimed' && txSignature && (
        <div className="border border-[#e5e5e5] bg-white p-6 max-w-lg mx-auto">
          <label className="block text-[11px] uppercase tracking-[0.15em] text-[#737373] font-medium mb-3 text-left">
            Transaction Signature
          </label>
          <p className="px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] text-[#0a0a0a] font-mono text-xs break-all text-left">
            {txSignature}
          </p>
          {explorerUrl && (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white border border-[#059669] hover:border-[#047857] transition-colors font-medium text-sm"
            >
              View on Solana Explorer
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
      )}

      {/* Back button */}
      <div className="mt-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[#525252] hover:text-[#0a0a0a] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </a>
      </div>
    </div>
  );

}