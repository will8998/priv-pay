'use client';

import { useState } from 'react';
import { useWallet, useConnection } from '@/components/WalletProvider';
import { PublicKey } from '@solana/web3.js';
import { PrivClient } from '@priv/sdk';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/errors';
import { generateMetaAddress, encodeMetaAddress } from '@priv/crypto';
import { CreatePaymentForm } from '@/components/CreatePaymentForm';
import { PaymentSuccess } from '@/components/PaymentSuccess';
import { PageHeader } from '@/components/PageHeader';
import { encryptAndStore } from '@/lib/payment-link-crypto';

export default function CreatePage() {
  const { connected, publicKey, signTransaction, signMessage } = useWallet();
  const { connection } = useConnection();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [createdAmount, setCreatedAmount] = useState<string>('');

  const handleSubmit = async (data: {
    amount: string;
    tokenMint: string;
    expiry: string;
  }) => {
    if (!publicKey || !signTransaction) {
      setError('Wallet not connected. Please connect using the sidebar.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const walletAdapter = {
        publicKey,
        signTransaction,
      };

      const privClient = new PrivClient(connection, walletAdapter);

      const { spendPubkey, viewPubkey } = generateMetaAddress();
      const recipientMetaAddress = encodeMetaAddress(spendPubkey, viewPubkey);

      const amount = BigInt(Math.floor(parseFloat(data.amount) * 1_000_000));
      const tokenMint = new PublicKey(data.tokenMint);
      const expirySeconds = parseInt(data.expiry) * 24 * 60 * 60;

      const result = await privClient.createPaymentLink({
        recipientMetaAddress,
        amount,
        tokenMint,
        expirySeconds,
      });

      // Record transaction in localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('priv_transactions') || '[]');
        existing.push({
          type: 'sent',
          amount: String(amount),
          tokenMint: data.tokenMint,
          txSignature: result.claimSecretHex ? 'pending' : '',
          escrowAddress: result.escrowAddress.toBase58(),
          timestamp: new Date().toISOString(),
          status: 'pending',
        });
        localStorage.setItem('priv_transactions', JSON.stringify(existing));
      } catch (e) {
        console.error('Failed to save transaction:', e);
      }

      // Persist payment link URL so user can copy/resend from history
      try {
        const paymentLinks = JSON.parse(localStorage.getItem('priv_payment_links') || '[]');
        paymentLinks.push({
          escrowAddress: result.escrowAddress.toBase58(),
          paymentUrl: `${window.location.origin}${result.paymentUrl}`,
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem('priv_payment_links', JSON.stringify(paymentLinks));
      } catch (e) {
        console.error('Failed to save payment link:', e);
      }

      // Encrypt and store on server (non-blocking, best-effort)
      // Falls back silently to localStorage-only for hardware wallets
      if (signMessage) {
        encryptAndStore({
          walletAddress: publicKey.toBase58(),
          escrowAddress: result.escrowAddress.toBase58(),
          paymentUrl: `${window.location.origin}${result.paymentUrl}`,
          signMessage,
        }).catch((err) => {
          console.warn('Failed to encrypt+store payment link (localStorage fallback active):', err);
        });
      }

      setPaymentUrl(`${window.location.origin}${result.paymentUrl}`);
      setCreatedAmount(data.amount);
      toast.success('Payment link created');
    } catch (err) {
      console.error('Failed to create payment:', err);
      setError(getErrorMessage(err));
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  if (paymentUrl) {
    return (
      <div className="px-4 py-4 md:px-6 md:py-6 max-w-2xl mx-auto animate-fade-in">
        <PageHeader title="Send Payment" description="Payment created successfully" />
        <div className="bg-[#F4F1EB] border border-[rgba(26,58,26,0.08)] rounded-none p-4 md:p-6">
          <PaymentSuccess type="created" paymentUrl={paymentUrl} amount={createdAmount} senderAddress={publicKey?.toBase58()} />
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 md:px-6 md:py-6 max-w-2xl mx-auto animate-fade-in">
      <PageHeader title="Send Payment" description="Generate a confidential payment link" />

      {!connected && (
        <div className="border-l-2 border-[#6BBF3B] bg-[#F4F1EB] px-4 py-3 mb-6">
          <p className="text-[#3D6B3D] text-sm">Connect your Solana wallet to create a confidential payment. Your wallet signs the transaction — we never store your keys.</p>
        </div>
      )}

      {error && (
        <div className="border-l-2 border-[#dc2626] bg-[#fef2f2] px-4 py-3 mb-6">
          <p className="text-[#dc2626] text-sm">{error}</p>
        </div>
      )}

      <div className="bg-[#F4F1EB] border border-[rgba(26,58,26,0.08)] rounded-none p-4 md:p-6">
        <CreatePaymentForm onSubmit={handleSubmit} isLoading={isLoading} disabled={!connected} />
      </div>
    </div>
  );
}
