'use client';

import { useEffect, useState } from 'react';
import { AdminDataTable } from '@/components/admin/AdminDataTable';
import { adminFetch } from '@/lib/admin-api';

interface User {
  wallet: string;
  firstSeen: string;
  lastSeen: string;
  totalPayments: number;
  totalVolume: number;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
  });

  const fetchUsers = async () => {
    try {
      const response = await adminFetch(`/api/admin/users?page=${pagination.page}&limit=${pagination.limit}`);
      setUsers(response.users || []);
      setPagination(prev => ({ ...prev, total: response.total || 0 }));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [pagination.page, pagination.limit]);

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setPagination(prev => ({ ...prev, limit, page: 1 }));
  };

  const truncateWallet = (wallet: string) => {
    return `${wallet.slice(0, 8)}...${wallet.slice(-8)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const columns = [
    {
      key: 'wallet',
      label: 'Wallet',
      render: (user: User) => (
        <span className="font-mono text-sm">
          {truncateWallet(user.wallet)}
        </span>
      ),
    },
    {
      key: 'firstSeen',
      label: 'First Seen',
      render: (user: User) => formatDate(user.firstSeen),
    },
    {
      key: 'lastSeen',
      label: 'Last Seen',
      render: (user: User) => formatDate(user.lastSeen),
    },
    {
      key: 'totalPayments',
      label: 'Total Payments',
      render: (user: User) => user.totalPayments.toLocaleString(),
    },
    {
      key: 'totalVolume',
      label: 'Total Volume',
      render: (user: User) => `$${user.totalVolume.toLocaleString()}`,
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

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Users</h1>
        <p className="text-[#697386]">Manage and view all platform users</p>
      </div>

      <AdminDataTable
        data={users}
        columns={columns}
        searchPlaceholder="Search by wallet address..."
        searchKey="wallet"
        pagination={{
          page: pagination.page,
          limit: pagination.limit,
          total: pagination.total,
          onPageChange: handlePageChange,
          onLimitChange: handleLimitChange,
        }}
      />
    </div>
  );
}