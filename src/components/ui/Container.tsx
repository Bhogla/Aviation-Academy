import { cn } from '@/lib/cn';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  /** default 1200px · narrow 896px · slim 768px */
  size?: 'default' | 'narrow' | 'slim';
}

const WIDTHS = { default: 'max-w-6xl', narrow: 'max-w-4xl', slim: 'max-w-3xl' } as const;

/**
 * px-5 mobile → px-8 desktop. Use for all page content that isn't a full-bleed band.
 * Use `size` (not className) to change the max width.
 */
export default function Container({ children, className, as: Tag = 'div', size = 'default' }: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full px-5 md:px-8', WIDTHS[size], className)}>
      {children}
    </Tag>
  );
}
