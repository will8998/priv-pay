import Link from 'next/link';
import { ConnectWallet } from '@/components/ConnectWallet';

export default function PayHome() {
  return (
    <div className="bg-white text-[#0a0a0a] min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-semibold text-[#0a0a0a] tracking-tight mb-4">
            Private Payments
          </h1>
          <p className="text-[#525252] text-lg leading-relaxed max-w-lg mx-auto mb-12">
            Send and receive crypto payments with complete anonymity on Solana.
          </p>
          <div className="flex justify-center">
            <ConnectWallet />
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Create Payment Card */}
          <Link href="/create" className="group block">
            <div className="border border-[#e5e5e5] bg-white p-8 hover:border-[#0a0a0a] transition-colors duration-200">
              <div className="w-12 h-12 bg-[#059669] flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3 tracking-tight">
                Create Payment
              </h3>
              <p className="text-[#525252] leading-relaxed mb-6">
                Generate a private payment link and share it securely. Perfect for invoicing or requesting payments.
              </p>
              <div className="flex items-center text-[#059669] font-medium">
                Get Started
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Claim Payment Card */}
          <Link href="/claim" className="group block">
            <div className="border border-[#e5e5e5] bg-white p-8 hover:border-[#0a0a0a] transition-colors duration-200">
              <div className="w-12 h-12 bg-[#059669] flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3 tracking-tight">
                Claim Payment
              </h3>
              <p className="text-[#525252] leading-relaxed mb-6">
                Have a payment link? Claim your crypto payment instantly and securely to your wallet.
              </p>
              <div className="flex items-center text-[#059669] font-medium">
                Claim Now
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
