'use client';

import { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface SubNavItem {
  id: string;
  label: string;
}

/** Sticky in-page navigation under the header; highlights the section in view. */
export default function SubNav({ items }: { items: SubNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-160px 0px -55% 0px', threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  // Keep the active chip visible in the horizontal list (mobile).
  // Scroll ONLY the list sideways. Never use scrollIntoView here: it also scrolls
  // the window, which fights the user's own scrolling and pulls the page back up.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    const left = el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [active]);

  return (
    <LazyMotion features={domAnimation}>
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b border-line bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/85"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ul ref={listRef} className="scrollbar-none relative flex gap-1 overflow-x-auto py-2.5 md:gap-2">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative shrink-0">
                  {/* Sliding background pill */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <m.span
                        layoutId="subnav-pill"
                        className="absolute inset-0 rounded-full bg-sky-700"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </AnimatePresence>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative z-10 inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors',
                      isActive ? 'text-white' : 'text-ink-muted hover:bg-sky-50 hover:text-sky-700'
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </LazyMotion>
  );
}
