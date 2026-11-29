import { cn } from '@/lib/cn';

interface KickerProps {
  children: React.ReactNode;
  className?: string;
  /** 'light' = sky-300 on dark backgrounds; 'dark' = sky-700 on light backgrounds */
  variant?: 'light' | 'dark';
}

/** Monospace uppercase eyebrow label used above section headings. */
export default function Kicker({ children, className, variant = 'dark' }: KickerProps) {
  return (
    <p
      className={cn(
        'type-kicker mb-3',
        variant === 'light' ? 'text-sky-300' : 'text-sky-700',
        className
      )}
    >
      {children}
    </p>
  );
}
