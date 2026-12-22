/**
 * Single source of truth for all contact, founder, stats, and batch data.
 * Edit ONLY this file — never hardcode these values in components or pages.
 */

// ── Batch dates ─────────────────────────────────────────────────────────────
// Set a date string (e.g. "15 January 2027") to show the AnnouncementBar.
// Leave null to hide the bar entirely.
export const BATCH_DATES = {
  cpl: null as string | null,        // ⚠️ TODO: confirm with client
  cpss: null as string | null,       // ⚠️ TODO: confirm with client
  cabinCrew: null as string | null,  // ⚠️ TODO: confirm with client
  groundStaff: null as string | null, // ⚠️ TODO: confirm with client
} as const;

// ── Organisation ────────────────────────────────────────────────────────────
export const ORG = {
  name: 'Future Wings Aviation Academy',
  shortName: 'Future Wings',
  legalName: 'Future Wings Aviation Pvt. Limited',
  tagline: '…where dreams take flight',
  type: 'Pilot preparation, mentorship and aviation career training institute (not a flying school)',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.futurewingsavn.com',
} as const;

// ── Contact ──────────────────────────────────────────────────────────────────
export const CONTACT = {
  addressFull:
    'GMS Road, Dehradun, Uttarakhand 248001',
  addressOneLine: 'GMS Road, Dehradun 248001',
  phone1: '+91 86792 34969',
  phone1Tel: 'tel:+918679234969',
  phone2: '+91 86790 30325',
  phone2Tel: 'tel:+918679030325',
  phone3: '+91 86790 30326',
  phone3Tel: 'tel:+918679030326',
  whatsapp: '+91 86792 34969',
  whatsappNumber: '918679234969',
  email: 'futurewingsaviationinfo@gmail.com', // ⚠️ TODO: confirm
  hours: 'Monday to Saturday, 9:00 AM to 6:00 PM',
  hoursShort: 'Mon–Sat, 9 AM – 6 PM',
  /** Exact Google Maps listing (from the academy's location QR code). Opens the app on phones. */
  googleMapsUrl: 'https://maps.app.goo.gl/iWXDrkmYoKNrM7pSA?g_st=ic' as string | null,
  /** Pin of the Google Maps listing "Future Wings Aviation Academy" */
  geo: { lat: 30.3041083, lng: 78.0071458 },
  /** Embeddable map centred on the exact pin */
  mapEmbedUrl: 'https://maps.google.com/maps?q=30.3041083,78.0071458&z=17&hl=en&output=embed',
  /** QR code that opens googleMapsUrl */
  mapQr: '/images/directions-qr.webp',
  nearestAirport: 'Jolly Grant Airport, Dehradun (DED)',
} as const;

// ── Social profiles ──────────────────────────────────────────────────────────
// Null values are hidden in the footer; the type stays string | null.
export const SOCIALS = {
  instagram: 'https://www.instagram.com/futurewingsaviationacademy/' as string | null,
  youtube: 'https://www.youtube.com/@futurewingsaviationacademy' as string | null,
  facebook: 'https://www.facebook.com/futurewingsaviation' as string | null,
  linkedin: 'https://www.linkedin.com/company/future-wings-aviation-academy/' as string | null,
} as const;

// ── Founder ──────────────────────────────────────────────────────────────────
export const FOUNDER = {
  displayName: 'Capt/Wg. Cdr (Retd.) Rohit Kadyan',
  role: 'Founder & Director',
  credential: 'Capt/Wg. Cdr (Retd.) Rohit Kadyan · 25+ Years of Military & Commercial Flying Experience',
  bio: 'A seasoned aviation professional with 25+ Years of Military & Commercial Flying Experience.',
  studentsMentored: '800+',
  teamExperience: '7–8 years of experience in pilot training and mentorship',
  image: {
    src: '/images/founder/wing-commander-rohit-sir-800.webp',
    avatar: '/images/founder/wing-commander-rohit-sir-avatar-400.webp',
    srcSet:
      '/images/founder/wing-commander-rohit-sir-480.webp 480w,' +
      '/images/founder/wing-commander-rohit-sir-800.webp 800w,' +
      '/images/founder/wing-commander-rohit-sir-1200.webp 1200w',
    width: 1426,
    height: 1313,
    alt: 'Capt/Wg. Cdr (Retd.) Rohit Kadyan, Founder and Director of Future Wings Aviation Academy, in pilot uniform',
  },
  imageLandscape: {
    src: '/images/founder/founder-landscape-980.webp',
    srcSet:
      '/images/founder/founder-landscape-640.webp 640w,' +
      '/images/founder/founder-landscape-980.webp 980w,' +
      '/images/founder/founder-landscape-1472.webp 1472w',
    width: 1472,
    height: 1088,
    alt: 'Capt. Rohit Kadyan, Founder and Director of Future Wings Aviation Academy, in uniform',
  },
} as const;

// ── Stats strip ──────────────────────────────────────────────────────────────
export interface Stat {
  value: string;
  symbol: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '800', symbol: '+', label: 'Students Trained' },
  { value: '85', symbol: '%', label: 'First-Attempt Success Rate' },
  { value: '4.8', symbol: '', label: 'Rated by Students' },
  { value: '5', symbol: '+', label: 'Years of Industry Experience' },
];

// ── WhatsApp pre-fill messages ───────────────────────────────────────────────
export const WA_MESSAGES = {
  default: "Hi Future Wings, I'd like to know more about your courses.",
  cpl: 'Hi, I\'m interested in the Commercial Pilot (CPL) programme. Please share details.',
  a320: "Hi, I'd like to know about the A320 Cadet / First Officer pathway.",
  cpss: 'Hi, I want to join CPSS coaching. When is the next batch?',
  cabinCrew: "Hi, I'm interested in the Cabin Crew course. Please share details.",
  groundStaff: "Hi, I'm interested in the Airport Ground Staff course. Please share details.",
  adapt: "Hi, I'd like to know about ADAPT preparation and airline pilot selection coaching.",
  cadet: "Hi, I'm exploring cadet pilot programmes. Can you help me understand my options?",
} as const;

// ── Announcement bar ─────────────────────────────────────────────────────────
export function getAnnouncementBarText(): string | null {
  if (!BATCH_DATES.cpl) return null;
  return `Next CPL ground school batch starts ${BATCH_DATES.cpl}. Limited seats.`;
}

// ── Brochures ───────────────────────────────────────────────────────────────
export interface Brochure {
  slug: string;
  title: string;
  description: string;
  file: string;
  size: string;
  pages: number;
}

export const BROCHURES: Brochure[] = [
  {
    slug: 'cpl-prospectus',
    title: 'Commercial Pilot Prospectus',
    description: 'Detailed programme overview, eligibility, fees and flying school pathways for aspiring commercial pilots.',
    file: '/brochures/future-wings-commercial-pilot-prospectus-2026.pdf',
    size: '4.0 MB',
    pages: 11,
  },
  {
    slug: 'cabin-crew-ground-staff',
    title: 'Cabin Crew & Ground Staff Brochure',
    description: 'Course structure, placement support and career outcomes for cabin crew and airport ground staff training.',
    file: '/brochures/future-wings-cabin-crew-ground-staff-brochure-2026.pdf',
    size: '2.0 MB',
    pages: 6,
  },
  {
    slug: 'corporate-profile',
    title: 'Corporate Profile',
    description: 'An overview of Future Wings Aviation Academy — our mission, team, training programmes and partnerships.',
    file: '/brochures/future-wings-corporate-profile-2026.pdf',
    size: '3.0 MB',
    pages: 12,
  },
];

// ── Flying school partners (carousel) ───────────────────────────────────────
export interface Partner {
  name: string;
  file: string; // filename in /public/images/partners/
  alt: string;
  /** Logo has its own dark/grey background: show in colour, never grayscale */
  keepColour?: boolean;
}

export const PARTNERS: Partner[] = [
  { name: 'IGRUA', file: 'igrua-indira-gandhi-rashtriya-uran-akademi.webp', alt: 'IGRUA, Indira Gandhi Rashtriya Uran Akademi' },
  { name: 'GATI Bhubaneswar', file: 'gati-bhubaneswar.webp', alt: 'GATI Flying Academy, Bhubaneswar' },
  { name: 'Delhi Flying Club', file: 'delhi-flying-club.webp', alt: 'Delhi Flying Club' },
  { name: 'Bombay Flying Club', file: 'bombay-flying-club.webp', alt: 'Bombay Flying Club' },
  { name: 'Madhya Pradesh Flying Club', file: 'madhya-pradesh-flying-club.webp', alt: 'Madhya Pradesh Flying Club' },
  { name: 'Bihar Flying Club', file: 'bihar-flying-club.webp', alt: 'Bihar Flying Club' },
  { name: 'Rajiv Gandhi Aviation Academy', file: 'rajiv-gandhi-aviation-academy.webp', alt: 'Rajiv Gandhi Aviation Academy' },
  { name: 'Carver Aviation', file: 'carver-aviation.webp', alt: 'Carver Aviation' },
  { name: 'Chimes Aviation Academy', file: 'chimes-aviation-academy.webp', alt: 'Chimes Aviation Academy' },
  { name: 'Orient Flight School', file: 'orient-flight-school.webp', alt: 'Orient Flight School, Mysore' },
  { name: 'Avyanna Aviation Academy', file: 'avyanna-aviation-academy.webp', alt: 'Avyanna Aviation Academy' },
  { name: 'Flytech Aviation Academy', file: 'flytech-aviation-academy.webp', alt: 'Flytech Aviation Academy' },
  { name: 'Vision Flying Training Institute', file: 'vision-flying-training-institute.webp', alt: 'Vision Flying Training Institute' },
  { name: 'FSTC', file: 'fstc-flight-simulation-technique-centre.webp', alt: 'FSTC, Flight Simulation Technique Centre' },
];

// ── Official bank account (approved, from the previous website) ─────────────
export const BANK = {
  accountName: 'Future Wings Aviation Pvt. Limited',
  bank: 'HDFC Bank',
  branch: 'Dehradun',
  accountNumber: '50200122209882',
  ifsc: 'HDFC0001399',
  customerId: '360951928',
} as const;

// ── Getting to Dehradun ─────────────────────────────────────────────────────
export const TRAVEL = [
  { mode: 'By air', text: 'Jolly Grant Airport (DED) has direct flights from Delhi, Mumbai, Bengaluru and other major cities.' }, // ⚠️ verify routes
  { mode: 'By train', text: 'Dehradun railway station connects to Delhi and other major cities.' },
  { mode: 'By road', text: 'About 5 to 6 hours from Delhi by car or bus.' }, // ⚠️ verify
  { mode: 'Staying here', text: 'We help outstation students find safe PG accommodation near the academy.' },
  { mode: 'From the airport', text: "Jolly Grant Airport is about 30 km from campus — roughly an hour by taxi or app cab. Send us your flight details and we'll help you arrange a pickup." },
  { mode: 'Planning a campus visit', text: "Walk in any day Mon–Sat, 9 AM to 6 PM. Call ahead and we'll keep a counsellor free so you're not left waiting." },
  { mode: 'Bring your parents', text: "Most families come together, and that works best. We'll cover fees, batch dates, the CPSS process and education loan options in a single sitting." },
  { mode: 'What to carry', text: "Bring your 10th and 12th marksheets if you'd like an on-the-spot eligibility check for the CPL or cadet pilot pathway." },
] as const;
