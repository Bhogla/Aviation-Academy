'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface TocItem {
  id: string;
  label: string;
}

/** Sticky table of contents (desktop) + collapsible list (mobile). Highlights the section in view. */
export default function TocNav({ items, title = 'On this page' }: { items: TocItem[]; title?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  const list = (onPick?: () => void) => (
    <ol className="space-y-1">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onPick}
            aria-current={active === item.id ? 'true' : undefined}
            className={cn(
              'flex gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm transition-colors',
              active === item.id ? 'bg-sky-50 font-semibold text-navy-700' : 'text-ink-muted hover:bg-cloud hover:text-navy-700'
            )}
          >
            <span className={cn('font-mono text-xs leading-5', active === item.id ? 'text-sky-700' : 'text-line-strong')}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="leading-5">{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* mobile */}
      <details className="group rounded-[var(--radius-lg)] border border-line bg-canvas lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold text-navy-700 [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown size={18} className="text-sky-700 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="border-t border-line p-2">{list()}</div>
      </details>
      {/* desktop */}
      <nav aria-label={title} className="hidden lg:sticky lg:top-24 lg:block">
        <p className="type-kicker mb-3 px-3 text-sky-700">{title.toUpperCase()}</p>
        {list()}
      </nav>
    </>
  );
}
