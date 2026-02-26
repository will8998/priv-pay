'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

interface WalletInfo {
  wallet: string;
  totalPoints: number;
  tier: string;
  flagged: boolean;
}

interface PointsHistory {
  id: string;
  type: string;
  points: number;
  reason: string;
  timestamp: string;
  adminUser: string;
}

export default function AdjustPointsPage() {
  const [searchWallet, setSearchWallet] = useState('');
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [pointsHistory, setPointsHistory] = useState<PointsHistory[]>([]);
  const [adjustmentAmount, setAdjustmentAmount] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSearch = async () => {
    if (!searchWallet.trim()) return;
    
    setLoading(true);
    setFeedback(null);
    
    try {
      const response = await adminFetch(`/api/admin/points/wallet/${searchWallet}`);
      setWalletInfo(response.wallet);
      setPointsHistory(response.history || []);
    } catch (error) {
      console.error('Failed to fetch wallet info:', error);
      setFeedback({ type: 'error', message: 'Failed to fetch wallet information' });
      setWalletInfo(null);
      setPointsHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustment = async () => {
    if (!walletInfo || !adjustmentAmount || !reason.trim()) return;
    
    const points = parseInt(adjustmentAmount);
    if (isNaN(points) || points === 0) {
      setFeedback({ type: 'error', message: 'Please enter a valid non-zero point amount' });
      return;
    }
    
    setSubmitting(true);
    setFeedback(null);
    
    try {
      await adminFetch('/api/admin/points/adjust', {
        method: 'POST',
        body: JSON.stringify({
          walletAddress: walletInfo.wallet,
          points: points,
          reason: reason.trim()
        })
      });
      
      setFeedback({ 
        type: 'success', 
        message: `Successfully ${points > 0 ? 'added' : 'deducted'} ${Math.abs(points)} points ${points > 0 ? 'to' : 'from'} wallet` 
      });
      
      // Reset form
      setAdjustmentAmount('');
      setReason('');
      
      // Refresh wallet info
      handleSearch();
    } catch (error) {
      console.error('Failed to adjust points:', error);
      setFeedback({ type: 'error', message: 'Failed to adjust points. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const truncateWallet = (wallet: string) => {
    return `${wallet.slice(0, 8)}...${wallet.slice(-8)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Adjust Points</h1>
        <p className="text-[#697386]">Manually adjust points for specific wallets</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
        <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Search Wallet</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter wallet address..."
            value={searchWallet}
            onChange={(e) => setSearchWallet(e.target.value)}
            className="flex-1 border border-[#E3E8EE] rounded-none px-3 py-2 text-[13px] focus:outline-none focus:border-[#0A2540]"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={loading || !searchWallet.trim()}
            className="bg-[#0A2540] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#0d3050] rounded-none disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Wallet Info */}
      {walletInfo && (
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Wallet Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-1">Wallet</span>
              <span className="font-mono text-sm text-[#0A2540]">{truncateWallet(walletInfo.wallet)}</span>
            </div>
            <div>
              <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-1">Total Points</span>
              <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540] font-bold">
                {walletInfo.totalPoints.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-1">Tier</span>
              <span className="text-[#0A2540]">{walletInfo.tier}</span>
            </div>
            <div>
              <span className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-1">Status</span>
              {walletInfo.flagged ? (
                <span className="bg-[#fee2e2] text-[#991b1b] px-2 py-1 rounded-none text-[11px] font-medium">
                  FLAGGED
                </span>
              ) : (
                <span className="bg-[#d1fae5] text-[#065f46] px-2 py-1 rounded-none text-[11px] font-medium">
                  ACTIVE
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Adjustment Form */}
      {walletInfo && (
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Point Adjustment</h3>
          
          {feedback && (
            <div className={`p-3 mb-4 rounded-none text-[13px] ${
              feedback.type === 'success' 
                ? 'bg-[#d1fae5] text-[#065f46] border border-[#a7f3d0]' 
                : 'bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]'
            }`}>
              {feedback.message}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-2">
                Amount (can be negative)
              </label>
              <input
                type="number"
                placeholder="e.g. 1000 or -500"
                value={adjustmentAmount}
                onChange={(e) => setAdjustmentAmount(e.target.value)}
                className="w-full border border-[#E3E8EE] rounded-none px-3 py-2 text-[13px] focus:outline-none focus:border-[#0A2540]"
              />
            </div>
            <div>
              <label className="text-[#697386] text-[11px] font-medium uppercase tracking-wider block mb-2">
                Reason
              </label>
              <textarea
                placeholder="Explain why this adjustment is being made..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                className="w-full border border-[#E3E8EE] rounded-none px-3 py-2 text-[13px] focus:outline-none focus:border-[#0A2540] resize-none"
              />
            </div>
          </div>
          
          <button
            onClick={handleAdjustment}
            disabled={submitting || !adjustmentAmount || !reason.trim()}
            className="bg-[#0A2540] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#0d3050] rounded-none disabled:opacity-50"
          >
            {submitting ? 'Adjusting...' : 'Apply Adjustment'}
          </button>
        </div>
      )}

      {/* Recent Admin Adjustments */}
      {walletInfo && pointsHistory.length > 0 && (
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">Recent Admin Adjustments</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F6F9FC]">
                <tr>
                  <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                    Date
                  </th>
                  <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-center p-3">
                    Type
                  </th>
                  <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-right p-3">
                    Points
                  </th>
                  <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                    Reason
                  </th>
                  <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                    Admin
                  </th>
                </tr>
              </thead>
              <tbody>
                {pointsHistory
                  .filter(entry => entry.type === 'ADMIN_ADJUSTMENT')
                  .map((entry) => (
                    <tr key={entry.id} className="border-t border-[#E3E8EE]">
                      <td className="p-3 text-[13px] text-[#0A2540]">
                        {formatDate(entry.timestamp)}
                      </td>
                      <td className="p-3 text-center">
                        <span className="bg-[#fef3c7] text-[#92400e] px-2 py-1 rounded-none text-[11px] font-medium">
                          ADJUSTMENT
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <span className={`font-[family-name:var(--font-mono)] tabular-nums font-bold ${
                          entry.points > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {entry.points > 0 ? '+' : ''}{entry.points.toLocaleString()}
                        </span>
                      </td>
                      <td className="p-3 text-[13px] text-[#0A2540]">
                        {entry.reason}
                      </td>
                      <td className="p-3 text-[13px] text-[#697386]">
                        {entry.adminUser || 'System'}
                      </td>
                    </tr>
                  ))}
                {pointsHistory.filter(entry => entry.type === 'ADMIN_ADJUSTMENT').length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center p-8 text-[#697386]">
                      No admin adjustments found for this wallet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}