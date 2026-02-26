'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin, isAdminAuthenticated } from '@/lib/admin-api';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Redirect if already authenticated
    if (isAdminAuthenticated()) {
      router.push('/admin');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setIsLoading(true);
    
    try {
      const success = await adminLogin(password);
      
      if (success) {
        toast.success('Login successful');
        router.push('/admin');
      } else {
        toast.error('Invalid password');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F6F9FC] flex items-center justify-center">
      <div className="w-full max-w-md px-4 md:px-0">
        <div className="bg-white rounded-none border-1.5 border-[rgba(0,0,0,0.15)] p-6 md:p-8">
          <div className="text-center mb-8">
            <h1 className="text-xl md:text-2xl font-bold text-[#0A2540] mb-2">PRIV Admin</h1>
            <p className="text-[#697386]">Enter your admin password to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-[#425466] mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-[#E3E8EF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] focus:border-transparent min-h-[48px] text-[16px]"
                placeholder="Enter admin password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !password.trim()}
              className="w-full bg-[#0A2540] text-white py-3 px-4 font-medium hover:bg-[#0d3050] disabled:opacity-50 disabled:cursor-not-allowed transition-colors min-h-[48px]"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}