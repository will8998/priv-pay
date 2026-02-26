'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

interface PointsStats {
  totalPointsIssued: number;
  activeEarners: number;
  pointsIssuedToday: number;
  topEarner: {
    wallet: string;
    points: number;
  };
}

interface TopEarner {
  rank: number;
  wallet: string;
  totalPoints: number;
  weeklyPoints: number;
  tier: string;
  flagged: boolean;
}

export default function PointsPage() {
  const [stats, setStats] = useState<PointsStats | null>(null);
  const [topEarners, setTopEarners] = useState<TopEarner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await adminFetch('/api/admin/points/stats');
        setStats(response.stats);
        setTopEarners(response.topEarners || []);
      } catch (error) {
        console.error('Failed to fetch points stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const truncateWallet = (wallet: string) => {
    return `${wallet.slice(0, 8)}...${wallet.slice(-8)}`;
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded-none w-48 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-none"></div>
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded-none"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Points Overview</h1>
        <p className="text-[#697386]">Monitor points distribution and top earners</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <div className="flex flex-col">
            <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider">Total Points Issued</span>
            <span className="text-2xl font-bold text-[#0A2540] font-[family-name:var(--font-mono)] tabular-nums">
              {stats?.totalPointsIssued?.toLocaleString() || '0'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <div className="flex flex-col">
            <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider">Active Earners</span>
            <span className="text-2xl font-bold text-[#0A2540] font-[family-name:var(--font-mono)] tabular-nums">
              {stats?.activeEarners?.toLocaleString() || '0'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <div className="flex flex-col">
            <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider">Points Issued Today</span>
            <span className="text-2xl font-bold text-[#0A2540] font-[family-name:var(--font-mono)] tabular-nums">
              {stats?.pointsIssuedToday?.toLocaleString() || '0'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <div className="flex flex-col">
            <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider">Top Earner</span>
            <span className="text-sm text-[#0A2540] font-mono">
              {stats?.topEarner ? truncateWallet(stats.topEarner.wallet) : 'N/A'}
            </span>
            <span className="text-lg font-bold text-[#0A2540] font-[family-name:var(--font-mono)] tabular-nums">
              {stats?.topEarner?.points?.toLocaleString() || '0'} pts
            </span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
        <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <a 
            href="/admin/points/adjust"
            className="bg-[#0A2540] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#0d3050] rounded-none"
          >
            Adjust Points
          </a>
          <a 
            href="/admin/points/config"
            className="border border-[#E3E8EE] text-[#0A2540] px-4 py-2 text-[13px] font-medium hover:bg-[#F6F9FC] rounded-none"
          >
            Points Config
          </a>
          <a 
            href="/admin/points/drops"
            className="border border-[#E3E8EE] text-[#0A2540] px-4 py-2 text-[13px] font-medium hover:bg-[#F6F9FC] rounded-none"
          >
            Weekly Drops
          </a>
        </div>
      </div>

      {/* Top Earners Table */}
      <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
        <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Top 10 Earners</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F6F9FC]">
              <tr>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                  Rank
                </th>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                  Wallet
                </th>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-right p-3">
                  Total Points
                </th>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-right p-3">
                  Weekly Points
                </th>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-center p-3">
                  Tier
                </th>
                <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-center p-3">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {topEarners.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center p-8 text-[#697386]">
                    No earners found
                  </td>
                </tr>
              ) : (
                topEarners.map((earner, index) => (
                  <tr key={earner.wallet} className="border-t border-[#E3E8EE]">
                    <td className="p-3">
                      <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540]">
                        #{earner.rank}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="font-mono text-sm text-[#0A2540]">
                        {truncateWallet(earner.wallet)}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540]">
                        {earner.totalPoints.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540]">
                        {earner.weeklyPoints.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-[13px] text-[#697386]">
                        {earner.tier}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      {earner.flagged ? (
                        <span className="bg-[#fee2e2] text-[#991b1b] px-2 py-1 rounded-none text-[11px] font-medium">
                          FLAGGED
                        </span>
                      ) : (
                        <span className="bg-[#d1fae5] text-[#065f46] px-2 py-1 rounded-none text-[11px] font-medium">
                          ACTIVE
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}