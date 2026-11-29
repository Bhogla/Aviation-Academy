import { cn } from '@/lib/cn';

type BadgeVariant = 'navy' | 'sky' | 'amber' | 'success' | 'muted';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  navy:    'bg-navy-100 text-navy-700',
  sky:     'bg-sky-100 text-sky-700',
  amber:   'bg-amber-100 text-amber-800',
  success: 'bg-green-100 text-green-700',
  muted:   'bg-cloud text-ink-muted',
};

/** Chip / badge — pill shape, tight padding, small mono text. */
export default function Badge({ children, className, variant = 'navy' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center type-kicker px-2.5 py-1 rounded-[var(--radius-sm)] font-medium',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
