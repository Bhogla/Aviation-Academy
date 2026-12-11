import { PlaneTakeoff, Route, Gauge, Moon, Brain, Joystick, GraduationCap, BadgeCheck, IndianRupee } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Callout from '@/components/page/Callout';
import CheckList from '@/components/page/CheckList';
import { A320_PAY } from '@/data/coursePages';

/** CPL: the four DGCA flying-hour minimums as stat tiles. */
export function CplHours() {
  const tiles = [
    { icon: PlaneTakeoff, value: '100', label: 'hours as pilot-in-command' },
    { icon: Route, value: '20', label: 'hours cross-country (PIC)' },
    { icon: Gauge, value: '10', label: 'hours instrument flying' },
    { icon: Moon, value: '5', label: 'hours night flying' },
  ];
  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] text-white" style={{ background: 'var(--grad-altitude)' }}>
      <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div>
          <p className="type-kicker text-sky-300">FLYING PHASE</p>
          <p className="type-h3 mt-2 text-white">200 hours, broken down</p>
          <p className="type-small mt-2 text-navy-200 text-pretty">
            The DGCA minimums you complete at your partner flying school after clearing your exams.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {tiles.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4">
              <Icon size={18} className="text-sky-300" aria-hidden />
              <dd className="type-stat mt-3 text-white">{value}</dd>
              <dt className="mt-1 text-xs text-navy-200">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** A320: Cadet vs Direct Entry route cards. */
export function A320Routes() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
          <GraduationCap size={20} className="text-sky-700" aria-hidden />
        </span>
        <p className="type-kicker mt-5 text-sky-700">FOR ASPIRING PILOTS</p>
        <h3 className="type-h3 mt-1 text-navy-700">Cadet Pilot Programme</h3>
        <p className="type-body mt-3 text-ink-muted text-pretty">
          A structured 24-month journey from selection, through integrated flight training, to your first day as a First
          Officer. You receive a monthly stipend from day one.
        </p>
        <p className="mt-auto pt-6 type-small font-semibold text-navy-700">Age 18 to 29 at the time of application.</p>
      </div>
      <div className="flex flex-col rounded-[var(--radius-xl)] p-6 text-white md:p-8" style={{ background: 'var(--grad-altitude)' }}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
          <BadgeCheck size={20} className="text-sky-300" aria-hidden />
        </span>
        <p className="type-kicker mt-5 text-sky-300">FOR LICENSED PILOTS</p>
        <h3 className="type-h3 mt-1 text-white">Direct Entry A320 First Officer</h3>
        <p className="type-body mt-3 text-navy-200 text-pretty">
          For Commercial Pilot Licence (CPL) and Airline Transport Pilot Licence (ATPL) holders who already meet Airbus flight-hour and type requirements. Join straight into a First
          Officer role with a tax-free package.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-lg)] bg-white/5 p-4">
            <p className="type-kicker text-sky-300">ROUTE A</p>
            <p className="type-small mt-1 text-navy-100">2,000 total hrs · 1,500 multi-crew glass · 500 on A320</p>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white/5 p-4">
            <p className="type-kicker text-sky-300">ROUTE B</p>
            <p className="type-small mt-1 text-navy-100">1,500 total hrs · 1,000 on A320 family</p>
          </div>
        </div>
        <p className="mt-4 type-small text-navy-200">Under 50 years of age on the joining date.</p>
      </div>
    </div>
  );
}

/** A320: rising pay bars + direct entry package + disclaimer. */
export function A320Pay() {
  const max = Math.max(...A320_PAY.map((p) => p.amount));
  return (
    <div className="space-y-6">
      <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
        <p className="type-h4 text-navy-700">Cadet pay progression (monthly)</p>
        <ol className="mt-8 grid h-72 grid-cols-4 items-end gap-3 md:gap-6">
          {A320_PAY.map((p) => (
            <li key={p.stage} className="flex h-full flex-col justify-end">
              <span className="mb-2 text-center font-mono text-xs font-medium text-navy-700 md:text-sm">
                {p.amount.toLocaleString('en-IN')}
              </span>
              <span
                className="block w-full rounded-t-[var(--radius-md)]"
                style={{ height: `${(p.amount / max) * 100}%`, background: 'var(--grad-swoosh)' }}
              />
            </li>
          ))}
        </ol>
        <ol className="mt-3 grid grid-cols-4 gap-3 md:gap-6">
          {A320_PAY.map((p) => (
            <li key={p.stage} className="text-center text-xs text-ink-muted">
              {p.stage}
            </li>
          ))}
        </ol>
        <ul className="mt-6 space-y-1 border-t border-line pt-5">
          {A320_PAY.map((p) => (
            <li key={p.stage} className="type-small text-ink-muted">
              <span className="font-medium text-navy-700">{p.stage}:</span> {p.label}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-muted">LST: Line Skills Training. LFUS: Line Flying Under Supervision. Figures in AED.</p>
      </div>
      <div className="rounded-[var(--radius-xl)] p-6 text-white md:p-8" style={{ background: 'var(--grad-altitude)' }}>
        <p className="type-kicker text-sky-300">DIRECT ENTRY PACKAGE</p>
        <p className="type-h2 mt-2 text-white">Up to ~AED 513,732 / year</p>
        <p className="type-body mt-2 max-w-2xl text-navy-200 text-pretty">
          Based on about 75 flying hours a month, including basic salary, flying pay, housing and allowances.
        </p>
      </div>
      <Callout variant="note">
        Figures shown are published recruitment and salary information for the advertised pathways and may change with
        airline policy, flying hours, allowances and contract terms. Selection is decided by the airline.
      </Callout>
    </div>
  );
}

/** CPSS: the one-attempt warning. */
export function CpssWarning() {
  return (
    <Callout variant="warning" title="You get one attempt in your life.">
      <p>If you don&apos;t clear CPSS, you can never apply for a flying branch again.</p>
      <p>If you clear it but don&apos;t make the final merit list, you stay CPSS-qualified for future attempts.</p>
    </Callout>
  );
}

/** CPSS: the two parts of the test. */
export function CpssParts() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
            <Brain size={20} className="text-sky-700" aria-hidden />
          </span>
          <div>
            <p className="type-kicker text-sky-700">PART 1</p>
            <h3 className="type-h4 text-navy-700">Cognitive ability test</h3>
          </div>
        </div>
        <p className="type-small mt-4 text-ink-muted">Computer-based multiple-choice questions</p>
        <CheckList
          className="mt-4"
          items={[
            'Instrument reading: compass, airspeed, altimeter, attitude, vertical speed and turn coordinator',
            "Aircraft position: working out what the aircraft is doing from its instruments",
            'Spatial ability and spatial visualisation in 2D and 3D',
            'Numerical reasoning',
            'Verbal and non-verbal reasoning',
          ]}
        />
      </div>
      <div className="rounded-[var(--radius-xl)] p-6 text-white md:p-8" style={{ background: 'var(--grad-altitude)' }}>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
            <Joystick size={20} className="text-sky-300" aria-hidden />
          </span>
          <div>
            <p className="type-kicker text-sky-300">PART 2</p>
            <h3 className="type-h4 text-white">Psychomotor test</h3>
          </div>
        </div>
        <p className="type-small mt-4 text-navy-200">On a machine with joystick and rudder pedals</p>
        <CheckList
          className="mt-4"
          variant="light"
          items={[
            'Hand-eye-foot coordination while tracking targets',
            'Several tasks running at the same time',
            'Repeated trials that reward calm, steady control',
          ]}
        />
      </div>
    </div>
  );
}

/** Cabin crew: mentorship block with the trainer photo. */
export function CabinMentorship() {
  return (
    <div className="grid items-center gap-8 overflow-hidden rounded-[var(--radius-xl)] border border-line bg-cloud md:grid-cols-[1fr_1.3fr]">
      <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[320px]">
        <Image
          src="/images/photos/faculty-02-cabin-trainer-classroom.webp"
          alt="Cabin crew trainer at Future Wings Aviation Academy"
          fill
          sizes="(min-width:768px) 40vw, 100vw"
          className="object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
      </div>
      <div className="p-6 md:p-8 md:pl-0">
        <p className="type-kicker text-sky-700">MENTORSHIP</p>
        <h3 className="type-h3 mt-1 text-navy-700">Learn from people who&apos;ve worked the aisle.</h3>
        <p className="type-body mt-3 text-ink-muted text-pretty">
          You&apos;ll be mentored by experienced cabin crew who know what assessors look for. Their guidance is practical
          and specific, so you can clear airline assessment rounds with confidence.
        </p>
      </div>
    </div>
  );
}

/** ADAPT: "What this course is not" credibility panel. */
export function AdaptDisclaimer() {
  return (
    <div className="rounded-[var(--radius-xl)] border border-line bg-cloud p-6 md:p-8">
      <p className="type-kicker text-ink-muted">WHAT THIS COURSE IS NOT</p>
      <div className="mt-3 space-y-4 type-body text-ink-muted text-pretty">
        <p>
          We don&apos;t have the real question bank, and nobody legitimately does. IndiGo does not publish cut-off
          scores for the ADAPT — so any institute quoting you a target score is guessing. What we train is the
          underlying capability and the exam temperament, which is the only part anyone can actually coach.
        </p>
      </div>
    </div>
  );
}

/** Cadet: the four cadet programmes running in India. */
export function CadetProgrammes() {
  const programmes = [
    {
      name: 'IndiGo',
      text: 'The largest network, selecting through partner flight schools. Selection runs ADAPT assessment, then a group task, then a personal interview, after which successful candidates enrol and sign a Letter of Intent with IndiGo. Type rating on the Airbus A320.',
    },
    {
      name: 'Air India',
      text: 'DGCA theory in India, flying at partner schools in India or the United States, licence conversion, then a type rating. Open to Indian citizens and OCI holders aged 18–30, minimum height 158 cm, 60% in 10+2 with 60% in each of English, Mathematics and Physics. NIOS certificates are accepted.',
    },
    {
      name: 'Akasa Air',
      text: 'SkyCadet launched in June 2026: DGCA ground school, CPL flight training and a Boeing 737 MAX type rating, with training at Skynex Aero in Jalgaon and Dunes Aviation Academy in Bhavnagar.',
    },
    {
      name: 'SpiceJet',
      text: 'A cadet programme through Spice Star Academy, with a Letter of Intent and a type rating on the Boeing 737 or Q400.',
    },
  ];

  return (
    <div>
      <Image
        src="/images/courses/cadet-pathway.webp"
        alt="Overview of cadet pilot programme pathways in India"
        width={960}
        height={540}
        className="mb-8 w-full rounded-[var(--radius-xl)]"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {programmes.map((p) => (
          <div
            key={p.name}
            className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)]"
          >
            <h3 className="type-h4 text-navy-700">{p.name}</h3>
            <p className="mt-2 type-small text-ink-muted text-pretty">{p.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded-[var(--radius-lg)] border border-line bg-cloud px-5 py-4 type-small text-ink-muted">
        Programme details, eligibility and fees change between intakes. Last reviewed December 2026 — always
        confirm current criteria with the airline before applying.
      </p>
    </div>
  );
}

/** Ground staff: career outcomes and salary expectations. */
export function GroundStaffSalary() {
  const roles = [
    { role: 'Customer service agent (check-in / boarding)', entry: '₹15,000–₹22,000', experienced: '₹28,000–₹40,000', employer: 'Airline or GHA' },
    { role: 'Ramp / baggage handling agent', entry: '₹14,000–₹20,000', experienced: '₹25,000–₹35,000', employer: 'Ground-handling company' },
    { role: 'Cargo operations assistant', entry: '₹16,000–₹22,000', experienced: '₹30,000–₹45,000', employer: 'Airline cargo or freight handler' },
    { role: 'Passenger service / special assistance', entry: '₹15,000–₹22,000', experienced: '₹28,000–₹38,000', employer: 'Airline or airport operator' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
            <IndianRupee size={20} className="text-sky-700" aria-hidden />
          </span>
          <div>
            <p className="type-kicker text-sky-700">SALARY &amp; CAREER GROWTH</p>
            <h3 className="type-h4 text-navy-700">What airport ground staff earn in India</h3>
          </div>
        </div>
        <p className="type-body text-ink-muted mb-6 max-w-[62ch] text-pretty">
          Pay varies by role, employer and city. Staff hired directly by an airline typically earn more than those employed through a ground-handling agency (GHA) such as Celebi, Bird Group or AISATS, though GHA roles are often the fastest way in.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Indicative monthly salary for airport ground staff roles in India</caption>
            <thead>
              <tr className="bg-navy-700 text-white">
                <th scope="col" className="px-4 py-3 type-kicker font-medium">Role</th>
                <th scope="col" className="px-4 py-3 type-kicker font-medium">Entry level</th>
                <th scope="col" className="px-4 py-3 type-kicker font-medium">After 4–5 years</th>
                <th scope="col" className="px-4 py-3 type-kicker font-medium hidden sm:table-cell">Typical employer</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r, i) => (
                <tr key={r.role} className={i % 2 ? 'bg-cloud' : 'bg-canvas'}>
                  <td className="px-4 py-3 text-sm font-medium text-navy-700">{r.role}</td>
                  <td className="px-4 py-3 text-sm text-ink font-mono">{r.entry}</td>
                  <td className="px-4 py-3 text-sm text-ink font-mono">{r.experienced}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted hidden sm:table-cell">{r.employer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Figures are indicative monthly gross salary ranges based on publicly listed job postings and industry reports (2024–2026). Actual pay depends on the airline, city, shift allowances, and whether the role is contractual or permanent.
        </p>
      </div>
      <div className="rounded-[var(--radius-xl)] border border-line bg-cloud p-6 md:p-8">
        <p className="type-kicker text-sky-700 mb-3">PROGRESSION PATH</p>
        <p className="type-body text-ink-muted text-pretty max-w-[62ch]">
          Most ground staff start in a GHA role at a domestic airport. With 2–3 years of experience and strong performance, moving to a direct airline position or a supervisory role is common. Senior team leads and duty managers at busy airports can earn ₹50,000–₹70,000 per month. Some staff later move into airline operations, training or airport management.
        </p>
      </div>
    </div>
  );
}

/** Commercial pilot: salary progression from first officer to captain. */
export function CplSalaryProgression() {
  const tiers = [
    { stage: 'First Officer (junior)', pay: '₹1–₹1.5 lakh/month', note: 'Newly type-rated, building hours at a regional or low-cost carrier' },
    { stage: 'First Officer (experienced)', pay: '₹2–₹3.5 lakh/month', note: 'After 2–4 years, with 2,000–4,000 hours total time' },
    { stage: 'Senior First Officer', pay: '₹3.5–₹5 lakh/month', note: 'Command upgrade eligible at most carriers' },
    { stage: 'Captain', pay: '₹5–₹8+ lakh/month', note: 'Varies significantly by airline tier and route network' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
            <IndianRupee size={20} className="text-sky-700" aria-hidden />
          </span>
          <div>
            <p className="type-kicker text-sky-700">SALARY &amp; CAREER GROWTH</p>
            <h3 className="type-h4 text-navy-700">What commercial pilots earn in India</h3>
          </div>
        </div>
        <p className="type-body text-ink-muted mb-6 max-w-[62ch] text-pretty">
          Pilot pay in India depends on the airline, aircraft type, seniority and flying hours logged each month. Low-cost carriers and full-service airlines have different pay structures, but the trajectory is the same: your salary rises steadily as you gain hours and move toward a captain&apos;s seat.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {tiers.map((t) => (
            <div key={t.stage} className="rounded-[var(--radius-lg)] border border-line bg-cloud p-5">
              <p className="font-mono text-lg font-semibold text-sky-700">{t.pay}</p>
              <p className="mt-1 font-semibold text-navy-700">{t.stage}</p>
              <p className="mt-2 text-sm text-ink-muted">{t.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Ranges are indicative and based on publicly reported pilot compensation data, airline recruitment notices and industry sources (2024–2026). Actual take-home pay varies with flying hours, allowances, employer and contract type. Full-service carriers like Air India and Vistara (now merged) typically pay at the higher end; regional carriers start lower but offer faster command upgrades.
        </p>
      </div>
    </div>
  );
}

/** Cadet: "No Maths or Physics in Class 12?" panel with link to CPL page. */
export function CadetNios() {
  return (
    <div className="rounded-[var(--radius-xl)] border border-dashed border-sky-300 bg-sky-50 p-6 md:p-8">
      <h3 className="type-h4 text-navy-700">No Maths or Physics in Class 12?</h3>
      <p className="mt-3 type-body text-ink-muted text-pretty">
        NIOS is a legitimate route, and Air India accepts National Institute of Open Schooling certificates — but
        it typically adds six months to a year, so start as early as possible.
      </p>
      <Link
        href="/courses/commercial-pilot"
        className="mt-4 inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:underline"
      >
        NIOS support in our CPL programme →
      </Link>
    </div>
  );
}
