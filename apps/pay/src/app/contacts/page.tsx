'use client';

import InfoTooltip from '@/components/InfoTooltip';
import { ContactsManager } from '@/components/ContactsManager';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';

export default function ContactsPage() {
  return (
    <div className="px-4 py-4 md:px-6 md:py-6 max-w-5xl mx-auto animate-fade-in">
      <PageHeader title="Address Book" description="Manage saved meta-addresses for quick payments" />
      <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-none overflow-hidden animate-entrance">
        <ContactsManager />
      </div>
    </div>
  );
}
