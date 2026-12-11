'use client';

import { Check, Phone, MessageCircle, Clock } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { CONTACT, FOUNDER, WA_MESSAGES } from '@/data/site';
import { waLink } from '@/lib/whatsapp';
import Reveal from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';

const TICKS = [
  'Eligibility check in 15 minutes',
  'Full cost breakdown, nothing hidden',
  'Online and offline options explained',
];

interface FinalCtaSectionProps {
  heading?: string;
  text?: string;
  defaultCourse?: string;
}

export default function FinalCtaSection({
  heading = 'Your first step costs nothing.',
  text = "Book a free counselling call. We'll check your eligibility, explain every cost and help you pick the right path. Parents are welcome on the call.",
  defaultCourse,
}: FinalCtaSectionProps) {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: 'var(--grad-altitude)' }}
      aria-label="Book a free counselling call"
      id="enquiry-form"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          {/* Left column fades up */}
          <Reveal className="text-white lg:sticky lg:top-28">
            <h2 className="type-h2 mb-4 text-white text-balance">{heading}</h2>
            <p className="type-body-lg mb-8 max-w-md text-navy-200 text-pretty">{text}</p>

            <Stagger as="ul" className="space-y-4">
              {TICKS.map((tick) => (
                <StaggerItem key={tick} as="li" variant="fade-up" className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-400/20">
                    <Check size={14} className="text-sky-300" aria-hidden />
                  </span>
                  <span className="type-body text-navy-100">{tick}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-10 rounded-[var(--radius-xl)] border border-white/10 bg-white/5 p-6">
              <p className="font-semibold text-white">Prefer to talk now?</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="outline"
                  size="md"
                  href={CONTACT.phone1Tel}
                  className="border-white text-white hover:border-white hover:bg-white/10"
                >
                  <Phone size={16} aria-hidden />
                  Call {CONTACT.phone1}
                </Button>
                <Button variant="whatsapp" size="md" href={waLink(CONTACT.whatsappNumber, WA_MESSAGES.default)} external>
                  <MessageCircle size={16} aria-hidden />
                  WhatsApp
                </Button>
              </div>
              <p className="mt-4 flex items-center gap-2 type-small text-navy-200">
                <Clock size={14} aria-hidden className="text-sky-300" />
                {CONTACT.hours}
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FOUNDER.image.avatar}
                  alt={FOUNDER.displayName}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full bg-sky-100 object-cover object-top"
                />
                <p className="type-small text-navy-100">
                  Every enquiry is handled by Capt/Wg. Cdr (Retd.) Rohit Kadyan&apos;s team in Dehradun.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form card rises in 0.1s later */}
          <Reveal delay={0.1} className="rounded-[var(--radius-xl)] bg-canvas p-6 shadow-[var(--shadow-lg)] md:p-8">
            <EnquiryForm defaultCourse={defaultCourse} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
