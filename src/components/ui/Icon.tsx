import { cn } from '@/lib/cn';
import * as LucideIcons from 'lucide-react';

type IconName = keyof typeof LucideIcons;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
}

/** Wrapper for Lucide icons with consistent stroke width and sizing. */
export default function Icon({ name, size = 20, className, ...props }: IconProps) {
  const LucideIcon = LucideIcons[name] as React.ComponentType<{
    size?: number;
    className?: string;
    strokeWidth?: number;
    'aria-hidden'?: boolean;
    'aria-label'?: string;
  }>;

  if (!LucideIcon) return null;

  return (
    <LucideIcon
      size={size}
      strokeWidth={2}
      className={cn('shrink-0', className)}
      {...props}
    />
  );
}
