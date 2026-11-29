'use client';

import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
type Size = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
  id?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  external?: undefined;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  type?: undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  external?: boolean;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-sky-700 text-white font-semibold hover:bg-sky-800 active:bg-sky-900 ' +
    'hover:-translate-y-px hover:shadow-[var(--shadow-blue)] ' +
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none',
  secondary:
    'bg-navy-700 text-white font-semibold hover:bg-navy-600 active:bg-navy-800 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed',
  outline:
    'border-[1.5px] border-sky-700 text-sky-700 font-semibold bg-transparent hover:bg-sky-50 ' +
    'active:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed',
  ghost:
    'text-sky-700 font-medium underline-offset-4 hover:underline ' +
    'disabled:opacity-50 disabled:cursor-not-allowed',
  whatsapp:
    'bg-whatsapp text-white font-semibold hover:opacity-90 active:opacity-80 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 min-h-[40px] px-4 text-sm rounded-[var(--radius-md)] gap-1.5',
  md: 'h-12 min-h-[48px] px-6 text-base rounded-[var(--radius-md)] gap-2',
  lg: 'h-14 min-h-[48px] px-8 text-lg rounded-[var(--radius-md)] gap-2',
};

const baseClasses =
  'inline-flex items-center justify-center transition-all duration-150 cursor-pointer ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2 ' +
  'select-none whitespace-nowrap leading-none active:scale-[0.98]';

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {loading && <Loader2 size={16} className="animate-spin shrink-0" aria-hidden />}
      {children}
    </>
  );

  if (props.href !== undefined) {
    const { href, external, onClick, ...rest } = props as ButtonAsLink;
    if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          className={classes}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  const { type = 'button', onClick, ...rest } = props as ButtonAsButton;
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={classes}
      onClick={onClick}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
