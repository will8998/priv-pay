'use client';

import { BatchPaymentForm } from '@/components/BatchPaymentForm';
import { PageHeader } from '@/components/PageHeader';

export default function BatchPage() {
  return (
    <div className="px-4 py-4 md:px-6 md:py-6 max-w-5xl mx-auto animate-fade-in">
      <PageHeader title="Batch Payments" description="Send multiple confidential payments at once" />
      <a href="/developers/docs" className="text-[11px] text-[#059669] hover:text-[#047857] -mt-4 mb-4 inline-block transition-colors">Learn more about batch payments →</a>
      <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-none p-4 md:p-6 animate-entrance">
        <BatchPaymentForm />
      </div>
    </div>
  );
}
