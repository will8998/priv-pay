'use client';

import { useEffect, useState } from 'react';
import { AdminDataTable } from '@/components/admin/AdminDataTable';
import { adminFetch } from '@/lib/admin-api';

interface Payment {
  id: string;
  creator: string;
  amount: number;
  token: string;
  status: 'pending' | 'claimed' | 'expired' | 'refunded';
  created: string;
  expires: string;
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
  });

  const fetchPayments = async () => {
    try {
      const queryParams = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(statusFilter !== 'all' && { status: statusFilter }),
      });
      
      const response = await adminFetch(`/api/admin/payments?${queryParams}`);
      setPayments(response.payments || []);
      setPagination(prev => ({ ...prev, total: response.total || 0 }));
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [pagination.page, pagination.limit, statusFilter]);

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setPagination(prev => ({ ...prev, limit, page: 1 }));
  };

  const truncateId = (id: string) => {
    return `${id.slice(0, 8)}...${id.slice(-4)}`;
  };

  const truncateWallet = (wallet: string) => {
    return `${wallet.slice(0, 6)}...${wallet.slice(-6)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusBadge = (status: Payment['status']) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      claimed: 'bg-green-100 text-green-800',
      expired: 'bg-gray-100 text-gray-800',
      refunded: 'bg-red-100 text-red-800',
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const columns = [
    {
      key: 'id',
      label: 'Payment ID',
      render: (payment: Payment) => (
        <span className="font-mono text-sm">
          {truncateId(payment.id)}
        </span>
      ),
    },
    {
      key: 'creator',
      label: 'Creator',
      render: (payment: Payment) => (
        <span className="font-mono text-sm">
          {truncateWallet(payment.creator)}
        </span>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (payment: Payment) => `${payment.amount} ${payment.token}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (payment: Payment) => getStatusBadge(payment.status),
    },
    {
      key: 'created',
      label: 'Created',
      render: (payment: Payment) => formatDate(payment.created),
    },
    {
      key: 'expires',
      label: 'Expires',
      render: (payment: Payment) => formatDate(payment.expires),
    },
  ];

  if (loading) {
    return (
      <div className="p-4 md:p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const filterComponent = (
    <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      className="border border-[#E3E8EF] rounded-lg px-3 py-2 text-sm min-h-[44px]"
    >
      <option value="all">All Status</option>
      <option value="pending">Pending</option>
      <option value="claimed">Claimed</option>
      <option value="expired">Expired</option>
      <option value="refunded">Refunded</option>
    </select>
  );

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Payments</h1>
        <p className="text-[#697386]">Manage and view all payments</p>
      </div>

      <AdminDataTable
        data={payments}
        columns={columns}
        searchPlaceholder="Search by payment ID..."
        searchKey="id"
        pagination={{
          page: pagination.page,
          limit: pagination.limit,
          total: pagination.total,
          onPageChange: handlePageChange,
          onLimitChange: handleLimitChange,
        }}
        filters={filterComponent}
      />
    </div>
  );
}