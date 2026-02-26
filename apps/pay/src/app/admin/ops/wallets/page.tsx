'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';
import { useAdminNetwork, getExplorerUrl } from '@/lib/admin-network';
import { toast } from 'sonner';

interface WalletInfo {
  label: string;
  address: string;
  solBalance: number;
  lamports: number;
  usdcBalance?: number;
  error?: string;
}

interface WalletsData {
  wallets: WalletInfo[];
}

export default function WalletsPage() {
  const { network } = useAdminNetwork();
  const [data, setData] = useState<WalletsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [customAddress, setCustomAddress] = useState('');
  const [checking, setChecking] = useState(false);

  const fetchData = async () => {
    try {
      const result = await adminFetch(`/api/admin/ops/wallets?network=${network}`);
      setData(result);
    } catch (error) {
      console.error('Failed to fetch wallets data:', error);
      toast.error('Failed to fetch wallets data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [network]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const truncateAddress = (address: string) => {
    if (!address) return 'N/A';
    return `${address.slice(0, 12)}...${address.slice(-12)}`;
  };

  const handleCheckCustomWallet = async () => {
    if (!customAddress.trim()) {
      toast.error('Please enter a wallet address');
      return;
    }

    if (customAddress.length < 32 || customAddress.length > 44) {
      toast.error('Invalid Solana address format');
      return;
    }

    setChecking(true);
    try {
      const result = await adminFetch(`/api/admin/ops/wallets?addresses=${encodeURIComponent(customAddress.trim())}&network=${network}`);

      if (result.wallets && result.wallets.length > 0) {
        setData(prev => {
          const existing = prev?.wallets || [];
          const newWallets = result.wallets.filter(
            (w: WalletInfo) => !existing.find(e => e.address === w.address)
          );
          return { wallets: [...existing, ...newWallets] };
        });
        toast.success('Wallet checked successfully');
      }
      setCustomAddress('');
    } catch (error) {
      console.error('Failed to check custom wallet:', error);
      toast.error('Failed to check wallet balance');
    } finally {
      setChecking(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheckCustomWallet();
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6">
        <div className="animate-pulse">
          <div className="mb-6">
            <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
            <div className="h-5 bg-gray-200 rounded w-96"></div>
          </div>
          <div className="mb-6">
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Wallet Monitor</h1>
          <p className="text-[#697386]">Track wallet balances across the protocol</p>
        </div>
        <button
          onClick={() => { setLoading(true); fetchData(); }}
          className="bg-[#0A2540] text-white px-4 py-2 hover:bg-[#0d3050] transition-colors min-h-[44px]"
        >
          Refresh
        </button>
      </div>

      {/* Custom Wallet Check */}
      <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
        <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Check Custom Wallet</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={customAddress}
            onChange={(e) => setCustomAddress(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter wallet address (e.g., 9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM)"
            className="flex-1 px-4 py-2 border border-[#E3E8EF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540]/20 focus:border-[#0A2540] font-mono text-sm min-h-[44px] text-[16px]"
          />
          <button
            onClick={handleCheckCustomWallet}
            disabled={checking}
            className="bg-[#0A2540] text-white px-6 py-2 hover:bg-[#0d3050] transition-colors disabled:opacity-50 whitespace-nowrap min-h-[44px] w-full sm:w-auto"
          >
            {checking ? 'Checking...' : 'Check'}
          </button>
        </div>
      </div>

      {/* Wallets List */}
      <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E3E8EF]">
          <h3 className="text-lg font-semibold text-[#0A2540]">Wallet Balances</h3>
        </div>

        {data?.wallets && data.wallets.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F6F9FC]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#697386] uppercase tracking-wider">
                    Label
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#697386] uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-[#697386] uppercase tracking-wider">
                    SOL Balance
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-[#697386] uppercase tracking-wider">
                    USDC Balance
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-[#697386] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8EF]">
                {data.wallets.map((wallet) => (
                  <tr key={wallet.address} className="hover:bg-[#F6F9FC]">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-[#0A2540]">
                        {wallet.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <code className="font-mono text-sm text-[#0A2540] bg-[#F6F9FC] px-2 py-1 rounded">
                          {truncateAddress(wallet.address)}
                        </code>
                        <button
                          onClick={() => copyToClipboard(wallet.address)}
                          className="p-1 hover:bg-[#E3E8EF] rounded transition-colors"
                          title="Copy Address"
                        >
                          <svg className="w-4 h-4 text-[#697386]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-mono text-sm font-medium ${
                        wallet.solBalance < 0.1 ? 'text-[#EF4444]' : 'text-[#0A2540]'
                      }`}>
                        {wallet.solBalance.toFixed(6)} SOL
                      </span>
                      {wallet.solBalance < 0.1 && (
                        <p className="text-xs text-[#EF4444] mt-1">Low balance</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm text-[#0A2540]">
                        {wallet.usdcBalance?.toFixed(2) || '0.00'} USDC
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <a
                        href={getExplorerUrl('address', wallet.address, network)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[#059669] hover:text-[#047857] font-medium transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Explorer
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <svg className="w-12 h-12 text-[#697386] mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <h3 className="text-lg font-medium text-[#0A2540] mb-2">No Wallets Found</h3>
            <p className="text-[#697386]">No wallet data is currently available. Use the form above to check a custom wallet.</p>
          </div>
        )}
      </div>
    </div>
  );
}