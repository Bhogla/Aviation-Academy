import { cn } from '@/lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  /** Add lift-on-hover effect */
  hoverable?: boolean;
}

/** Base card — white surface, rounded-lg, shadow-md. */
export default function Card({ children, className, as: Tag = 'div', hoverable = false }: CardProps) {
  return (
    <Tag
      className={cn(
        'bg-surface rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] overflow-hidden',
        hoverable &&
          'transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] ' +
          'group cursor-pointer',
        className
      )}
    >
      {children}
    </Tag>
  );
}
