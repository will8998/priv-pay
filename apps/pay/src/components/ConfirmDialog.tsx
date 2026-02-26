'use client';

import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  confirmVariant?: 'danger' | 'default';
}

export default function ConfirmDialog({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  confirmLabel = 'Confirm',
  confirmVariant = 'default',
}: ConfirmDialogProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onCancel();
        }
      };

      document.addEventListener('keydown', handleKeyDown);

      // Auto-focus cancel button
      if (cancelButtonRef.current) {
        cancelButtonRef.current.focus();
      }

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [open, onCancel]);

  if (!open) {
    return null;
  }

  const confirmButtonStyles = 
    confirmVariant === 'danger'
      ? 'bg-[#EF4444] text-white hover:bg-[#DC2626] px-4 py-2 text-[13px] font-medium transition-colors'
      : 'bg-[#0A2540] text-white hover:bg-[#0d3050] px-4 py-2 text-[13px] font-medium transition-colors';

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white rounded-lg shadow-xl border border-[#E3E8EE] p-6 max-w-md w-full mx-4">
        <h2 className="text-[17px] font-semibold text-[#0A2540]">{title}</h2>
        <p className="text-[13px] text-[#697386] mt-2">{description}</p>
        
        <div className="flex justify-end gap-3 mt-6">
          <button
            ref={cancelButtonRef}
            onClick={onCancel}
            className="px-4 py-2 text-[13px] font-medium text-[#697386] hover:text-[#0A2540] border border-[#E3E8EE] hover:border-[#0A2540] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={confirmButtonStyles}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}