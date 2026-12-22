import type { Metadata } from 'next';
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
  BookOpen,
  Shield,
  Plane,
  Mic,
  BrainCircuit,
  Users,
  Globe,
  GraduationCap,
  Landmark,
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
import BrochureDownload from '@/components/sections/BrochureDownload';
import { FOUNDER, STATS, BROCHURES } from '@/data/site';
import CompassAircraft from '@/components/page/CompassAircraft';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About Us | Aviation Training Institute in Dehradun',
  description:
    'Future Wings Aviation Academy is a Dehradun-based pilot preparation and mentorship institute. CPL, Cabin Crew, Ground Staff and CPSS training with honest counselling.',
  alternates: { canonical: abs('/about') },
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

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

const INSTRUCTORS: TeamMember[] = [
  {
    initials: 'RK',
    name: 'Capt. Rohit Kadyan',
    role: 'Founder & Chief Instructor',
    bio: 'Ex-Wing Commander, Indian Air Force, with 25+ years in flying operations, discipline and aviation training. He leads the academy with a vision to nurture confident, globally competent pilots.',
  },
  {
    initials: 'SC',
    name: 'Capt. Sanjeev Chakraborty',
    role: 'Senior Instructor & Advisor',
    bio: 'A seasoned aviation professional with decades of experience in civil aviation, providing strategic guidance, technical mentorship and industry insight across our training programmes.',
  },
  {
    initials: 'CT',
    name: 'Capt. Taran',
    role: 'Instructor',
    bio: 'An accomplished commercial pilot focused on practical flight instruction, bringing real-world flying experience into the classroom to build strong concepts and a professional mindset.',
  },
];

const STUDENT_SUCCESS: TeamMember[] = [
  {
    initials: 'PK',
    name: 'Priyansh Kandwal',
    role: 'Business & Operations Manager',
    bio: 'Oversees strategic partnerships, operations and business development, building the industry connections our students draw on.',
  },
  {
    initials: 'AN',
    name: 'Abhilasha Negi',
    role: 'Admission Counsellor',
    bio: 'Guides aspiring pilots and their families through admission with clarity and care, with personalised counselling on the right path for each student.',
  },
  {
    initials: 'KP',
    name: 'Kajal Panwar',
    role: 'Aviation Faculty',
    bio: 'Over three years across airport operations and inflight services — IndiGo AOCS, then cabin crew with Go First and IndiGo. Brings practical insight into safety, emergency procedures and passenger experience.',
  },
  {
    initials: 'A',
    name: 'Anjali',
    role: 'Aviation & Grooming Faculty',
    bio: 'Over four years in airport operations, passenger service and personality development, including IndiGo’s AOCS department. Teaches professional etiquette, communication and corporate presentation for customer-facing aviation roles.',
  },
];

const COMPASS_SERVICES = [
  { icon: BookOpen, title: 'DGCA Ground Classes', text: 'CPL, PPL and ATPL theory with structured, exam-focused coaching.' },
  { icon: Shield, title: 'AFCAT & CPSS Preparation', text: 'Written-exam and aptitude preparation for Air Force flying branch candidates.' },
  { icon: Plane, title: 'Airline Test Preparation', text: 'Preparation for the assessment formats airlines use, including COMPASS, ADAPT and cut-e / Aon.' },
  { icon: Mic, title: 'Airline Interview Preparation', text: 'Mock interviews, panel practice and structured feedback.' },
  { icon: BrainCircuit, title: 'Psychometric Analysis', text: 'Aptitude and personality assessment to understand where you stand before an airline measures it.' },
  { icon: Users, title: 'One-on-One Mentorship', text: 'Personal guidance that does not end with the final examination.' },
  { icon: Globe, title: 'Global Career Pathways', text: 'Support from preparation through to placement, for routes in India and overseas.' },
  { icon: GraduationCap, title: 'Aviation for Schools', text: 'Awareness classes and career guidance delivered to schools and their students.' },
  { icon: Landmark, title: 'Educational Loan (Credila)', text: 'Assistance preparing and submitting an education loan application.' },
];

const PILLARS = [
  'Expert Instructors',
  'Personalised Mentorship',
  'Hands-on Simulation',
  'Dedicated Resources',
  'Interactive Live Sessions',
];

function TeamCard({ member, delay }: { member: TeamMember; delay: number }) {
  return (
    <Reveal key={member.name} delay={delay} className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-canvas shadow-[var(--shadow-sm)]">
      <div className="flex items-center gap-4 p-5 pb-0">
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold tracking-wide text-white"
          style={{ backgroundColor: '#183961' }}
        >
          {member.initials}
        </span>
        <div className="min-w-0">
          <p className="type-body font-semibold text-navy-700 truncate">{member.name}</p>
          <p className="type-small text-sky-700">{member.role}</p>
        </div>
      </div>
      <p className="mt-3 flex-1 px-5 pb-5 type-small text-ink-muted text-pretty">{member.bio}</p>
    </Reveal>
  );
}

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

      {/* Team */}
      <section className="bg-cloud py-16 md:py-24" aria-label="Our team">
        <Container>
          <SectionHeader
            kicker="OUR TEAM"
            title="Guided by experience. Taught by professionals."
            intro="Our strength is our people — aviation professionals and counsellors who stay with a student from the first eligibility conversation to flying induction."
          />

          <div className="space-y-12">
            {/* Instructors & Advisory */}
            <div>
              <h3 className="type-kicker mb-6 text-sky-700">Instructors &amp; Advisory</h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {INSTRUCTORS.map((m, i) => (
                  <TeamCard key={m.name} member={m} delay={i * 0.05} />
                ))}
              </div>
            </div>

            {/* Student Success */}
            <div>
              <h3 className="type-kicker mb-6 text-sky-700">Student Success</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {STUDENT_SUCCESS.map((m, i) => (
                  <TeamCard key={m.name} member={m} delay={i * 0.05} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Facilities */}
      <section className="py-16 md:py-24" aria-label="Campus facilities">
        <Container>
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
        </Container>
      </section>

      {/* Pilot's Compass */}
      <section className="bg-cloud py-16 md:py-24" aria-label="The Pilot's Compass">
        <Container>
          <div className="relative">
            <CompassAircraft />
            <SectionHeader
              kicker="THE PILOT'S COMPASS"
              title="Your cockpit career begins here"
              intro="A complete learning pathway from DGCA ground classes to airline interview preparation, with expert guidance at every step."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPASS_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.04} className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)]">
                <s.icon size={24} className="text-sky-700" aria-hidden />
                <h3 className="mt-3 type-body font-semibold text-navy-700">{s.title}</h3>
                <p className="mt-1.5 type-small text-ink-muted text-pretty">{s.text}</p>
              </Reveal>
            ))}
          </div>

          <p className="mt-4 text-center font-mono text-xs font-medium uppercase tracking-[0.2em] text-navy-700/50">
            Dream · Prepare · Fly
          </p>

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-[var(--radius-xl)] border border-line bg-canvas px-6 py-5">
            {PILLARS.map((p, i) => (
              <span key={p} className="flex items-center gap-6 type-small font-medium text-navy-700">
                {i > 0 && <span aria-hidden className="text-sky-300">·</span>}
                {p}
              </span>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Brochure */}
      <section className="py-16 md:py-24">
        <Container>
          <BrochureDownload brochures={BROCHURES.filter((b) => b.slug === 'corporate-profile')} />
        </Container>
      </section>

      <CTABand />
    </>
  );
}
