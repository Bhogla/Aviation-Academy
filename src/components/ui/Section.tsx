import { cn } from '@/lib/cn';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: React.ElementType;
}

/**
 * Section wrapper with consistent vertical padding.
 * py-16 mobile · py-24 tablet · py-32 desktop
 */
export default function Section({ children, className, id, as: Tag = 'section' }: SectionProps) {
  return (
    <Tag id={id} className={cn('py-16 md:py-24 lg:py-32', className)}>
      {children}
    </Tag>
  );
}
