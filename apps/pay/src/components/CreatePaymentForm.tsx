'use client';

import { useState } from 'react';

interface CreatePaymentData {
  recipientMetaAddress: string;
  amount: string;
  tokenMint: string;
  expiry: string;
}

interface CreatePaymentFormProps {
  onSubmit: (data: CreatePaymentData) => void;
  isLoading: boolean;
}

const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'; // USDC mainnet mint
const EXPIRY_OPTIONS = [
  { value: '1', label: '1 day' },
  { value: '3', label: '3 days' },
  { value: '7', label: '7 days' },
  { value: '14', label: '14 days' },
  { value: '30', label: '30 days' },
];

export function CreatePaymentForm({ onSubmit, isLoading }: CreatePaymentFormProps) {
  const [formData, setFormData] = useState<CreatePaymentData>({
    recipientMetaAddress: '',
    amount: '',
    tokenMint: USDC_MINT,
    expiry: '7',
  });

  const [errors, setErrors] = useState<Partial<CreatePaymentData>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<CreatePaymentData> = {};

    if (!formData.recipientMetaAddress.trim()) {
      newErrors.recipientMetaAddress = 'Recipient meta-address is required';
    } else if (!formData.recipientMetaAddress.startsWith('priv:ma:')) {
      newErrors.recipientMetaAddress = 'Meta-address must start with "priv:ma:"';
    }

    if (!formData.amount.trim()) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }

    if (!formData.tokenMint.trim()) {
      newErrors.tokenMint = 'Token mint is required';
    } else if (formData.tokenMint.length < 32 || formData.tokenMint.length > 44) {
      newErrors.tokenMint = 'Token mint must be a valid base58 address';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof CreatePaymentData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const setUSDC = () => {
    handleInputChange('tokenMint', USDC_MINT);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Recipient Meta-Address */}
      <div>
        <label htmlFor="recipient" className="block text-sm font-semibold text-gray-200 mb-2">
          Recipient Meta-Address
        </label>
        <input
          id="recipient"
          type="text"
          placeholder="priv:ma:..."
          value={formData.recipientMetaAddress}
          onChange={(e) => handleInputChange('recipientMetaAddress', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors font-mono"
          disabled={isLoading}
        />
        {errors.recipientMetaAddress && (
          <p className="text-red-400 text-sm mt-1">{errors.recipientMetaAddress}</p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-semibold text-gray-200 mb-2">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          step="0.000001"
          value={formData.amount}
          onChange={(e) => handleInputChange('amount', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors"
          disabled={isLoading}
        />
        {errors.amount && (
          <p className="text-red-400 text-sm mt-1">{errors.amount}</p>
        )}
      </div>

      {/* Token Mint */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="tokenMint" className="block text-sm font-semibold text-gray-200">
            Token Mint
          </label>
          <button
            type="button"
            onClick={setUSDC}
            className="text-xs px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
            disabled={isLoading}
          >
            Use USDC
          </button>
        </div>
        <input
          id="tokenMint"
          type="text"
          placeholder="Base58 mint address"
          value={formData.tokenMint}
          onChange={(e) => handleInputChange('tokenMint', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors font-mono text-sm"
          disabled={isLoading}
        />
        {errors.tokenMint && (
          <p className="text-red-400 text-sm mt-1">{errors.tokenMint}</p>
        )}
      </div>

      {/* Expiry */}
      <div>
        <label htmlFor="expiry" className="block text-sm font-semibold text-gray-200 mb-2">
          Expires In
        </label>
        <select
          id="expiry"
          value={formData.expiry}
          onChange={(e) => handleInputChange('expiry', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors"
          disabled={isLoading}
        >
          {EXPIRY_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Creating Payment Link...</span>
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Create Payment Link</span>
          </>
        )}
      </button>
    </form>
  );
}
