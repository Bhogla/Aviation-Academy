import type { Metadata } from 'next';
import { Phone, MessageCircle, Mail, MapPin, Clock, Plane, TrainFront, Car, Home, PlaneLanding, CalendarCheck, Users, FileText, Laptop, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import EnquiryForm from '@/components/forms/EnquiryForm';
import FindUsCard, { DIRECTIONS_URL } from '@/components/contact/FindUsCard';
import BrochureDownload from '@/components/sections/BrochureDownload';
import { CONTACT, FOUNDER, TRAVEL, WA_MESSAGES, BROCHURES } from '@/data/site';
import { waLink } from '@/lib/whatsapp';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact Us | Free Counselling Call',
  description: `Call ${CONTACT.phone1}, WhatsApp or visit Future Wings Aviation Academy at GMS Road, Dehradun. Book a free counselling call for students and parents.`,
  alternates: { canonical: abs('/contact') },
};

const TRAVEL_ICONS = [Plane, TrainFront, Car, Home, PlaneLanding, CalendarCheck, Users, FileText];

const CARDS = [
  {
    icon: Phone,
    title: 'Call us',
    lines: [CONTACT.phone1, CONTACT.phone2, CONTACT.phone3],
    action: { label: 'Call Now', href: CONTACT.phone1Tel, external: false },
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    lines: [CONTACT.whatsapp],
    action: { label: 'Chat on WhatsApp', href: waLink(CONTACT.whatsappNumber, WA_MESSAGES.default), external: true },
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [CONTACT.email],
    action: { label: 'Send Email', href: `mailto:${CONTACT.email}`, external: false },
  },
  {
    icon: MapPin,
    title: 'Visit',
    lines: [CONTACT.addressFull],
    action: { label: 'Get Directions', href: DIRECTIONS_URL, external: true },
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Contact', href: '/contact' }]}
        kicker="CONTACT US"
        title="Talk to us. The first call is free."
        intro="Students and parents are both welcome. Call, WhatsApp, visit, or leave your number and we'll call you."
        banner={
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="inline-flex items-center gap-2 rounded-full bg-canvas px-4 py-2 type-small text-navy-700 shadow-[var(--shadow-sm)]">
              <Clock size={16} className="text-sky-700" aria-hidden />
              Open {CONTACT.hours}
            </p>
            <a
              href={CONTACT.phone1Tel}
              aria-label={`Call Future Wings Aviation Academy on ${CONTACT.phone1}`}
              className="inline-flex w-full items-center gap-3 rounded-[var(--radius-md)] bg-sky-700 px-6 py-3 text-white shadow-[var(--shadow-blue)] transition-all hover:bg-sky-800 hover:-translate-y-px active:bg-sky-900 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 lg:w-auto lg:min-w-[380px]"
            >
              <Phone size={22} className="shrink-0" aria-hidden />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-medium text-sky-100">Call us now</span>
                <span className="text-lg font-semibold">{CONTACT.phone1}</span>
              </span>
            </a>
          </div>
        }
        overlap
      />

      {/* Contact cards overlapping the hero */}
      <section className="pb-16 md:pb-20">
        <Container>
          <ul className="relative z-10 -mt-16 grid gap-4 sm:grid-cols-2 md:-mt-20 lg:grid-cols-4">
            {CARDS.map(({ icon: Icon, title, lines, action }) => (
              <li key={title} className="flex flex-col rounded-[var(--radius-lg)] border border-line bg-canvas p-6 shadow-[var(--shadow-md)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
                  <Icon size={20} className="text-sky-700" aria-hidden />
                </span>
                <h2 className="mt-4 type-h4 text-navy-700">{title}</h2>
                <div className="mt-1 flex-1 space-y-0.5">
                  {lines.map((l) => {
                    const isPhone = l.startsWith('+');
                    return isPhone ? (
                      <a key={l} href={`tel:${l.replace(/\s/g, '')}`} className="block type-small break-words text-ink-muted hover:text-navy-700 transition-colors">{l}</a>
                    ) : (
                      <p key={l} className="type-small break-words text-ink-muted">{l}</p>
                    );
                  })}
                </div>
                <Button
                  href={action.href}
                  external={action.external}
                  variant={title === 'WhatsApp' ? 'whatsapp' : 'outline'}
                  size="sm"
                  className="mt-5 w-full"
                >
                  {action.label}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Downloads */}
      <section className="pb-16 md:pb-20">
        <Container>
          <BrochureDownload brochures={BROCHURES} />
        </Container>
      </section>

      {/* Form */}
      <section className="bg-cloud py-16 md:py-24" id="enquire">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                kicker="FREE COUNSELLING"
                title="Book your free counselling call"
                intro="Leave your number and a counsellor will call you within one working day. Bring your marksheet and your questions."
              />
              <div className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FOUNDER.image.avatar}
                  alt={FOUNDER.displayName}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-full bg-sky-100 object-cover object-top"
                />
                <p className="type-small text-ink-muted text-pretty">
                  Counselling is guided by <strong className="font-semibold text-navy-700">{FOUNDER.displayName}</strong>,
                  ex-Indian Air Force. Parents are welcome on the call.
                </p>
              </div>
            </div>
            <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-md)] sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      {/* Visiting */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14 items-start">
            <div>
              <SectionHeader kicker="FINDING US" title="Planning your visit" />
              <ul className="space-y-4">
                {TRAVEL.map((t, i) => {
                  const Icon = TRAVEL_ICONS[i] ?? MapPin;
                  return (
                    <li key={t.mode} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100">
                        <Icon size={18} className="text-sky-700" aria-hidden />
                      </span>
                      <p className="type-body text-ink-muted text-pretty">
                        <strong className="font-semibold text-navy-700">{t.mode}:</strong> {t.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
            <FindUsCard />
          </div>

          <div className="mt-14 flex flex-col items-start gap-5 rounded-[var(--radius-xl)] border border-sky-200 bg-sky-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-canvas">
              <Laptop size={22} className="text-sky-700" aria-hidden />
            </span>
            <div className="flex-1">
              <p className="font-display text-xl font-semibold text-navy-700">Prefer to study online?</p>
              <p className="mt-1 type-body text-ink-muted">
                You don&apos;t have to move to Dehradun. Join our live online classes from anywhere in India.
              </p>
            </div>
            <Button href="/courses" variant="outline">
              Explore Courses <ArrowRight size={16} aria-hidden />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
