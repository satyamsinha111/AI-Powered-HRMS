interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'success' | 'warning' | 'error' | 'info';
}

export default function Badge({ children, variant = 'neutral' }: BadgeProps) {
  const variants = {
    neutral: 'text-neutral-600',
    success: 'text-green-700',
    warning: 'text-yellow-700',
    error: 'text-red-700',
    info: 'text-blue-700',
  };

  return (
    <span className={`inline-flex items-center text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}
