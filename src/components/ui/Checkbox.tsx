import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CheckboxProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export default function Checkbox({
  id,
  label,
  checked,
  onChange,
  error,
  disabled,
  className,
}: CheckboxProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={id}
        className={cn(
          'flex items-start gap-3 cursor-pointer select-none',
          disabled && 'opacity-60 cursor-not-allowed'
        )}
      >
        <div className="relative mt-0.5 shrink-0">
          <input
            type="checkbox"
            id={id}
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            aria-describedby={errorId}
            className="sr-only"
          />
          <div
            className={cn(
              'w-5 h-5 rounded-[4px] border-2 flex items-center justify-center transition-colors duration-150',
              checked ? 'bg-sky-700 border-sky-700' : 'bg-canvas border-line-strong'
            )}
            aria-hidden
          >
            {checked && <Check size={12} strokeWidth={3} className="text-white" />}
          </div>
        </div>
        <span className="type-small text-ink leading-relaxed">{label}</span>
      </label>

      {error && (
        <p id={errorId} role="alert" className="type-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}
