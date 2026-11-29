'use client';

import { useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT, WA_MESSAGES } from '@/data/site';
import { waLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

const PULSE_KEY = 'fw_wa_pulsed';

/** Pages that show their own sticky Call / Book bar on phones. */
const hasStickyBar = (path: string) => path.startsWith('/courses/') || path.startsWith('/cpss');

const BTN =
  'peer relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[var(--shadow-lg)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500';

/** Hover/focus label shown to the left of a button (desktop only). */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-full bg-navy-700 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-[var(--shadow-md)] transition-all duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100 md:block"
    >
      {children}
    </span>
  );
}

/**
 * Floating Call + WhatsApp buttons, stacked bottom-right on every screen size.
 * On course pages, phones already have a sticky Call / Book bar, so the Call button
 * hides there below md and WhatsApp sits above the bar.
 */
export default function FloatingActions() {
  const pathname = usePathname() ?? '';
  const ringRef = useRef<HTMLSpanElement>(null);
  const actionBar = hasStickyBar(pathname);

  const message = useMemo(() => {
    if (pathname.startsWith('/courses/commercial-pilot')) return WA_MESSAGES.cpl;
    if (pathname.startsWith('/courses/a320-cadet-pilot')) return WA_MESSAGES.a320;
    if (pathname.startsWith('/cpss')) return WA_MESSAGES.cpss;
    if (pathname.startsWith('/courses/cabin-crew')) return WA_MESSAGES.cabinCrew;
    if (pathname.startsWith('/courses/ground-staff')) return WA_MESSAGES.groundStaff;
    return WA_MESSAGES.default;
  }, [pathname]);

  // One soft pulse ring on the WhatsApp button, first visit only.
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    let pulsed = false;
    try {
      pulsed = !!sessionStorage.getItem(PULSE_KEY);
    } catch {
      /* storage unavailable */
    }
    if (pulsed) return;
    const t = setTimeout(() => {
      ring.classList.add('wa-pulse');
      try {
        sessionStorage.setItem(PULSE_KEY, '1');
      } catch {
        /* storage unavailable */
      }
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="wa-fadein fixed right-5 z-40 flex flex-col items-end gap-3"
      style={{
        bottom: actionBar
          ? 'var(--wa-bottom, max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem)))'
          : 'max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem))',
      }}
      data-action-bar={actionBar ? '' : undefined}
    >
      <div className={cn('relative', actionBar && 'hidden md:block')}>
        <a href={CONTACT.phone1Tel} aria-label={`Call Future Wings on ${CONTACT.phone1}`} className={cn(BTN, 'bg-navy-700')}>
          <Phone size={24} strokeWidth={2} aria-hidden />
        </a>
        <Label>Call {CONTACT.phone1}</Label>
      </div>

      <div className="relative">
        <a
          href={waLink(CONTACT.whatsappNumber, message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Future Wings on WhatsApp"
          className={cn(BTN, 'bg-whatsapp')}
        >
          <span ref={ringRef} className="wa-ring pointer-events-none" aria-hidden />
          <MessageCircle size={26} strokeWidth={2} aria-hidden />
        </a>
        <Label>Chat on WhatsApp</Label>
      </div>
    </div>
  );
}
