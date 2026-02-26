'use client';

import { usePageContext } from './usePageContext';
import { useCommandPalette } from './CommandPalette';
import { useWallet } from './WalletProvider';
import { useBalance } from './useBalance';
import { HelpPopover } from './HelpPopover';
import { WalletPill } from './WalletPill';
import { useNetwork, NETWORK_CONFIG } from '@/lib/network-config';

export function TopBar() {
  const { title, section } = usePageContext();
  const { setOpen } = useCommandPalette();
  const { connected } = useWallet();
  const { sol, usdc, loading } = useBalance();
  const { network } = useNetwork();

  return (
    <div className="relative z-20 h-14 bg-white/60 backdrop-blur-xl border-b border-[rgba(0,0,0,0.12)] px-3 md:px-4 flex items-center justify-between shrink-0">
      {/* Left — Breadcrumb / Page Context */}
      <div className="flex items-center gap-1.5 min-w-0">
        {section ? (
          <>
            <span className="text-[13px] text-[#697386]">{section}</span>
            <svg className="w-3.5 h-3.5 text-[#C1C9D2] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            <span className="text-[13px] font-medium text-[#0A2540] truncate">{title}</span>
          </>
        ) : (
          <span className="text-[13px] font-medium text-[#0A2540]">{title}</span>
        )}
      </div>

      {/* Center — ⌘K Search Pill */}
      <button
        onClick={() => setOpen(true)}
        className="hidden sm:flex items-center gap-2 bg-[#F6F9FC] border border-[#E3E8EE] rounded-lg px-3 py-1.5 hover:bg-[#EDF2F7] hover:border-[rgba(0,0,0,0.12)] transition-all cursor-pointer"
      >
        <svg className="w-3.5 h-3.5 text-[#697386]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <span className="text-[12px] text-[#697386]">Search...</span>
        <span className="kbd">⌘K</span>
      </button>

      {/* Mobile Search Icon */}
      <button
        onClick={() => setOpen(true)}
        className="sm:hidden flex items-center justify-center w-8 h-8 min-h-[44px] min-w-[44px]"
      >
        <svg className="w-4 h-4 text-[#697386]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      </button>

      {/* Right — Stats + Help + Network + Wallet */}
      <div className="flex items-center gap-2">
        {/* Balance pills (only when connected) */}
        {connected && (
          <div className="hidden md:flex items-center gap-1.5">
            <div className="flex items-center gap-1 bg-[#F6F9FC] px-2 py-1 rounded-md">
              <span className="text-[11px] text-[#697386]">SOL</span>
              {loading ? (
                <div className="w-8 h-3 skeleton-shimmer rounded" />
              ) : (
                <span className="text-[12px] font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540] font-medium">
                  {sol !== null ? sol.toFixed(2) : '0.00'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 bg-[#F6F9FC] px-2 py-1 rounded-md">
              <span className="text-[11px] text-[#697386]">USDC</span>
              {loading ? (
                <div className="w-8 h-3 skeleton-shimmer rounded" />
              ) : (
                <span className="text-[12px] font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540] font-medium">
                  {usdc !== null ? usdc.toFixed(2) : '0.00'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Help */}
        <HelpPopover />

        {/* Network badge */}
        <div className={`px-2 py-0.5 text-[9px] font-semibold tracking-wide rounded-full hidden sm:block border ${NETWORK_CONFIG[network].badge.bgClass} ${NETWORK_CONFIG[network].badge.textClass} ${NETWORK_CONFIG[network].badge.borderClass}`}>
          {NETWORK_CONFIG[network].label}
        </div>

        {/* Wallet */}
        <WalletPill />
      </div>
    </div>
  );
}
