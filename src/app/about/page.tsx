import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Eye,
  Target,
  ShieldCheck,
  Timer,
  Award,
  HeartHandshake,
  MonitorPlay,
  Cpu,
  Sparkles,
  MessagesSquare,
  ArrowRight,
} from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import Reveal from '@/components/page/Reveal';
import FlyingPlane from '@/components/page/FlyingPlane';
import IconTiles from '@/components/page/IconTiles';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import Button from '@/components/ui/Button';
import FounderBlock from '@/components/sections/FounderBlock';
import CTABand from '@/components/layout/CTABand';
import PhotoFrameCarousel from '@/components/course/PhotoFrameCarousel';
import { FOUNDER, STATS } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About Us | Aviation Training Institute in Dehradun',
  description:
    'Future Wings Aviation Academy is a Dehradun-based preparation and mentorship institute for Commercial Pilot, Cabin Crew, Airport Ground Staff and CPSS aspirants. Honest counselling, disciplined training.',
  alternates: { canonical: abs('/about') },
  openGraph: { url: abs('/about'), title: 'About Future Wings Aviation Academy' },
};

const PROMISES = [
  { title: 'Transparent.', text: 'Every fee, every step, explained before you pay.' },
  { title: 'Disciplined.', text: 'Air Force standards of punctuality, preparation and conduct.' },
  { title: 'Long-term.', text: "Mentorship doesn't end when the classes do." },
];

const VALUES = [
  { icon: ShieldCheck, title: 'Integrity', text: 'The right course for you, never just the costliest one.' },
  { icon: Timer, title: 'Discipline', text: 'Punctuality, preparation and conduct as daily habits.' },
  { icon: Award, title: 'Excellence', text: 'Airline standards from the first class.' },
  { icon: HeartHandshake, title: 'Care', text: 'Students and parents treated as partners, not leads.' },
];

const STAGES = [
  { title: 'Career counselling', text: 'Your marks, aptitude and goals mapped to the right course, before any fee is paid.' },
  { title: 'Foundation learning', text: 'Aviation basics: how the industry works, the terms, the safety culture.' },
  { title: 'Core training', text: 'DGCA subjects for pilots; service, safety and operations for cabin crew and ground staff.' },
  { title: 'Practice', text: 'Mock tests, machine practice for CPSS, role-play for cabin and counter work.' },
  { title: 'Interview readiness', text: "Grooming, group discussions and mock interviews until you're confident." },
  { title: 'Placement & mentorship', text: 'Flying school induction for pilots, interview referrals and vacancy alerts for others.' },
];

// ⚠️ confirm each facility with the client before launch
const FACILITIES = [
  { icon: MonitorPlay, title: 'Smart classrooms', text: 'Digital teaching aids for every DGCA subject.' },
  { icon: Cpu, title: 'Computer lab', text: 'Aptitude and CPSS-style practice on real screens.' },
  { icon: Sparkles, title: 'Grooming space', text: 'Interview and grooming practice for cabin and ground roles.' },
  { icon: MessagesSquare, title: 'Counselling room', text: 'Private space for students and parents to talk it through.' },
];

// ⚠️ names and roles to be confirmed by the client
const TEAM = [
  {
    src: '/images/photos/faculty-01-formal.webp',
    width: 674,
    height: 1200,
    position: '50% 18%',
    name: 'Faculty member',
    role: 'Aviation Faculty',
    line: 'Guides students through ground classes and interview preparation.',
  },
  {
    src: '/images/photos/faculty-02-cabin-trainer-classroom.webp',
    width: 900,
    height: 1200,
    position: '50% 25%',
    name: 'Faculty member',
    role: 'Cabin Crew Trainer',
    line: 'Leads grooming, service and safety training for cabin crew batches.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About', href: '/about' }]}
        kicker="ABOUT US"
        title="Preparing aviation professionals the honest way."
        intro="Future Wings Aviation Academy is a Dehradun-based preparation and mentorship institute for Commercial Pilot, Cabin Crew, Airport Ground Staff and CPSS aspirants. We help students and parents make the right decision at every stage, from Class 12 onwards."
        actions={
          <>
            <EnquiryButton />
            <Button variant="outline" size="lg" href="/courses">
              Explore Courses
            </Button>
          </>
        }
        aside={
          <PhotoFrameCarousel
            slides={[
              { src: '/images/about/about-01-classroom.webp', alt: 'Cabin crew trainer in a Future Wings classroom in Dehradun' },
              { src: '/images/about/about-02-cabin.webp', alt: 'Future Wings student in uniform aboard an aircraft' },
              { src: '/images/about/about-03-uniform-6e.webp', alt: 'Future Wings cabin crew graduate in uniform' },
              { src: '/images/about/about-04-uniform-rooftop.webp', alt: 'Future Wings cabin crew student in uniform' },
              { src: '/images/about/about-05-formal.webp', alt: 'Future Wings student in formal interview attire' },
            ]}
            chip={{ title: `${FOUNDER.studentsMentored} aspirants mentored`, text: 'Ground classes in Dehradun and live online' }}
          />
        }
      />

      {/* Why we exist */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Reveal>
              <SectionHeader kicker="WHY WE EXIST" title="Too many dreams end with bad advice." className="mb-6 md:mb-6" />
              <div className="space-y-4 type-body-lg text-ink-muted text-pretty">
                <p>
                  Becoming a pilot in India is one of the biggest investments a family will ever make. Yet most
                  students start the journey with half-truths: an institute that calls itself &ldquo;DGCA
                  approved&rdquo;, a flying school chosen in a hurry, a medical taken too late.
                </p>
                <p>
                  Future Wings was set up to change that. We prepare you properly before you invest heavily in
                  flying, we tell you the real costs up front, and we stay with you until you have your licence and
                  your first interview call.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="grid gap-4">
                {PROMISES.map((p, i) => (
                  <li
                    key={p.title}
                    className="flex gap-5 rounded-[var(--radius-lg)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)]"
                  >
                    <span className="font-mono text-sm font-medium text-sky-700">{String(i + 1).padStart(2, '0')}</span>
                    <p className="type-body text-ink">
                      <strong className="font-semibold text-navy-700">{p.title}</strong> {p.text}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* stats strip */}
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-cloud px-5 py-6 text-center">
                <dt className="type-small text-ink-muted">{s.label}</dt>
                <dd className="order-first font-display text-3xl font-bold text-navy-700 md:text-4xl">
                  {s.value}
                  <span className="text-sky-700">{s.symbol}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Founder */}
      <section className="overflow-visible bg-canvas py-16 md:py-24" aria-label="Meet the founder">
        <Container>
          <FounderBlock
            imagePosition="right"
            heading={FOUNDER.displayName}
            credential={`Ex-Indian Air Force · 25 Years of Military & Commercial Flying Experience · ${FOUNDER.studentsMentored} aspirants mentored`}
            body={
              <>
                <p>
                  Capt/Wg. Cdr (Retd.) Rohit Kadyan is a seasoned aviation professional with 25 Years of Military &amp;
                  Commercial Flying Experience. He brings the same habits that keep military aircraft safe into every
                  Future Wings classroom: preparation, precision and personal responsibility.
                </p>
                <p>
                  Over the years he has mentored more than 800 aspiring pilots through DGCA exams, medical clearances,
                  flying school selection and career planning. He still meets students and parents personally, because
                  he believes the first conversation decides the whole journey.
                </p>
              </>
            }
            quote="We measure ourselves by one thing: how confidently our students walk into a flight deck."
          />
        </Container>
      </section>

      {/* Vision, mission, values */}
      <section className="bg-cloud py-16 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="relative isolate overflow-hidden rounded-[var(--radius-xl)] p-8 text-white md:p-10">
              <div className="absolute inset-0 -z-10" style={{ background: 'var(--grad-altitude)' }} aria-hidden />
              <Eye size={28} className="text-sky-300" aria-hidden />
              <p className="type-kicker mt-5 text-sky-300">OUR VISION</p>
              <p className="mt-3 font-display text-2xl font-semibold leading-snug text-white md:text-3xl text-balance">
                To nurture future commanders of flight decks across the globe.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="rounded-[var(--radius-xl)] border border-line bg-canvas p-8 md:p-10">
              <Target size={28} className="text-sky-700" aria-hidden />
              <p className="type-kicker mt-5 text-sky-700">OUR MISSION</p>
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-navy-700 md:text-2xl text-balance">
                To train and guide future pilots and aviation professionals with honest counselling, disciplined
                preparation and mentorship that lasts until they&apos;re in uniform.
              </p>
            </Reveal>
          </div>
          <FlyingPlane className="mt-12 md:mt-16" />
          <div className="mt-10 md:mt-12">
            <SectionHeader kicker="OUR VALUES" title="What we hold ourselves to." />
            <IconTiles items={VALUES} columns={4} />
          </div>
        </Container>
      </section>

      {/* Six stages */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader
            kicker="HOW WE TRAIN"
            title="Every student follows the same six stages."
            intro="Nobody moves to the next stage on attendance alone. Progress is reviewed with your mentor and shared with parents."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STAGES.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.05} className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-line bg-canvas p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]">
                <span aria-hidden className="absolute -right-2 -top-4 font-display text-[88px] font-bold leading-none text-sky-50 transition-colors group-hover:text-sky-100">
                  {i + 1}
                </span>
                <span className="relative font-mono text-xs font-medium tracking-widest text-sky-700">STAGE {String(i + 1).padStart(2, '0')}</span>
                <h3 className="relative mt-2 type-h4 text-navy-700">{s.title}</h3>
                <p className="relative mt-2 type-small text-ink-muted text-pretty">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Team + facilities */}
      <section className="bg-cloud py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeader
                kicker="THE TEAM"
                title="The people who'll guide you."
                intro="Our instructors, counsellors and mentors bring 7 to 8 years of experience in pilot training and aviation careers. Many come from defence and civil aviation backgrounds."
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {TEAM.map((t) => (
                  <Reveal key={t.src} className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-canvas">
                    <div className="relative aspect-[4/5] bg-sky-100">
                      <Image
                        src={t.src}
                        alt={`${t.role} at Future Wings Aviation Academy`}
                        fill
                        sizes="(min-width:1024px) 260px, (min-width:640px) 45vw, 90vw"
                        className="object-cover"
                        style={{ objectPosition: t.position }}
                      />
                    </div>
                    <div className="p-5">
                      <p className="type-kicker text-sky-700">{t.role}</p>
                      <p className="mt-2 type-small text-ink-muted text-pretty">{t.line}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:pt-2">
              <SectionHeader kicker="ON CAMPUS" title="Built for focused preparation." />
              <IconTiles items={FACILITIES} columns={2} />
              <div className="mt-6 rounded-[var(--radius-lg)] border border-dashed border-sky-300 bg-canvas p-6">
                <p className="type-body text-navy-700">
                  <strong className="font-semibold">Can&apos;t move to Dehradun?</strong> Join live online classes
                  with the same faculty and the same syllabus.
                </p>
                <Link href="/courses" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:underline">
                  See online options <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
