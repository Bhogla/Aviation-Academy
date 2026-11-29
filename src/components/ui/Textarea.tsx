import { cn } from '@/lib/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
}

export default function Textarea({ label, id, error, className, ...props }: TextareaProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="type-small font-medium text-ink">
        {label}
        {props.required && <span className="text-error ml-0.5" aria-hidden>*</span>}
      </label>

      <textarea
        id={id}
        aria-describedby={errorId}
        aria-invalid={error ? 'true' : undefined}
        rows={4}
        className={cn(
          'w-full rounded-[var(--radius-sm)] border border-line-strong bg-surface px-4 py-3',
          'text-base text-ink placeholder:text-ink-muted resize-y',
          'transition-colors duration-150',
          'focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200',
          error && 'border-error focus:border-error focus:ring-red-100',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />

      {error && (
        <p id={errorId} role="alert" className="type-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}
