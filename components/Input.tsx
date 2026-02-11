import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-600 mb-2">
          {label}
        </label>
      )}
      <input
        className={`w-full px-3 py-2 text-sm border-b border-neutral-200 bg-transparent focus:outline-none focus:border-neutral-900 transition-colors ${
          error ? 'border-status-error focus:border-status-error' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-status-error">{error}</p>
      )}
    </div>
  );
}
