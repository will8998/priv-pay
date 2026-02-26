import Link from 'next/link';
import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string | ReactNode;
  description?: string | ReactNode;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function PageHeader({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 bg-white/60 backdrop-blur-md rounded-none border-b border-[rgba(0,0,0,0.1)] px-4 py-3 -mx-4">
      <div>
        <h1 className="text-[19px] font-bold tracking-[-0.04em] text-[#0A2540] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
          {title}
        </h1>
        {description && (
          <p className="text-[12px] text-[#697386] mt-1 tracking-[0.02em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>{description}</p>
        )}
      </div>

      {actionLabel && (
        <>
          {actionHref ? (
            <Link
              href={actionHref}
              className="bg-[#0A2540] text-white hover:bg-black px-4 py-2 text-[12px] font-bold uppercase tracking-[0.05em] transition-colors inline-flex items-center gap-1.5 btn-press border border-[#0A2540]"
            >
              {actionLabel}
            </Link>
          ) : (
            <button
              onClick={onAction}
              className="bg-[#0A2540] text-white hover:bg-black px-4 py-2 text-[12px] font-bold uppercase tracking-[0.05em] transition-colors inline-flex items-center gap-1.5 btn-press border border-[#0A2540]"
            >
              {actionLabel}
            </button>
          )}
        </>
      )}
    </div>
  );
}
