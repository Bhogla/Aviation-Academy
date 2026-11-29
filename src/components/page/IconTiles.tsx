import { cn } from '@/lib/cn';
import type { LucideIcon } from 'lucide-react';

export interface IconTile {
  icon: LucideIcon;
  title: string;
  text?: string;
}

interface IconTilesProps {
  items: IconTile[];
  columns?: 2 | 3 | 4;
  variant?: 'card' | 'plain';
  className?: string;
}

/** Grid of icon + title + line tiles. */
export default function IconTiles({ items, columns = 3, variant = 'card', className }: IconTilesProps) {
  const cols = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  }[columns];
  return (
    <ul className={cn('grid grid-cols-1 gap-4 md:gap-6', cols, className)}>
      {items.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className={cn(
            'flex flex-col gap-3',
            variant === 'card' &&
              'rounded-[var(--radius-lg)] border border-line bg-canvas p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]'
          )}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
            <Icon size={20} className="text-sky-700" aria-hidden />
          </span>
          <h3 className="type-h4 text-navy-700">{title}</h3>
          {text && <p className="type-small text-ink-muted text-pretty">{text}</p>}
        </li>
      ))}
    </ul>
  );
}
