import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  /** 'light' = white on dark sections; 'dark' = navy-700 on light (default) */
  variant?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  size?: 'h1' | 'h2';
}

/** Section headline — h2 by default, navy-700 on light backgrounds. */
export default function SectionHeading({
  children,
  className,
  variant = 'dark',
  as: Tag = 'h2',
  size = 'h2',
}: SectionHeadingProps) {
  return (
    <Tag
      className={cn(
        size === 'h1' ? 'type-h1' : 'type-h2',
        variant === 'light' ? 'text-white' : 'text-navy-700',
        'mb-4',
        className
      )}
    >
      {children}
    </Tag>
  );
}
