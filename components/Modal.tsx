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
        className="absolute inset-0 bg-black/20"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="px-8 py-6 border-b border-neutral-100">
          <h2 className="text-lg font-medium text-neutral-900">{title}</h2>
        </div>
        <div className="px-8 py-6 overflow-y-auto flex-1">
          {children}
        </div>
        {footer && (
          <div className="px-8 py-5 border-t border-neutral-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
