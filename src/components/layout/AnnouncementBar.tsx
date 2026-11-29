'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { getAnnouncementBarText } from '@/data/site';
import { cn } from '@/lib/cn';

/** Dismissible top strip. Hidden automatically when BATCH_DATES.cpl is null. */
export default function AnnouncementBar() {
  const text = getAnnouncementBarText();
  const [dismissed, setDismissed] = useState(false);

  if (!text || dismissed) return null;

  return (
    <div
      role="banner"
      className={cn(
        'relative bg-amber-100 text-amber-800 text-sm font-medium',
        'flex items-center justify-center gap-2 px-4 py-2.5',
        'border-b border-amber-200'
      )}
    >
      <span className="text-center leading-snug">
        {text}{' '}
        <button
          type="button"
          className="underline underline-offset-2 hover:no-underline font-semibold cursor-pointer"
          onClick={() => document.getElementById('enquiry-form-trigger')?.click()}
        >
          Reserve your seat
        </button>
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-amber-200 transition-colors cursor-pointer"
      >
        <X size={14} aria-hidden />
      </button>
    </div>
  );
}
