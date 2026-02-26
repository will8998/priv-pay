'use client';

import { useState } from 'react';
import { useWallet } from './WalletProvider';

interface MilestoneEscrowData {
  id: string;
  creator: string;
  totalAmount: number;
  releasedAmount: number;
  tokenSymbol: string;
  expiry: Date;
  milestoneCount: number;
  milestonesReleased: number;
  milestones: {
    description: string;
    amount: number;
    released: boolean;
  }[];
  refunded: boolean;
  createdAt: Date;
}

interface MilestoneEscrowViewProps {
  escrows: MilestoneEscrowData[];
  onReleaseMilestone: (escrowId: string, milestoneIndex: number) => Promise<void>;
  onRefundUnreleased: (escrowId: string) => Promise<void>;
  isLoading?: boolean;
}

export function MilestoneEscrowView({ 
  escrows, 
  onReleaseMilestone, 
  onRefundUnreleased, 
  isLoading = false 
}: MilestoneEscrowViewProps) {
  const { publicKey } = useWallet();
  const [loadingActions, setLoadingActions] = useState<{ [key: string]: boolean }>({});

  const handleReleaseMilestone = async (escrowId: string, milestoneIndex: number) => {
    const actionKey = `${escrowId}-${milestoneIndex}`;
    setLoadingActions(prev => ({ ...prev, [actionKey]: true }));
    
    try {
      await onReleaseMilestone(escrowId, milestoneIndex);
    } finally {
      setLoadingActions(prev => ({ ...prev, [actionKey]: false }));
    }
  };

  const handleRefundUnreleased = async (escrowId: string) => {
    const actionKey = `refund-${escrowId}`;
    setLoadingActions(prev => ({ ...prev, [actionKey]: true }));
    
    try {
      await onRefundUnreleased(escrowId);
    } finally {
      setLoadingActions(prev => ({ ...prev, [actionKey]: false }));
    }
  };

  const isCreator = (escrow: MilestoneEscrowData) => {
    return publicKey?.toString() === escrow.creator;
  };

  const isExpired = (escrow: MilestoneEscrowData) => {
    return new Date() > escrow.expiry;
  };

  const canRefund = (escrow: MilestoneEscrowData) => {
    return isCreator(escrow) && isExpired(escrow) && !escrow.refunded && escrow.releasedAmount < escrow.totalAmount;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="border border-[#E3E8EE] bg-white p-6 animate-pulse">
            <div className="h-4 bg-[#f5f5f5] rounded w-1/3 mb-4"></div>
            <div className="h-3 bg-[#f5f5f5] rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-[#f5f5f5] rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (escrows.length === 0) {
    return (
      <div className="border border-[#E3E8EE] bg-[#F6F9FC] p-8 text-center">
        <svg className="w-12 h-12 text-[#8898AA] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="text-lg font-medium text-[#0A2540] mb-2">No milestone escrows found</h3>
        <p className="text-[#697386] text-sm mb-4">Create your first milestone escrow to get started</p>
        <a
          href="/escrow/create"
          className="inline-flex items-center px-4 py-2 bg-[#0A2540] text-white text-sm font-medium hover:bg-[#0d3050] transition-colors"
        >
          Create Milestone Escrow
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {escrows.map((escrow) => (
        <div key={escrow.id} className="border border-[#E3E8EE] bg-white p-4 md:p-6 space-y-4 animate-entrance">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[#0A2540] mb-1">
                Milestone Escrow
              </h3>
              <p className="text-sm text-[#697386]">
                Created {formatDate(escrow.createdAt)}
              </p>
            </div>
            <div className="text-left md:text-right">
              <div className="text-2xl font-semibold text-[#0A2540]">
                ${escrow.totalAmount.toFixed(2)} {escrow.tokenSymbol}
              </div>
              <div className="text-sm text-[#697386]">
                ${escrow.releasedAmount.toFixed(2)} released
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#425466]">Progress</span>
              <span className="text-[#0A2540] font-medium">
                {escrow.milestonesReleased} of {escrow.milestoneCount} milestones
              </span>
            </div>
            <div className="w-full bg-[#f5f5f5] h-2">
              <div
                className="bg-[#059669] h-2 transition-all duration-300"
                style={{ width: `${(escrow.milestonesReleased / escrow.milestoneCount) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                escrow.refunded ? 'bg-[#dc2626]' : 
                isExpired(escrow) ? 'bg-[#f59e0b]' : 
                'bg-[#059669]'
              }`}></div>
              <span className="text-[#425466]">
                {escrow.refunded ? 'Refunded' : 
                 isExpired(escrow) ? 'Expired' : 
                 'Active'}
              </span>
            </div>
            <div className="text-[#697386]">
              Expires {formatDate(escrow.expiry)}
            </div>
            {isCreator(escrow) && (
              <div className="text-[#059669] text-xs font-medium">
                You created this escrow
              </div>
            )}
          </div>

          {/* Milestones */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-[#0A2540]">Milestones</h4>
            {escrow.milestones.map((milestone, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 md:p-3 border border-[#E3E8EE] bg-[#F6F9FC] gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    milestone.released 
                      ? 'bg-[#059669] text-white' 
                      : 'bg-[#f5f5f5] text-[#697386] border border-[#E3E8EE]'
                  }`}>
                    {milestone.released ? '✓' : index + 1}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#0A2540] truncate">
                      {milestone.description}
                    </div>
                    <div className="text-xs text-[#697386]">
                      ${milestone.amount.toFixed(2)} {escrow.tokenSymbol}
                    </div>
                  </div>
                </div>
                
                {isCreator(escrow) && !milestone.released && !escrow.refunded && !isExpired(escrow) && (
                  <button
                    onClick={() => handleReleaseMilestone(escrow.id, index)}
                    disabled={loadingActions[`${escrow.id}-${index}`]}
                    className="w-full sm:w-auto min-h-[48px] px-3 py-1.5 bg-[#059669] text-white text-xs font-medium hover:bg-[#047857] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 btn-press"
                  >
                    {loadingActions[`${escrow.id}-${index}`] ? (
                      <>
                        <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Releasing...
                      </>
                    ) : (
                      'Release'
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          {isCreator(escrow) && canRefund(escrow) && (
            <div className="pt-4 border-t border-[#E3E8EE]">
              <button
                onClick={() => handleRefundUnreleased(escrow.id)}
                disabled={loadingActions[`refund-${escrow.id}`]}
                className="w-full md:w-auto min-h-[48px] px-4 py-2 bg-[#dc2626] text-white text-sm font-medium hover:bg-[#b91c1c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 btn-press"
              >
                {loadingActions[`refund-${escrow.id}`] ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Refunding...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                    </svg>
                    Refund Unreleased Funds
                  </>
                )}
              </button>
              <p className="text-xs text-[#697386] mt-2">
                Refund ${(escrow.totalAmount - escrow.releasedAmount).toFixed(2)} {escrow.tokenSymbol} of unreleased funds
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}