import { Plane, TrainFront, Car, Check } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import Reveal from '@/components/motion/Reveal';

const POINTS = [
  'Calm and disciplined. Fewer distractions, more study hours.',
  'Well connected. Jolly Grant Airport, trains and highways link Dehradun to every major city.',
  'Affordable living. Lower costs than metro cities, with PG support from us.',
  'Central to Uttarakhand. Students join us from Haridwar (1–1.5 hrs), Rishikesh (45 min), Roorkee (2 hrs) and Haldwani (5–6 hrs). Weekend and evening batches work for those who travel from home.',
];

const ROUTES = [
  { icon: Plane, label: 'By air', value: 'Jolly Grant Airport (DED)' },
  { icon: TrainFront, label: 'By train', value: 'Dehradun Railway Station' },
  { icon: Car, label: 'By road', value: 'About 5–6 hours from Delhi' },
];

function ValleyIllustration() {
  return (
    <svg viewBox="0 0 480 200" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="dd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#F0F9FF" />
        </linearGradient>
      </defs>
      <rect width="480" height="200" fill="url(#dd-sky)" />
      <path d="M0 150 L70 92 L120 128 L190 62 L250 118 L310 74 L380 126 L430 96 L480 130 V200 H0Z" fill="#BAE6FD" />
      <path d="M0 172 L90 128 L150 156 L230 112 L300 150 L370 120 L480 160 V200 H0Z" fill="#7DD3FC" opacity=".7" />
      <path d="M0 190 Q120 160 240 178 T480 176 V200 H0Z" fill="#48B4E2" opacity=".55" />
      <path d="M40 60 Q200 10 360 46" fill="none" stroke="#0277BD" strokeWidth="2" strokeDasharray="6 7" />
      <g transform="translate(352 36) rotate(12)">
        <path d="M0 6 L22 3 L30 -6 L34 -6 L30 4 L40 6 L30 8 L34 18 L30 18 L22 9 L0 6Z" fill="#183961" />
      </g>
      <g transform="translate(228 124)">
        <circle r="18" fill="#0277BD" opacity=".15" />
        <path d="M0 -14 C-8 -14 -12 -8 -12 -3 C-12 6 0 16 0 16 C0 16 12 6 12 -3 C12 -8 8 -14 0 -14Z" fill="#0277BD" />
        <circle cy="-3" r="4" fill="#fff" />
      </g>
      <text x="252" y="128" fontFamily="var(--font-mono)" fontSize="11" fill="#183961" letterSpacing="1.5">DEHRADUN</text>
    </svg>
  );
}

export default function WhyDehradunSection() {
  return (
    <section className="overflow-hidden bg-cloud py-16 md:py-24" aria-label="Why Dehradun">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="slide-left" className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-md)]">
              <ValleyIllustration />
              <div className="p-5 md:p-6">
                <p className="type-kicker mb-4 text-ink-muted">Getting to Dehradun</p>
                <ul className="divide-y divide-line">
                  {ROUTES.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100">
                        <Icon size={18} className="text-sky-700" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-ink-muted">{label}</span>
                        <span className="block font-medium text-navy-700">{value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.1} className="order-1 lg:order-2">
            <Kicker>WHY DEHRADUN</Kicker>
            <h2 className="type-h2 mb-8 text-navy-700 text-balance">A city built for focus.</h2>
            <ul className="space-y-5">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100">
                    <Check size={14} className="text-sky-700" aria-hidden />
                  </span>
                  <p className="type-body text-ink text-pretty">{point}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
