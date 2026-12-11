/**
 * Long-form content for each course page. Copy comes from content/courses/*.md.
 * Facts (fees, ages, durations) mirror content/_site-facts.md. Never invent values:
 * unknown fees stay null and render as "shared on your counselling call".
 */
import {
  Clock,
  MonitorSmartphone,
  PlaneTakeoff,
  GraduationCap,
  Compass,
  CloudSun,
  Scale,
  Cog,
  Cpu,
  Radio,
  Building2,
  Globe2,
  Package,
  UserCheck,
  CalendarDays,
  Wallet,
  BadgeCheck,
  Users,
  Gauge,
  Brain,
  Joystick,
  Target,
  Smile,
  Sparkles,
  Languages,
  Ticket,
  Luggage,
  ShieldCheck,
  Headset,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';
import type { CourseId, FeeRow as CourseFeeRow } from '@/data/courses';
import { CPL_FEE_TABLE, CPL_FEE_TOTAL } from '@/data/courses';
import type { Step } from '@/components/page/StepTimeline';
import type { Faq } from '@/components/page/FaqBlock';

export interface Subject {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export interface CoursePageData {
  id: CourseId;
  path: string;
  crumb: string;
  meta: { title: string; description: string };
  hero: { kicker: string; title: string; intro: string; primaryLabel: string };
  glance: { icon: LucideIcon; label: string; value: string }[];
  overview: { title: string; paragraphs: string[] };
  eligibility: { title: string; items: string[]; note?: string };
  curriculum: { kicker: string; title: string; intro?: string; subjects?: Subject[]; list?: string[] };
  steps: { title: string; intro?: string; items: Step[] };
  fees: {
    title: string;
    intro?: string;
    tables?: { caption: string; rows: { num?: string; label: string; amount: string }[]; total?: { label: string; amount: string } }[];
    notes?: string[];
    /** true when the fee is not public yet */
    onCall?: boolean;
  };
  outcomes: { kicker: string; title: string; intro?: string; tiles: { icon: LucideIcon; title: string; text?: string }[]; note?: string };
  testimonialIds: string[];
  faqs: Faq[];
  cta: { heading: string; text: string };
  waKey: 'cpl' | 'a320' | 'cpss' | 'cabinCrew' | 'groundStaff' | 'adapt' | 'cadet';
}

const toRows = (rows: CourseFeeRow[]) => rows.map((r) => ({ num: r.num, label: r.milestone, amount: r.amount }));

export const COURSE_PAGES: Record<CourseId, CoursePageData> = {
  // ────────────────────────────────────────────────────────────────────────────
  cpl: {
    id: 'cpl',
    path: '/courses/commercial-pilot',
    crumb: 'Commercial Pilot (CPL)',
    meta: {
      title: 'Commercial Pilot Licence (CPL) Ground Classes in Dehradun · DGCA Prep',
      description:
        '3-month Directorate General of Civil Aviation (DGCA) ground school (online or offline), then 200 hours of flying at partner schools. Eligibility, subjects, fees and next batch.',
    },
    hero: {
      kicker: 'FLAGSHIP PROGRAMME',
      title: 'Commercial Pilot Licence (CPL) ground classes in Dehradun',
      intro:
        'Three months of DGCA ground school, online or in Dehradun. Then 200 hours of flying at a partner school in India or abroad. One mentor from start to licence.',
      primaryLabel: 'Book Free Counselling',
    },
    glance: [
      { icon: Clock, label: 'Ground school', value: '~3 months' },
      { icon: MonitorSmartphone, label: 'Mode', value: 'Online & offline' },
      { icon: PlaneTakeoff, label: 'Flying', value: '200 hours' },
      { icon: GraduationCap, label: 'Eligibility', value: '10+2 with PCM' },
    ],
    overview: {
      title: 'Two phases. One goal: your commercial pilot licence.',
      paragraphs: [
        'Every commercial pilot in India goes through the same two phases. First, you clear the DGCA theory exams. Then you complete at least 200 hours of flying and pass your skill tests.',
        'At Future Wings, phase one happens with us: an exam-focused ground school built on strong concepts, so you clear your papers on the first attempt. For phase two, we help you choose and join a reputed partner flying school in India or abroad, and we stay in touch until your licence is in your hand.',
      ],
    },
    eligibility: {
      title: 'Can I become a pilot?',
      items: [
        "Passed 10+2 with Physics and Mathematics. If you didn't take these subjects, you can clear them through NIOS.",
        'At least 17 years old to start training (a CPL is issued from age 18).',
        'Class 2 medical, then Class 1 medical, from DGCA-empanelled medical examiners.',
        'A DGCA computer number, your ID for all DGCA exams. We help you apply.',
        'Good English. It is the language of aviation worldwide.',
      ],
      note: "Not sure about your medical? Get the Class 2 done early. It's the cheapest way to know you're fit to fly before you invest.",
    },
    curriculum: {
      kicker: 'GROUND SCHOOL',
      title: 'Six subjects, taught for understanding.',
      intro:
        "Our ground school covers every DGCA-mandated subject. We teach how things actually work in a real cockpit, because that's what makes answers stick on exam day.",
      subjects: [
        {
          icon: Compass,
          title: 'Air Navigation',
          items: [
            'Shape of the Earth, convergency and departure, time',
            'Charts and map reading',
            'Position fixing and plotting',
            'Flight planning and calculations',
            'Radio navigation systems',
            'How navigation is flown today with GPS and FMS',
          ],
        },
        {
          icon: CloudSun,
          title: 'Aviation Meteorology',
          items: [
            'Atmosphere, clouds and tropical systems',
            'Weather systems and atmospheric physics',
            'Reading METARs, TAFs and weather charts',
            'Weather hazards and how to avoid them',
            'Real-world weather decisions and dispatch coordination',
          ],
        },
        {
          icon: Scale,
          title: 'Air Regulations',
          items: [
            'Definitions and flight planning rules',
            'DGCA rules and regulations',
            'ICAO annexes and standards',
            'Aviation law, procedures and documentation',
            'Applying regulations in real flying',
          ],
        },
        {
          icon: Cog,
          title: 'Technical General',
          items: [
            'Aircraft systems: hydraulic, pneumatic, electrical',
            'Engines and propulsion',
            'Flight instruments and avionics',
            'Aircraft performance',
            'Common technical issues and how systems behave in real aircraft',
          ],
        },
        {
          icon: Cpu,
          title: 'Technical Specific',
          items: ['Type-specific aircraft knowledge', 'Advanced systems integration', 'Preparation for future type rating'],
        },
        {
          icon: Radio,
          title: 'RTR(A): Radio Telephony Restricted (Aeronautical)',
          items: [
            'Radio procedures for controlled and uncontrolled airspace',
            'ICAO phraseology and correct RT terms',
            'Practical ATC communication scenarios',
            'Clear, confident radio calls',
          ],
        },
      ],
    },
    steps: {
      title: 'Your path from enrolment to licence',
      items: [
        { title: 'Counselling & eligibility check', text: 'We check your marks, age and medical plan.' },
        { title: 'Medicals & DGCA computer number', text: 'We guide you through Class 2, Class 1 and the paperwork.' },
        { title: 'Ground school', meta: '~3 MONTHS', text: 'Live classes, notes, mock tests and doubt sessions.' },
        { title: 'DGCA exams', text: 'Subject by subject, aiming for a first-attempt pass.' },
        { title: 'Flying school induction', text: 'We help you pick and join a reputed partner school in India or abroad.' },
        {
          title: '200 hours of flying',
          meta: '~10–12 MONTHS',
          text: 'Including 100 hours as pilot-in-command, 20 hours cross-country, 10 hours instrument and 5 hours night flying.',
        },
        { title: 'Skill tests, RTR(A) and licence', text: 'Final checks, documentation and your CPL.' },
      ],
    },
    fees: {
      title: 'Clear fees, paid as you progress.',
      intro:
        'Join only for ground school, or take the full programme. The full CPL fee is paid in 8 milestones linked to your flying progress.',
      tables: [
        {
          caption: 'CPL ground school fees',
          rows: [
            { num: 'A', label: 'Ground school (online or offline), about 3 months', amount: '₹1,50,000' },
            { num: 'B', label: 'Ground school with PG accommodation in Dehradun', amount: '₹1,75,000' },
          ],
        },
        {
          caption: 'Full CPL programme: milestone payments',
          rows: toRows(CPL_FEE_TABLE),
          total: { label: 'Total course fee', amount: CPL_FEE_TOTAL },
        },
      ],
      notes: [
        'Registration of ₹5,000 is adjusted in the ground school fee.',
        'Medical tests, DGCA exam fees, visa charges and government fees are paid separately. We give you the full list on your counselling call.',
      ],
    },
    outcomes: {
      kicker: 'CAREERS & SALARY',
      title: 'Where a CPL takes you — and what pilots earn',
      intro: "India's airlines keep growing their fleets, and every new aircraft needs pilots. A Commercial Pilot Licence is your entry ticket.",
      tiles: [
        { icon: Building2, title: 'Indian airlines', text: 'Domestic carriers recruit CPL holders as cadets and junior First Officers after type rating.' },
        { icon: Globe2, title: 'International airlines', text: 'Carriers abroad recruit trained Indian pilots.' },
        { icon: Package, title: 'Charter & cargo', text: 'Business aviation and air freight operators.' },
        { icon: UserCheck, title: 'Flight instructor', text: 'Build hours and experience while teaching others to fly.' },
      ],
      note: "After your CPL, airlines usually require a type rating on the aircraft you'll fly. We guide you on when and where to do it.",
    },
    testimonialIds: ['vivaan-singh', 'priyanshi-verma', 'aarav-sharma', 'ananya-kapoor'],
    faqs: [
      { question: 'Is Future Wings a flying school?', answer: 'No. We run the ground school and guide your whole journey. Flying happens at a partner flying school.' },
      { question: 'Which flying schools do you work with?', answer: 'We place students with reputed flying schools in India and abroad. You can see some of them on our homepage. We help you choose the one that fits your budget, location and goals.' },
      { question: 'Can I do ground school online?', answer: 'Yes. Live online classes cover the same syllabus with the same faculty.' },
      { question: 'How many attempts do I get for DGCA exams?', answer: 'DGCA exams are held several times a year and can be retaken, but each attempt costs time and money. Our classes are built to help you pass on the first attempt.' },
      { question: 'When should I do my Class 1 medical?', answer: "Do your Class 2 first. Then complete your Class 1 before you begin flying training. It's required for your CPL." },
      { question: 'How long does the whole CPL take?', answer: 'Roughly 3 months of ground school plus about 10 to 12 months of flying, depending on weather and your progress.' },
      { question: 'Is there an upper age limit?', answer: "There's no fixed upper age limit for a CPL, as long as you clear the DGCA medicals. Airline hiring can be more competitive for older candidates. We'll talk through this honestly on your call." },
    ],
    cta: {
      heading: 'Start with a free eligibility check.',
      text: "15 minutes on the phone. We'll tell you if you're eligible, what it will cost, and what to do first.",
    },
    waKey: 'cpl',
  },

  // ────────────────────────────────────────────────────────────────────────────
  a320: {
    id: 'a320',
    path: '/courses/a320-cadet-pilot',
    crumb: 'A320 Cadet & First Officer',
    meta: {
      title: 'A320 Cadet & First Officer Pathway',
      description:
        'Two routes to an A320 flight deck: a 24-month cadet programme (age 18–29) and direct entry for licensed pilots. Eligibility, selection and pay.',
    },
    hero: {
      kicker: 'INTERNATIONAL PATHWAY · 2026',
      title: 'Two routes to an A320 flight deck',
      intro:
        'Start from zero with a 24-month cadet programme, or join directly as a First Officer if you already have the hours. Future Wings prepares you for every stage of selection.',
      primaryLabel: 'Check My Eligibility',
    },
    glance: [
      { icon: Users, label: 'Cadet age', value: '18–29' },
      { icon: CalendarDays, label: 'Cadet training', value: '24 months' },
      { icon: BadgeCheck, label: 'Direct entry age', value: 'Under 50' },
      { icon: Wallet, label: 'Training stipend', value: 'AED 5,000/mo' },
    ],
    overview: {
      title: 'Choose your route',
      paragraphs: [
        "Whether you already hold a CPL with type experience or you're starting your aviation career from the ground up, there's a defined pathway to a First Officer seat.",
      ],
    },
    eligibility: {
      title: 'Who can apply',
      items: [
        'Cadet Programme: age 18 to 29 at the time of application.',
        'Direct Entry Route A: 2,000 total hours, including 1,500 multi-crew glass cockpit hours and 500 hours on the A320.',
        'Direct Entry Route B: 1,500 total hours, including 1,000 hours on the A320 family.',
        'Direct Entry: under 50 years of age on the joining date.',
        'Class 1 medical for all candidates.',
      ],
    },
    curriculum: {
      kicker: 'HOW WE HELP',
      title: 'Preparation for every selection stage',
      list: [
        'Aptitude and COMPASS-style practice',
        'Maths and physics revision',
        'Group exercise and interview drills',
        'Document and application guidance',
      ],
    },
    steps: {
      title: 'Cadet selection: six stages',
      items: [
        { title: 'Application & online assessment', meta: '2–4 WEEKS', text: 'Eligibility screening and an aptitude test.' },
        { title: 'Maths & physics assessment', meta: '2–4 WEEKS', text: 'An academic skills test.' },
        { title: 'COMPASS assessment centre', meta: '2–6 WEEKS', text: 'Psychometric and pilot aptitude testing.' },
        { title: 'Interviews & group exercises', text: 'Communication, teamwork and leadership.' },
        { title: 'Medical & documents', meta: '1–2 MONTHS', text: 'Class 1 medical examination and compliance checks.' },
        { title: 'Offer & training', meta: '24 MONTHS', text: 'Receive your training offer and begin the cadet journey, followed by 4–6 months of line and airline training.' },
      ],
    },
    fees: { title: 'Programme costs', onCall: true },
    outcomes: {
      kicker: 'PAY & BENEFITS',
      title: 'Your pay climbs as you do',
      tiles: [
        { icon: Building2, title: 'Housing allowance' },
        { icon: Globe2, title: 'Layover and meal allowances' },
        { icon: Package, title: 'Relocation support' },
        { icon: Wallet, title: 'Flying pay and operational allowances' },
      ],
    },
    testimonialIds: ['ajay-thakur', 'adiya-mehra'],
    faqs: [
      { question: 'Do I need a licence to apply for the cadet programme?', answer: 'No. The cadet route is for beginners aged 18 to 29.' },
      { question: 'Is the training paid for?', answer: 'Cadets receive a monthly stipend during training. We explain the full terms on your counselling call.' },
      { question: 'What is COMPASS?', answer: 'A computer-based pilot aptitude and psychometric test used by many airlines to select cadets. We help you practise for it.' },
    ],
    cta: {
      heading: 'Find out which route fits you.',
      text: "Send us your age, qualifications and flying hours (if any). We'll tell you where you stand.",
    },
    waKey: 'a320',
  },

  // ────────────────────────────────────────────────────────────────────────────
  cpss: {
    id: 'cpss',
    path: '/cpss',
    crumb: 'CPSS Coaching',
    meta: {
      title: 'Computerised Pilot Selection System (CPSS) Coaching in Dehradun · One Attempt, Get It Right',
      description:
        'You get one Computerised Pilot Selection System (CPSS) attempt in your life. Machine-style practice, cognitive drills and SSB guidance from Capt/Wg. Cdr (Retd.) Rohit Kadyan.',
    },
    hero: {
      kicker: 'AIR FORCE · ARMY · NAVY · COAST GUARD',
      title: 'Computerised Pilot Selection System (CPSS) coaching in Dehradun. One attempt. Get it right.',
      intro:
        "The Computerised Pilot Selection System decides who flies for India’s armed forces, and you only get one try. Prepare with Capt/Wg. Cdr (Retd.) Rohit Kadyan and machine-style practice.",
      primaryLabel: 'Join the Next CPSS Batch',
    },
    glance: [
      { icon: Target, label: 'Attempts allowed', value: 'One in a lifetime' },
      { icon: Brain, label: 'Part 1', value: 'Cognitive tests' },
      { icon: Joystick, label: 'Part 2', value: 'Psychomotor test' },
      { icon: ShieldCheck, label: 'Mentor', value: 'Ex-IAF Wing Cdr' },
    ],
    overview: {
      title: 'One test. One chance. A whole career.',
      paragraphs: [
        'The Computerised Pilot Selection System (CPSS) is taken during your SSB for the flying branch of the Air Force, Army, Navy and Coast Guard. It was developed by DRDO to replace the older Pilot Aptitude Battery Test (PABT), and it measures how your brain and hands work together under pressure.',
      ],
    },
    eligibility: {
      title: 'Who should join',
      items: [
        "NDA, AFCAT, CDS and Navy or Coast Guard aspirants who've opted for the flying branch.",
        'Candidates with an SSB date coming up.',
        'Anyone who wants to know where they stand before using their one attempt.',
      ],
    },
    curriculum: {
      kicker: 'HOW WE PREPARE YOU',
      title: 'Practice that feels like the real thing.',
      subjects: [
        { icon: Joystick, title: 'Machine-style practice', items: ['Repeated sessions on setups that mirror the real test'] },
        { icon: Gauge, title: 'Instrument-reading drills', items: ['Read six cockpit instruments at a glance'] },
        { icon: Brain, title: 'Cognitive test series', items: ['Timed mock tests for every section'] },
        { icon: ShieldCheck, title: 'SSB guidance', items: ['Interview and conduct advice from an officer who knows the system'] },
        { icon: Target, title: 'Progress tracking', items: ["Weekly scores so you know when you're ready"] },
      ],
    },
    steps: {
      title: 'How CPSS coaching works',
      items: [
        { title: 'Free assessment call', text: 'We check your SSB timeline and where you stand today.' },
        { title: 'Instrument basics', text: 'Learn the six cockpit instruments until you read them at a glance.' },
        { title: 'Cognitive drills', text: 'Spatial, numerical and reasoning practice under a timer, every day.' },
        { title: 'Machine practice', text: 'Coordination sessions on CPSS-style setups.' },
        { title: 'Full mock tests', text: 'Build stamina and timing for the real test day.' },
      ],
    },
    fees: { title: 'Batch details & fees', onCall: true },
    outcomes: {
      kicker: 'THE TEST',
      title: 'Two parts: your mind and your hands.',
      tiles: [],
    },
    testimonialIds: [],
    faqs: [
      { question: 'Can I retake CPSS if I fail?', answer: "No. CPSS is a once-in-a-lifetime test for the flying branch. That's why practice before the real test matters so much." },
      { question: 'When is CPSS taken?', answer: "During your SSB process, for candidates who've opted for the flying branch." },
      { question: "I've cleared CPSS but wasn't selected. Do I need to take it again?", answer: 'No. Once you clear CPSS, you stay qualified for future attempts.' },
      { question: 'Can practice really improve my score?', answer: 'Yes. Instrument reading, spatial reasoning and coordination all improve with structured, repeated practice.' },
    ],
    cta: {
      heading: 'Use your one attempt wisely.',
      text: "Book a free call. We'll check where you stand and how much practice you need before your SSB.",
    },
    waKey: 'cpss',
  },

  // ────────────────────────────────────────────────────────────────────────────
  'cabin-crew': {
    id: 'cabin-crew',
    path: '/courses/cabin-crew',
    crumb: 'Cabin Crew',
    meta: {
      title: 'Cabin Crew Course in Dehradun | Airline Interview Prep',
      description:
        '5–6 month cabin crew training: grooming, airline interview prep, service and safety. Age 18–27, 10+2 pass. 100% placement assistance.',
    },
    hero: {
      kicker: '5–6 MONTHS · AIRLINE INTERVIEW READY',
      title: 'Cabin crew course in Dehradun',
      intro:
        'Grooming, service, safety and confidence. We train you for the airline interview room and for the aircraft cabin after it.',
      primaryLabel: 'Book Free Counselling',
    },
    glance: [
      { icon: Clock, label: 'Duration', value: '5–6 months' },
      { icon: Users, label: 'Age', value: '18–27 years' },
      { icon: GraduationCap, label: 'Qualification', value: '10+2 pass' },
      { icon: Briefcase, label: 'Placement', value: '100% assistance' },
    ],
    overview: {
      title: "Training that's 100% airline-focused.",
      paragraphs: [
        'No filler classes. Every session is built around what airlines look for on assessment day: your grooming, your English, your composure and the way you treat people. You’ll practise mock interviews until walking into the real one feels routine.',
      ],
    },
    eligibility: {
      title: 'Eligibility',
      items: ['Age 18 to 27 years.', '10+2 pass from any recognised board.', 'Fluent communication in English and Hindi.', 'Well-groomed, with a positive attitude.'],
      note: 'Airlines also have height, weight and medical standards. We check these with you on your counselling call.',
    },
    curriculum: {
      kicker: 'WHAT YOU’LL LEARN',
      title: 'Everything assessors look for',
      subjects: [
        { icon: Sparkles, title: 'Grooming & presence', items: ['Grooming and professional styling to airline uniform standards', 'Confidence building and body language', 'Personality development and soft skills'] },
        { icon: Languages, title: 'Communication', items: ['Spoken English and in-flight announcements', 'Resume building and communication'] },
        { icon: Smile, title: 'Service', items: ['Customer service and passenger handling', 'Complete airport and aircraft knowledge'] },
        { icon: ShieldCheck, title: 'Safety', items: ['Safety procedures and emergency awareness'] },
        { icon: Users, title: 'Interview readiness', items: ['Airline interview preparation, group discussions and mock interviews'] },
      ],
    },
    steps: {
      title: 'How the programme works',
      items: [
        { title: 'Counselling & profile check', text: 'Age, height, education and communication, matched to airline standards.' },
        { title: 'Grooming & communication', text: 'Uniform standards, posture, spoken English and announcements.' },
        { title: 'Service & safety training', text: 'Passenger handling, in-flight service flow and emergency awareness.' },
        { title: 'Mock interviews', text: 'Group discussions and HR rounds, repeated with feedback until you are consistent.' },
        { title: 'Placement support', text: 'Interview referrals, vacancy alerts and continued mentoring.' },
      ],
    },
    fees: { title: 'Course fee', onCall: true },
    outcomes: {
      kicker: 'PLACEMENT SUPPORT',
      title: 'We stay with you until the offer',
      tiles: [
        { icon: Briefcase, title: '100% placement assistance' },
        { icon: Users, title: 'Rigorous mock interview sessions' },
        { icon: BadgeCheck, title: 'Resume building and interview referrals' },
        { icon: Globe2, title: 'Vacancy alerts for domestic and international airlines' },
      ],
      note: 'Final selection is made by the airline. We prepare you to give your best in every round.',
    },
    testimonialIds: [],
    faqs: [
      { question: 'Do I need to be a graduate?', answer: 'No. A 10+2 pass from any recognised board is enough.' },
      { question: 'Is there a height requirement?', answer: "Airlines set their own height and weight standards. We'll check your profile against them on the call." },
      { question: 'Will I get a job after the course?', answer: 'We give 100% placement assistance: interview preparation, referrals and vacancy alerts. Selection is decided by the airline.' },
      { question: 'Can boys join?', answer: 'Yes. Airlines recruit both men and women as cabin crew.' },
    ],
    cta: {
      heading: "Find out if you're airline-ready.",
      text: "Book a free counselling call. We'll check your eligibility and tell you exactly what to work on.",
    },
    waKey: 'cabinCrew',
  },

  // ────────────────────────────────────────────────────────────────────────────
  'ground-staff': {
    id: 'ground-staff',
    path: '/courses/ground-staff',
    crumb: 'Airport Ground Staff',
    meta: {
      title: 'Airport Ground Staff Course in Dehradun',
      description:
        '4–5 month airport operations training: check-in (DCS), baggage, ramp safety, customer service. Age 18–27. 100% placement assistance.',
    },
    hero: {
      kicker: '4–5 MONTHS · AIRPORT OPERATIONS',
      title: 'Airport ground staff course in Dehradun',
      intro:
        'Check-in, boarding, baggage and passenger care. Practical training for real airport jobs, taught by airport operations professionals.',
      primaryLabel: 'Book Free Counselling',
    },
    glance: [
      { icon: Clock, label: 'Duration', value: '4–5 months' },
      { icon: Users, label: 'Age', value: '18–27 years' },
      { icon: GraduationCap, label: 'Qualification', value: '10+2 or graduate' },
      { icon: Briefcase, label: 'Placement', value: '100% assistance' },
    ],
    overview: {
      title: 'Every passenger journey starts with ground staff.',
      paragraphs: [
        'Before anyone boards a flight, ground staff check them in, tag their bags, guide them through security and get them to the gate on time. This course trains you for those roles with practical, airport-focused lessons and no unrelated extra classes.',
      ],
    },
    eligibility: {
      title: 'Eligibility',
      items: ['Age 18 to 27 years.', '10+2 or graduate from any recognised board or university.', 'Fluent communication in English and Hindi.', 'Professional, well-groomed and positive.'],
    },
    curriculum: {
      kicker: 'WHAT YOU’LL LEARN',
      title: 'Built around real airport roles',
      subjects: [
        { icon: Ticket, title: 'Passenger handling', items: ['Passenger handling and ticketing on Departure Control Systems (DCS)', 'Check-in and boarding procedures'] },
        { icon: Luggage, title: 'Baggage & ramp', items: ['Baggage handling and ramp operations safety'] },
        { icon: ShieldCheck, title: 'Airport systems', items: ['Airport systems and security'] },
        { icon: Headset, title: 'Customer service', items: ['Customer service and conflict resolution'] },
        { icon: Sparkles, title: 'Professional skills', items: ['Personality development, soft skills and grooming', 'Professional resume building and corporate skills'] },
      ],
    },
    steps: {
      title: 'How the programme works',
      items: [
        { title: 'Counselling & profile check', text: 'We match your background to the airport roles that fit you.' },
        { title: 'Airport operations training', text: 'Check-in, boarding, DCS, baggage and ramp safety.' },
        { title: 'Customer service practice', text: 'Role-play at the counter, including difficult passengers.' },
        { title: 'Mock interviews', text: 'Airport and ground-handling interview rounds with feedback.' },
        { title: 'Placement support', text: 'Vacancy alerts from airlines, airports and ground-handling companies.' },
      ],
    },
    fees: { title: 'Course fee', onCall: true },
    outcomes: {
      kicker: 'CAREERS & SALARY',
      title: 'Roles, salary and career growth',
      tiles: [
        { icon: Ticket, title: 'Customer service agent', text: 'Check-in and boarding' },
        { icon: Luggage, title: 'Ground handling & ramp', text: 'Baggage and ramp operations staff' },
        { icon: Building2, title: 'Ticketing & reservations', text: 'Airline sales and reservation desks' },
        { icon: Headset, title: 'Passenger assistance', text: 'Terminal operations and special assistance' },
      ],
      note: 'Final selection is made by the employer.',
    },
    testimonialIds: [],
    faqs: [
      { question: 'Can graduates join?', answer: 'Yes. Both 10+2 pass students and graduates can join.' },
      { question: "What's the difference between cabin crew and ground staff?", answer: 'Cabin crew work on board the aircraft. Ground staff work in the airport: check-in, boarding, baggage and passenger services.' },
      { question: 'Do I need to know computers?', answer: 'Basic computer use helps. We teach the airport systems (DCS) from scratch.' },
      { question: 'Where can I work after this course?', answer: 'Airlines, airports and ground-handling companies across India.' },
    ],
    cta: {
      heading: 'Start your airport career.',
      text: "Book a free call. We'll explain the roles and how quickly you can be interview-ready.",
    },
    waKey: 'groundStaff',
  },

  // ────────────────────────────────────────────────────────────────────────────
  adapt: {
    id: 'adapt',
    path: '/courses/airline-pilot-selection-adapt',
    crumb: 'ADAPT & Airline Selection',
    meta: {
      title: 'ADAPT Preparation · Airline Pilot Selection',
      description:
        'Structured ADAPT, CASS and COMPASS preparation for cadet and direct-entry airline pilot selection. Mock assessments, scored feedback.',
    },
    hero: {
      kicker: 'AIRLINE PILOT SELECTION',
      title: 'Clear the test that stops most people.',
      intro:
        "Most cadet applicants are not rejected for poor flying. They're rejected at the aptitude screen, long before anyone looks at a logbook.",
      primaryLabel: 'Book Free Counselling',
    },
    glance: [
      { icon: Brain, label: 'Focus', value: 'ADAPT, CASS, COMPASS' },
      { icon: Target, label: 'For', value: 'Cadet & direct-entry' },
      { icon: Gauge, label: 'Method', value: 'Mock assessments & coaching' },
      { icon: Users, label: 'Details', value: 'On counselling call' },
    ],
    overview: {
      title: 'What the ADAPT test actually is',
      paragraphs: [
        'ADAPT is a specialist aviation psychometric platform from Symbiotics, aligned with IATA, ICAO and EASA guidelines. It measures the core eight ICAO pilot competencies and is used by airlines and training organisations for both cadet and direct-entry selection. The battery combines cognitive reasoning tests, a personality questionnaire, a multitasking tool, coordination tests and knowledge assessments. IndiGo uses it in its cadet pilot programme.',
        "It isn't a syllabus you can memorise. ADAPT reports Sten scores and a \"Learning Scale\" that tracks how quickly a candidate improves — the test is partly measuring how fast you adapt, not only what you already know. That is exactly what structured practice changes.",
      ],
    },
    eligibility: {
      title: 'Who this is for',
      items: [
        'Class 12 students preparing a cadet pilot application',
        'CPL holders preparing for direct-entry airline selection',
        'Anyone with an ADAPT, CASS or COMPASS assessment already booked',
        "Candidates who've been rejected once and still don't know why",
      ],
    },
    curriculum: {
      kicker: 'WHAT WE COVER',
      title: 'Eight areas of structured practice',
      list: [
        'Numerical and verbal reasoning under hard time limits',
        'Spatial awareness and 3D orientation',
        'Psychomotor coordination and multitasking',
        'Working memory and workload management',
        'Aviation knowledge and applied physics',
        'The personality questionnaire — answering honestly and consistently across hundreds of items',
        'Full mock assessments under exam conditions, with scored feedback',
        'Group task and panel interview practice',
      ],
    },
    steps: {
      title: '',
      items: [],
    },
    fees: { title: 'Course fee', onCall: true },
    outcomes: {
      kicker: '',
      title: '',
      tiles: [],
    },
    testimonialIds: [],
    faqs: [],
    cta: {
      heading: 'Find out where you stand.',
      text: "Book a free call. We'll assess your profile and tell you what to work on before your assessment day.",
    },
    waKey: 'adapt',
  },

  // ────────────────────────────────────────────────────────────────────────────
  cadet: {
    id: 'cadet',
    path: '/courses/cadet-pilot-preparation',
    crumb: 'Cadet Pilot Preparation',
    meta: {
      title: 'Cadet Pilot Programme Preparation',
      description:
        'Eligibility audit, Class 1 medical readiness, ADAPT preparation and honest guidance for IndiGo, Air India, Akasa and SpiceJet cadet programmes.',
    },
    hero: {
      kicker: 'CADET PILOT PROGRAMMES',
      title: "Before you spend a crore, find out if you're eligible.",
      intro:
        "A cadet seat is one of the largest financial commitments a family makes. We help you work out which programme fits you, whether you qualify, and what the selection really involves.",
      primaryLabel: 'Book Free Counselling',
    },
    glance: [
      { icon: Target, label: 'Focus', value: 'Cadet programme readiness' },
      { icon: Users, label: 'For', value: 'Students & parents' },
      { icon: ShieldCheck, label: 'Includes', value: 'Medical & eligibility audit' },
      { icon: Brain, label: 'Details', value: 'On counselling call' },
    ],
    overview: {
      title: 'What a cadet programme is',
      paragraphs: [
        "A self-funded route from zero flying experience to an airline First Officer seat — ground school, CPL flight training, then a type rating on the airline's aircraft. You apply through the airline or its partner school, clear selection, and sign a Letter of Intent.",
      ],
    },
    eligibility: {
      title: 'Two things most people learn too late',
      items: [
        "Your medical deadline differs by airline. Akasa, SpiceJet and IndiGo accept a Class 2 medical at selection; IndiGo and Air India want the Class 1 before training begins. Discovering a Class 1 problem after you've paid is the most expensive mistake in this process — we send you for it first.",
        "Finishing isn't the same as a job. SpiceJet's academy calls it an assured job; Akasa's page says finishing does not guarantee one. Read your contract before you sign, and we'll read it with you.",
      ],
    },
    curriculum: {
      kicker: 'WHAT WE COVER',
      title: 'From eligibility to interview day',
      list: [
        'Eligibility audit against every live programme',
        'Class 1 medical readiness',
        'NIOS planning where needed',
        'ADAPT preparation',
        'Group task and interview practice',
        'Document preparation',
        'An honest conversation with parents about cost and loan options',
      ],
    },
    steps: {
      title: '',
      items: [],
    },
    fees: { title: 'Programme fee', onCall: true },
    outcomes: {
      kicker: '',
      title: '',
      tiles: [],
    },
    testimonialIds: [],
    faqs: [],
    cta: {
      heading: 'Start with the facts, not the brochure.',
      text: "Book a free call. We'll check your eligibility against every live cadet programme and tell you exactly where you stand.",
    },
    waKey: 'cadet',
  },
};

/** Cadet pay progression (A320) */
export const A320_PAY = [
  { stage: 'Years 1–2 (training)', amount: 5000, label: 'AED 5,000 / month stipend' },
  { stage: '4–6 months after LST', amount: 16667, label: '~AED 16,667 / month + allowances' },
  { stage: 'After LFUS', amount: 24000, label: 'AED 24,000 / month + allowances, rising to AED 34,000' },
  { stage: 'Senior First Officer', amount: 39853, label: 'AED 39,853 / month' },
];
