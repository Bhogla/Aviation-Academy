'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { CONTACT } from '@/data/site';

/** Pages that show their own sticky Call / Book bar on mobile. */
const HAS_STICKY_BAR = ['/courses/', '/cpss'];

/** Floating call button — mobile only, bottom-left. Hidden where a sticky action bar exists. */
export default function CallFloat() {
  const pathname = usePathname() ?? '';
  if (HAS_STICKY_BAR.some((p) => pathname.startsWith(p))) return null;
  return (
    <a
      href={CONTACT.phone1Tel}
      aria-label="Call Future Wings"
      className="fixed bottom-6 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy-700 text-white shadow-[var(--shadow-lg)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 md:hidden wa-fadein"
      style={{ bottom: 'max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem))' }}
    >
      <Phone size={24} strokeWidth={2} aria-hidden />
    </a>
  );
}
