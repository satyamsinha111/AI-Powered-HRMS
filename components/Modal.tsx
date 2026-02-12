'use client';

import { ReactNode, useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-neutral-900/32 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-lg max-h-[90vh] flex flex-col rounded-md-lg shadow-md-4 border border-outline-variant">
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-containerHigh">
          <h2 className="text-xl font-medium text-neutral-900">{title}</h2>
        </div>
        <div className="px-6 py-5 overflow-y-auto flex-1 bg-white">
          {children}
        </div>
        {footer && (
          <div className="px-6 py-4 border-t border-outline-variant bg-surface-containerHigh flex justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
