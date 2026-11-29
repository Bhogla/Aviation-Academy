import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CheckListProps {
  items: React.ReactNode[];
  columns?: 1 | 2;
  variant?: 'dark' | 'light';
  className?: string;
}

/** Tick list. variant 'light' for navy backgrounds. */
export default function CheckList({ items, columns = 1, variant = 'dark', className }: CheckListProps) {
  return (
    <ul className={cn('grid gap-3', columns === 2 && 'sm:grid-cols-2 sm:gap-x-8', className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            className={cn(
              'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
              variant === 'light' ? 'bg-sky-400/20' : 'bg-sky-100'
            )}
          >
            <Check size={14} className={variant === 'light' ? 'text-sky-300' : 'text-sky-700'} aria-hidden />
          </span>
          <span className={cn('type-body text-pretty', variant === 'light' ? 'text-navy-100' : 'text-ink')}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
