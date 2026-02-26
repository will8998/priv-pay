'use client';

import { useAdminNetwork, type SolanaCluster } from '@/lib/admin-network';

const CLUSTERS: { value: SolanaCluster; label: string; color: string }[] = [
  { value: 'devnet', label: 'Devnet', color: '#059669' },
  { value: 'testnet', label: 'Testnet', color: '#F59E0B' },
  { value: 'mainnet-beta', label: 'Mainnet', color: '#EF4444' },
];

export function NetworkSelector() {
  const { network, setNetwork } = useAdminNetwork();

  return (
    <div className="flex items-center gap-1 bg-[#F6F9FC] border border-[#E3E8EF] rounded-lg p-1">
      {CLUSTERS.map((cluster) => {
        const isActive = network === cluster.value;
        return (
          <button
            key={cluster.value}
            onClick={() => setNetwork(cluster.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? 'bg-white shadow-sm text-[#0A2540] rounded-md'
                : 'text-[#697386] hover:text-[#0A2540]'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: isActive ? cluster.color : '#D1D5DB' }}
            />
            {cluster.label}
          </button>
        );
      })}
    </div>
  );
}
