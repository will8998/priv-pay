'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';
import { 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface AnalyticsData {
  dailyPayments: Array<{ date: string; payments: number }>;
  dailyVolume: Array<{ date: string; volume: number }>;
  userGrowth: Array<{ date: string; users: number }>;
  paymentSuccessRate: Array<{ name: string; value: number }>;
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await adminFetch('/api/admin/analytics');
        setData(response);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="p-4 md:p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const successRateColors = ['#059669', '#EF4444'];

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A2540]">Analytics</h1>
        <p className="text-[#697386]">Detailed analytics and insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Daily Payments Chart */}
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">
            Daily Payments (Last 30 Days)
          </h3>
          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.dailyPayments || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="payments" fill="#0A2540" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Volume Chart */}
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">
            Daily Volume (Last 30 Days)
          </h3>
          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.dailyVolume || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#059669" 
                  fill="#059669" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">
            Cumulative User Growth
          </h3>
          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.userGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#425466" 
                  strokeWidth={2}
                  dot={{ fill: '#425466' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Success Rate */}
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-4 md:p-6">
          <h3 className="text-lg font-semibold text-[#0A2540] mb-4">
            Payment Success Rate
          </h3>
          <div className="h-48 md:h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.paymentSuccessRate || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(data?.paymentSuccessRate || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={successRateColors[index % successRateColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="flex flex-wrap justify-center mt-4 space-x-6">
            {(data?.paymentSuccessRate || []).map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: successRateColors[index % successRateColors.length] }}
                />
                <span className="text-sm text-[#697386]">
                  {entry.name}: {entry.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}