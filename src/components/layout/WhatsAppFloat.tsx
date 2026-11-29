'use client';

import { useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { CONTACT, WA_MESSAGES } from '@/data/site';
import { waLink } from '@/lib/whatsapp';

const PULSE_KEY = 'fw_wa_pulsed';

/** Floating WhatsApp button — bottom-right, all screen sizes. Fades in after 1.2s. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const ringRef = useRef<HTMLSpanElement>(null);

  const message = useMemo(() => {
    if (pathname.startsWith('/courses/commercial-pilot')) return WA_MESSAGES.cpl;
    if (pathname.startsWith('/courses/a320-cadet-pilot')) return WA_MESSAGES.a320;
    if (pathname.startsWith('/cpss')) return WA_MESSAGES.cpss;
    if (pathname.startsWith('/courses/cabin-crew')) return WA_MESSAGES.cabinCrew;
    if (pathname.startsWith('/courses/ground-staff')) return WA_MESSAGES.groundStaff;
    return WA_MESSAGES.default;
  }, [pathname]);

  const hasActionBar = pathname.startsWith('/courses/') || pathname.startsWith('/cpss');

  useEffect(() => {
    // One soft pulse ring on first visit only (sessionStorage-gated).
    const ring = ringRef.current;
    if (!ring) return;
    let pulsed = false;
    try { pulsed = !!sessionStorage.getItem(PULSE_KEY); } catch { /* ignore */ }
    if (pulsed) return;
    const t = setTimeout(() => {
      ring.classList.add('wa-pulse');
      try { sessionStorage.setItem(PULSE_KEY, '1'); } catch { /* ignore */ }
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={waLink(CONTACT.whatsappNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Future Wings on WhatsApp"
      className="fixed right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[var(--shadow-lg)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 wa-fadein"
      style={{
        bottom: hasActionBar
          ? 'var(--wa-bottom, max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem)))'
          : 'max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem))',
      }}
      data-action-bar={hasActionBar ? '' : undefined}
    >
      {/* Pulse ring — shown once only via JS class + CSS */}
      <span ref={ringRef} className="wa-ring pointer-events-none" aria-hidden />
      <MessageCircle size={26} strokeWidth={2} aria-hidden />
    </a>
  );
}
