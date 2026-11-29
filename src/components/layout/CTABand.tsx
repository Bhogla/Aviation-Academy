'use client';

import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT, WA_MESSAGES } from '@/data/site';
import { waLink } from '@/lib/whatsapp';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import Button from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

interface CTABandProps {
  kicker?: string;
  heading?: string;
  text?: string;
  /** Course id to pre-select in the enquiry form */
  course?: string;
  waMessage?: string;
  primaryLabel?: string;
  /** 'whatsapp' (default) or 'call' as the second button */
  secondary?: 'whatsapp' | 'call';
  /** Legacy prop kept for compatibility */
  onEnquiryOpen?: () => void;
}

/** Reusable full-width CTA band for the bottom of pages. */
export default function CTABand({
  kicker = 'FREE COUNSELLING',
  heading = 'Not sure which path is right for you?',
  text = 'Book a free call with our counsellor. Bring your marksheet and your questions. Parents are welcome.',
  course,
  waMessage = WA_MESSAGES.default,
  primaryLabel = 'Book Free Counselling',
  secondary = 'whatsapp',
  onEnquiryOpen,
}: CTABandProps) {
  const { open } = useEnquiry();
  return (
    <section
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{ background: 'var(--grad-altitude)' }}
      aria-label="Book a free counselling session"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -bottom-40 -z-10 h-[420px] w-[420px] rounded-full border-[40px] border-white/5"
      />
      <Container className="text-center">
        <Kicker variant="light">{kicker}</Kicker>
        <h2 className="type-h2 mx-auto max-w-2xl text-white text-balance">{heading}</h2>
        <p className="type-body-lg mx-auto mt-4 max-w-xl text-navy-200 text-pretty">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="primary" size="lg" onClick={() => (onEnquiryOpen ? onEnquiryOpen() : open(course))}>
            {primaryLabel}
          </Button>
          {secondary === 'whatsapp' ? (
            <Button
              variant="outline"
              size="lg"
              href={waLink(CONTACT.whatsappNumber, waMessage)}
              external
              className="border-white text-white hover:border-white hover:bg-white/10 active:bg-white/20"
            >
              <MessageCircle size={18} aria-hidden />
              Chat on WhatsApp
            </Button>
          ) : (
            <Button
              variant="outline"
              size="lg"
              href={CONTACT.phone1Tel}
              className="border-white text-white hover:border-white hover:bg-white/10 active:bg-white/20"
            >
              <Phone size={18} aria-hidden />
              Call {CONTACT.phone1}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
