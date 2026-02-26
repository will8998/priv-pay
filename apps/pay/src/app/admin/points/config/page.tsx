'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

interface ConfigItem {
  key: string;
  value: string;
  description: string;
  group: string;
}

export default function PointsConfigPage() {
  const [config, setConfig] = useState<ConfigItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await adminFetch('/api/admin/points/config');
        setConfig(response.config || []);
      } catch (error) {
        console.error('Failed to fetch config:', error);
        setFeedback({ type: 'error', message: 'Failed to load configuration' });
      } finally {
        setLoading(false);
      }
    };
    fetchConfig();
  }, []);

  const handleEdit = (item: ConfigItem) => {
    setEditingKey(item.key);
    setEditValue(item.value);
    setFeedback(null);
  };

  const handleCancel = () => {
    setEditingKey(null);
    setEditValue('');
    setFeedback(null);
  };

  const handleSave = async (key: string) => {
    if (editValue.trim() === '') {
      setFeedback({ type: 'error', message: 'Value cannot be empty' });
      return;
    }

    setSavingKey(key);
    setFeedback(null);

    try {
      await adminFetch('/api/admin/points/config', {
        method: 'PUT',
        body: JSON.stringify({
          key: key,
          value: editValue.trim()
        })
      });

      // Update local config
      setConfig(prev => prev.map(item => 
        item.key === key ? { ...item, value: editValue.trim() } : item
      ));

      setFeedback({ type: 'success', message: `Successfully updated ${key}` });
      setEditingKey(null);
      setEditValue('');
    } catch (error) {
      console.error('Failed to save config:', error);
      setFeedback({ type: 'error', message: 'Failed to save configuration' });
    } finally {
      setSavingKey(null);
    }
  };

  const groupedConfig = config.reduce((acc, item) => {
    if (!acc[item.group]) {
      acc[item.group] = [];
    }
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, ConfigItem[]>);

  const groupOrder = ['Point Rates', 'Multipliers', 'Anti-Gaming', 'Referral'];
  const groupDescriptions = {
    'Point Rates': 'Base point rates for different actions',
    'Multipliers': 'Global and streak multipliers',
    'Anti-Gaming': 'Anti-gaming and velocity limits',
    'Referral': 'Referral system configuration'
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded-none w-48 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded-none"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Points Configuration</h1>
        <p className="text-[#697386]">Manage points system settings and parameters</p>
      </div>

      {feedback && (
        <div className={`p-3 rounded-none text-[13px] ${
          feedback.type === 'success' 
            ? 'bg-[#d1fae5] text-[#065f46] border border-[#a7f3d0]' 
            : 'bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]'
        }`}>
          {feedback.message}
        </div>
      )}

      {groupOrder.map(groupName => {
        const groupItems = groupedConfig[groupName] || [];
        if (groupItems.length === 0) return null;

        return (
          <div key={groupName} className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-[#0A2540]">{groupName}</h3>
              <p className="text-[#697386] text-[13px]">{groupDescriptions[groupName as keyof typeof groupDescriptions]}</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F6F9FC]">
                  <tr>
                    <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                      Key
                    </th>
                    <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                      Value
                    </th>
                    <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-left p-3">
                      Description
                    </th>
                    <th className="text-[11px] font-medium uppercase tracking-wider text-[#697386] text-center p-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {groupItems.map((item) => (
                    <tr key={item.key} className="border-t border-[#E3E8EE]">
                      <td className="p-3">
                        <span className="font-mono text-sm text-[#0A2540]">
                          {item.key}
                        </span>
                      </td>
                      <td className="p-3">
                        {editingKey === item.key ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="border border-[#E3E8EE] rounded-none px-2 py-1 text-[13px] focus:outline-none focus:border-[#0A2540] w-32"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') handleSave(item.key);
                              if (e.key === 'Escape') handleCancel();
                            }}
                            autoFocus
                          />
                        ) : (
                          <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#0A2540]">
                            {item.value}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-[13px] text-[#697386]">
                        {item.description}
                      </td>
                      <td className="p-3 text-center">
                        {editingKey === item.key ? (
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleSave(item.key)}
                              disabled={savingKey === item.key}
                              className="bg-[#0A2540] text-white px-2 py-1 text-[11px] font-medium hover:bg-[#0d3050] rounded-none disabled:opacity-50"
                            >
                              {savingKey === item.key ? 'Saving...' : 'Save'}
                            </button>
                            <button
                              onClick={handleCancel}
                              disabled={savingKey === item.key}
                              className="border border-[#E3E8EE] text-[#0A2540] px-2 py-1 text-[11px] font-medium hover:bg-[#F6F9FC] rounded-none disabled:opacity-50"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleEdit(item)}
                            className="border border-[#E3E8EE] text-[#0A2540] px-2 py-1 text-[11px] font-medium hover:bg-[#F6F9FC] rounded-none"
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {groupItems.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center p-8 text-[#697386]">
                        No configuration items found for this group
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {config.length === 0 && !loading && (
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6 text-center">
          <p className="text-[#697386]">No configuration items found</p>
        </div>
      )}
    </div>
  );
}