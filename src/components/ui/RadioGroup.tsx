import { cn } from '@/lib/cn';

export interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  legend: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  className?: string;
}

export default function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  required,
  className,
}: RadioGroupProps) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <fieldset className={cn('flex flex-col gap-1.5', className)} aria-describedby={errorId}>
      <legend className="type-small font-medium text-ink mb-1">
        {legend}
        {required && <span className="text-error ml-0.5" aria-hidden>*</span>}
      </legend>

      <div className="flex flex-wrap gap-3">
        {options.map((opt) => {
          const id = `${name}-${opt.value}`;
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              htmlFor={id}
              className={cn(
                'flex items-center gap-2 cursor-pointer',
                'h-11 px-4 rounded-[var(--radius-sm)] border transition-colors duration-150',
                'text-sm font-medium select-none',
                checked
                  ? 'border-sky-700 bg-sky-50 text-sky-700'
                  : 'border-line-strong bg-canvas text-ink hover:border-sky-400'
              )}
            >
              <input
                type="radio"
                id={id}
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
                required={required}
              />
              <span
                className={cn(
                  'w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0',
                  checked ? 'border-sky-700' : 'border-line-strong'
                )}
                aria-hidden
              >
                {checked && <span className="w-2 h-2 rounded-full bg-sky-700" />}
              </span>
              {opt.label}
            </label>
          );
        })}
      </div>

      {error && (
        <p id={errorId} role="alert" className="type-small text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
