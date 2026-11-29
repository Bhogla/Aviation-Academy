'use client';

import Button from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

interface EnquiryButtonProps {
  children?: React.ReactNode;
  course?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Opens the site-wide enquiry modal. Safe to use inside server components. */
export default function EnquiryButton({
  children = 'Book Free Counselling',
  course,
  variant = 'primary',
  size = 'lg',
  className,
}: EnquiryButtonProps) {
  const { open } = useEnquiry();
  return (
    <Button variant={variant} size={size} className={className} onClick={() => open(course)}>
      {children}
    </Button>
  );
}
