import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export default function Select({
  label,
  id,
  options,
  placeholder,
  error,
  className,
  ...props
}: SelectProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="type-small font-medium text-ink">
        {label}
        {props.required && <span className="text-error ml-0.5" aria-hidden>*</span>}
      </label>

      <div className="relative">
        <select
          id={id}
          aria-describedby={errorId}
          aria-invalid={error ? 'true' : undefined}
          className={cn(
            'h-12 w-full appearance-none rounded-[var(--radius-sm)] border border-line-strong bg-surface',
            'pl-4 pr-10 text-base text-ink',
            'transition-colors duration-150',
            'focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200',
            error && 'border-error focus:border-error focus:ring-red-100',
            'disabled:opacity-60 disabled:cursor-not-allowed',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
          aria-hidden
        />
      </div>

      {error && (
        <p id={errorId} role="alert" className="type-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}
