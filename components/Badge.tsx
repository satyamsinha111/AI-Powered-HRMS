interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'success' | 'warning' | 'error' | 'info';
}

export default function Badge({ children, variant = 'neutral' }: BadgeProps) {
  const variants = {
    neutral: 'bg-neutral-200 text-neutral-800',
    success: 'bg-status-success/15 text-status-success',
    warning: 'bg-status-warning/15 text-status-warning',
    error: 'bg-error/15 text-error',
    info: 'bg-status-info/15 text-status-info',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md-full ${variants[variant]}`}>
      {children}
    </span>
  );
}
