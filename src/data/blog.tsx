import Link from 'next/link';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  category: 'Pilot Training' | 'Medicals' | 'Defence';
  author: string;
  datePublished: string; // ISO
  readingTime: string;
  /** One-line answer shown in a highlight box at the top */
  summary: string;
  /** Related course link */
  cta: { text: string; href: string; label: string };
  /** Optional link back to the pillar page */
  pillarLink?: { label: string; href: string };
  Body: () => React.ReactElement;
}

const AUTHOR = 'Future Wings Editorial Team';

function GroundSchoolBody() {
  return (
    <>
      <p>
        If you&apos;re searching for CPL ground classes, you&apos;ll see the words &ldquo;DGCA approved&rdquo; everywhere.
        Here&apos;s the truth: <strong>no CPL ground school in India is officially approved by the DGCA.</strong>
      </p>
      <p>
        The DGCA approves flying training organisations (the schools where you fly your 200 hours). It sets the syllabus
        and conducts the theory exams. It does not approve or certify the institutes that teach the theory.
      </p>
      <p>
        So if a ground school tells you it&apos;s &ldquo;DGCA approved&rdquo;, it&apos;s either confused or misleading
        you. Neither is a good sign for an institute you&apos;re trusting with your career.
      </p>
      <h2>What to check instead</h2>
      <h3>1. Who actually teaches?</h3>
      <p>
        Ask for the names and backgrounds of the instructors for each subject. Navigation and meteorology are best taught
        by people who&apos;ve used them in a real cockpit.
      </p>
      <h3>2. Real pass rates, with a basis</h3>
      <p>
        &ldquo;95% results&rdquo; means nothing without context. Ask how many students sat the exam, in which session,
        and how many passed on the first attempt.
      </p>
      <h3>3. Talk to current students</h3>
      <p>
        Not the two names the admissions team hands you. Ask in student groups, or visit and speak to the batch directly.
      </p>
      <h3>4. Full cost, in writing</h3>
      <p>
        Ask what&apos;s included: notes, mock tests, RTR(A) classes, doubt sessions. Ask what&apos;s extra: medicals, exam
        fees, documentation.
      </p>
      <h3>5. Do they guide you beyond the classroom?</h3>
      <p>
        Medicals, your DGCA computer number, flying school selection and documentation are where students lose the most
        time. Good guidance here saves months.
      </p>
      <h3>6. Online and offline options</h3>
      <p>If you can&apos;t move cities, check whether live online classes cover the same syllabus with the same faculty.</p>
      <h2>The bottom line</h2>
      <p>
        A syllabus aligned to the DGCA exams and teachers who know their subjects matter far more than a label on a
        banner. Choose the institute that answers your questions honestly, including the uncomfortable ones.
      </p>
    </>
  );
}

function MedicalBody() {
  return (
    <>
      <p>
        Before you fly, you have to prove you&apos;re fit to fly. In India, that means two medical certificates from the
        DGCA system: <strong>Class 2</strong> and <strong>Class 1</strong>. Here&apos;s how they differ and why the order
        matters.
      </p>
      <div className="not-prose grid gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
          <p className="type-kicker text-sky-700">STEP 1</p>
          <p className="mt-1 font-display text-lg font-semibold text-navy-700">Class 2 medical</p>
          <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-muted">
            <li><strong className="text-navy-700">What:</strong> an entry-level fitness examination.</li>
            <li><strong className="text-navy-700">Who:</strong> a DGCA-empanelled medical examiner, in most major cities.</li>
            <li><strong className="text-navy-700">When:</strong> as early as possible, ideally before you pay for any training.</li>
          </ul>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
          <p className="type-kicker text-sky-700">STEP 2</p>
          <p className="mt-1 font-display text-lg font-semibold text-navy-700">Class 1 medical</p>
          <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-muted">
            <li><strong className="text-navy-700">What:</strong> a detailed check of eyesight, hearing, heart, lungs and general health.</li>
            <li><strong className="text-navy-700">Where:</strong> only at select approved centres in India.</li>
            <li><strong className="text-navy-700">When:</strong> before you start flying training. No CPL without it.</li>
          </ul>
        </div>
      </div>
      <h2>Class 2: your first check</h2>
      <p>
        The Class 2 is the cheapest, fastest way to find out whether there&apos;s a medical issue that could stop you from
        becoming a pilot. Do it first.
      </p>
      <h2>Class 1: required for your CPL</h2>
      <p>
        Airline pilots renew their Class 1 medical regularly for their whole career, so staying fit is part of the job.
      </p>
      <h2>Common worries</h2>
      <h3>&ldquo;I wear glasses. Can I still fly?&rdquo;</h3>
      <p>
        Many pilots wear glasses or contact lenses. What matters is whether your vision meets the required standards with
        correction. Your medical examiner will tell you.
      </p>
      <h3>&ldquo;What if something is found?&rdquo;</h3>
      <p>
        Some issues are temporary or treatable. Others may need specialist review. That&apos;s exactly why you should do
        your Class 2 early, before spending lakhs on training.
      </p>
      <h3>&ldquo;Do I need both?&rdquo;</h3>
      <p>Yes. Most students take Class 2 first, then Class 1 before they fly.</p>
      <h2>Our advice</h2>
      <p>
        Book your Class 2 now, even if you&apos;re still in Class 12. It costs little, and it answers the most important
        question in your pilot journey: <em>am I fit to fly?</em>
      </p>
    </>
  );
}

function CpssBody() {
  return (
    <>
      <p>
        If you want to fly for the Indian Air Force, Army, Navy or Coast Guard, one test stands between you and the flying
        branch: the <strong>Computerised Pilot Selection System (CPSS)</strong>.
      </p>
      <h2>What is CPSS?</h2>
      <p>
        CPSS is a computer-based aptitude test taken during the SSB process by candidates who have opted for the flying
        branch. It was developed by DRDO to replace the older Pilot Aptitude Battery Test (PABT). It measures whether your
        brain and hands can handle the demands of military flying.
      </p>
      <h2>The rule that changes everything: one attempt</h2>
      <p>
        You can take CPSS <strong>only once in your life.</strong>
      </p>
      <ul>
        <li>If you don&apos;t clear it, you can never apply for a flying branch again.</li>
        <li>If you clear it but don&apos;t make the final merit list, you stay CPSS-qualified for future attempts.</li>
      </ul>
      <p>This is why walking in unprepared is the biggest mistake an aspirant can make.</p>
      <h2>What the test checks</h2>
      <h3>1. Cognitive ability (computer-based MCQs)</h3>
      <ul>
        <li>
          Reading cockpit instruments: compass, airspeed indicator, altimeter, attitude indicator, vertical speed
          indicator, turn coordinator
        </li>
        <li>Working out the aircraft&apos;s position and attitude from those instruments</li>
        <li>Spatial ability and spatial visualisation in 2D and 3D</li>
        <li>Numerical reasoning</li>
        <li>Verbal and non-verbal reasoning</li>
      </ul>
      <h3>2. Psychomotor skills (on a machine)</h3>
      <ul>
        <li>Coordinating a joystick and rudder pedals while tracking targets and handling several tasks at once</li>
      </ul>
      <h2>Can you really prepare for an aptitude test?</h2>
      <p>
        Yes. Instrument reading, spatial reasoning and coordination all get better with structured practice. Students who
        practise on CPSS-style setups usually feel calmer on test day, and calm candidates perform better.
      </p>
      <h2>A simple preparation plan</h2>
      <ol>
        <li><strong>Learn the six basic instruments</strong> until you can read them at a glance.</li>
        <li><strong>Practise spatial and reasoning questions</strong> every day under a timer.</li>
        <li><strong>Train your coordination</strong> on a CPSS-style machine or simulator.</li>
        <li><strong>Take full mock tests</strong> to build stamina and timing.</li>
        <li><strong>Prepare for the SSB itself.</strong> CPSS is one part of a bigger selection.</li>
      </ol>
    </>
  );
}

// ⚠️ publish dates: set to launch dates when the site goes live
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'is-cpl-ground-school-dgca-approved',
    title: "Is any CPL ground school “DGCA approved”? What to check before you pay",
    description:
      "No CPL ground school in India is DGCA approved. Here's what to check instead before you choose where to prepare for your DGCA exams.",
    keyword: 'CPL ground school DGCA approved',
    category: 'Pilot Training',
    author: AUTHOR,
    datePublished: '2026-11-27',
    readingTime: '4 min read',
    summary:
      'No. The DGCA approves flying schools and conducts the exams, but it does not approve ground schools. Judge an institute by its teachers, real pass rates and honesty about costs.',
    cta: {
      text: 'Want an honest second opinion on your plan? Book a free counselling call with the Future Wings team.',
      href: '/courses/commercial-pilot',
      label: 'See the CPL programme',
    },
    pillarLink: { label: 'Read the full step-by-step pilot guide', href: '/how-to-become-a-pilot' },
    Body: GroundSchoolBody,
  },
  {
    slug: 'class-1-vs-class-2-medical',
    title: 'Class 1 vs Class 2 medical: what every pilot aspirant should know',
    description:
      'The two DGCA medicals explained in plain words: what each one is, which comes first, and why you should do your Class 2 before paying for training.',
    keyword: 'class 1 class 2 medical DGCA',
    category: 'Medicals',
    author: AUTHOR,
    datePublished: '2026-11-27',
    readingTime: '4 min read',
    summary:
      'Do your Class 2 first, with a DGCA-empanelled doctor, before you pay for training. Complete your Class 1 at an approved centre before you start flying.',
    cta: {
      text: 'Not sure how to book your medical? We guide every student through both medicals.',
      href: '/how-to-become-a-pilot#medicals',
      label: 'Read the full pilot guide',
    },
    pillarLink: { label: 'Read the full step-by-step pilot guide', href: '/how-to-become-a-pilot' },
    Body: MedicalBody,
  },
  {
    slug: 'cpss-one-attempt-explained',
    title: 'CPSS explained: the one-attempt test for Air Force pilots',
    description:
      'What the Computerised Pilot Selection System tests, why you only get one attempt, and how to prepare before your SSB.',
    keyword: 'CPSS test preparation',
    category: 'Defence',
    author: AUTHOR,
    datePublished: '2026-11-27',
    readingTime: '5 min read',
    summary:
      'CPSS tests instrument reading, spatial reasoning and hand-eye coordination. You get one attempt in your life, so structured practice before your SSB matters.',
    cta: {
      text: 'Your one attempt deserves proper preparation. Join the next CPSS batch, mentored by Capt/Wg. Cdr (Retd.) Rohit Kadyan.',
      href: '/cpss',
      label: 'See CPSS coaching',
    },
    pillarLink: { label: 'Read the full step-by-step pilot guide', href: '/how-to-become-a-pilot' },
    Body: CpssBody,
  },
];

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Small inline link helper for post bodies. */
export function PostLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href}>{children}</Link>;
}
