import { cn } from '@/lib/cn';
import Kicker from '@/components/ui/Kicker';

interface SectionHeaderProps {
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  variant?: 'dark' | 'light';
  className?: string;
  id?: string;
}

/** Kicker → h2 (12px) → intro (16px) → content (48px). One rhythm for every section. */
export default function SectionHeader({
  kicker,
  title,
  intro,
  align = 'left',
  variant = 'dark',
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 md:mb-12', align === 'center' && 'mx-auto max-w-2xl text-center', className)}>
      {kicker && <Kicker variant={variant === 'light' ? 'light' : 'dark'}>{kicker}</Kicker>}
      <h2 id={id} className={cn('type-h2 text-balance', variant === 'light' ? 'text-white' : 'text-navy-700')}>
        {title}
      </h2>
      {intro && (
        <div
          className={cn(
            'type-body-lg mt-4 text-pretty',
            align === 'left' && 'max-w-[62ch]',
            variant === 'light' ? 'text-navy-200' : 'text-ink-muted'
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
