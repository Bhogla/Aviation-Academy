'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';

/** One label/value row with a copy-to-clipboard button. */
export default function CopyField({ label, value, mono = true }: { label: string; value: string; mono?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-0 sm:px-6">
      <div className="min-w-0 flex-1">
        <dt className="type-small text-ink-muted">{label}</dt>
        <dd className={cn('mt-0.5 break-all text-lg font-medium text-navy-700', mono && 'font-mono tracking-wide')}>{value}</dd>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className={cn(
          'inline-flex h-10 min-w-[88px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-sm font-semibold transition-colors',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
          copied ? 'border-success bg-success/10 text-success' : 'border-line text-sky-700 hover:border-sky-300 hover:bg-sky-50'
        )}
      >
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? `${label} copied` : ''}</span>
    </div>
  );
}
