'use client';

import { useEffect, useState } from 'react';
import { AdminDataTable } from '@/components/admin/AdminDataTable';
import { adminFetch } from '@/lib/admin-api';
import { toast } from 'sonner';

interface ApiKey {
  id: string;
  keyPrefix: string;
  wallet: string;
  name: string;
  created: string;
  lastUsed: string | null;
  active: boolean;
}

export default function ApiKeysPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
  });

  const fetchApiKeys = async () => {
    try {
      const response = await adminFetch(`/api/admin/api-keys?page=${pagination.page}&limit=${pagination.limit}`);
      setApiKeys(response.apiKeys || []);
      setPagination(prev => ({ ...prev, total: response.total || 0 }));
    } catch (error) {
      console.error('Failed to fetch API keys:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApiKeys();
  }, [pagination.page, pagination.limit]);

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setPagination(prev => ({ ...prev, limit, page: 1 }));
  };

  const handleRevokeApiKey = async (id: string) => {
    if (!confirm('Are you sure you want to revoke this API key?')) {
      return;
    }

    try {
      await adminFetch(`/api/admin/api-keys/${id}`, {
        method: 'DELETE',
      });
      toast.success('API key revoked successfully');
      fetchApiKeys(); // Refresh the list
    } catch (error) {
      console.error('Failed to revoke API key:', error);
      toast.error('Failed to revoke API key');
    }
  };

  const truncateWallet = (wallet: string) => {
    return `${wallet.slice(0, 6)}...${wallet.slice(-6)}`;
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  const getActiveBadge = (active: boolean) => {
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
        active 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {active ? 'Active' : 'Revoked'}
      </span>
    );
  };

  const columns = [
    {
      key: 'keyPrefix',
      label: 'Key Prefix',
      render: (apiKey: ApiKey) => (
        <span className="font-mono text-sm">
          {apiKey.keyPrefix}...
        </span>
      ),
    },
    {
      key: 'wallet',
      label: 'Wallet',
      render: (apiKey: ApiKey) => (
        <span className="font-mono text-sm">
          {truncateWallet(apiKey.wallet)}
        </span>
      ),
    },
    {
      key: 'name',
      label: 'Name',
      render: (apiKey: ApiKey) => apiKey.name || '-',
    },
    {
      key: 'created',
      label: 'Created',
      render: (apiKey: ApiKey) => formatDate(apiKey.created),
    },
    {
      key: 'lastUsed',
      label: 'Last Used',
      render: (apiKey: ApiKey) => formatDate(apiKey.lastUsed),
    },
    {
      key: 'active',
      label: 'Status',
      render: (apiKey: ApiKey) => getActiveBadge(apiKey.active),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (apiKey: ApiKey) => (
        apiKey.active ? (
          <button
            onClick={() => handleRevokeApiKey(apiKey.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Revoke
          </button>
        ) : null
      ),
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
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">API Keys</h1>
        <p className="text-[#697386]">Manage and view all API keys</p>
      </div>

      <AdminDataTable
        data={apiKeys}
        columns={columns}
        searchPlaceholder="Search by key prefix or wallet..."
        searchKey="keyPrefix"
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