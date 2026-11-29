import { cn } from '@/lib/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  hint?: string;
  /** Render as visually-hidden (still accessible to screen readers) */
  hideLabel?: boolean;
}

export default function Input({ label, id, error, hint, hideLabel, className, ...props }: InputProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className={cn(
          'type-small font-medium text-ink',
          hideLabel && 'sr-only'
        )}
      >
        {label}
        {props.required && <span className="text-error ml-0.5" aria-hidden>*</span>}
      </label>

      {hint && (
        <p id={hintId} className="type-small text-ink-muted -mt-0.5">
          {hint}
        </p>
      )}

      <input
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? 'true' : undefined}
        className={cn(
          'h-12 w-full rounded-[var(--radius-sm)] border border-line-strong bg-surface px-4',
          'text-base text-ink placeholder:text-ink-muted',
          'transition-colors duration-150',
          'focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200',
          error && 'border-error focus:border-error focus:ring-red-100',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />

      {error && (
        <p id={errorId} role="alert" className="type-small text-error flex items-center gap-1">
          {error}
        </p>
      )}
    </div>
  );
}
