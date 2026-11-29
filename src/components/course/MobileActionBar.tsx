'use client';

import { Phone } from 'lucide-react';
import { CONTACT } from '@/data/site';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

/** Sticky bottom bar on course pages (mobile only): Call + Book Free Counselling. */
export default function MobileActionBar({ course }: { course?: string }) {
  const { open } = useEnquiry();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 px-4 pt-3 backdrop-blur md:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex gap-3">
        <a
          href={CONTACT.phone1Tel}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] border-[1.5px] border-sky-700 font-semibold text-sky-700"
        >
          <Phone size={18} aria-hidden />
          Call
        </a>
        <button
          type="button"
          onClick={() => open(course)}
          className="inline-flex h-12 flex-[2] items-center justify-center rounded-[var(--radius-md)] bg-sky-700 font-semibold text-white"
        >
          Book Free Counselling
        </button>
      </div>
    </div>
  );
}
