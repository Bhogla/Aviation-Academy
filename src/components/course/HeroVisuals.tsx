import Image from 'next/image';
import { Shield, Plane } from 'lucide-react';
import { FOUNDER } from '@/data/site';
import { cn } from '@/lib/cn';

/** Founder cut-out standing on a soft sky panel (used on the CPL hero). */
export function FounderPanel({ caption = 'Mentored by an ex-IAF Wing Commander' }: { caption?: string }) {
  return (
    <div className="relative mx-auto mt-6 w-full max-w-md lg:mt-0">
      <div className="relative aspect-[5/4] overflow-visible">
        <div
          className="absolute inset-x-0 bottom-0 top-[12%] rounded-[var(--radius-xl)]"
          style={{ background: 'linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 100%)' }}
        />
        <div className="absolute left-1/2 top-[14%] aspect-square w-[62%] -translate-x-1/2 rounded-full border-[18px] border-white/60" />
        <Image
          src={FOUNDER.image.src}
          alt={FOUNDER.image.alt}
          width={800}
          height={737}
          priority
          sizes="(min-width:1024px) 448px, 90vw"
          className="absolute bottom-0 left-1/2 z-10 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
        />
        <div className="absolute -bottom-5 left-4 z-20 flex items-center gap-3 rounded-[var(--radius-lg)] bg-canvas px-4 py-3 shadow-[var(--shadow-md)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100">
            <Shield size={16} className="text-sky-700" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-navy-700">{FOUNDER.displayName}</span>
            <span className="block text-xs text-ink-muted">{caption}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Real photo in a rounded frame with an optional floating chip. */
export function PhotoFrame({
  src,
  alt,
  width,
  height,
  position = 'center',
  chip,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  chip?: { title: string; text: string };
}) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -right-3 -top-3 h-full w-full rounded-[var(--radius-xl)] border-2 border-dashed border-sky-300" aria-hidden />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-sky-100 shadow-[var(--shadow-lg)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          sizes="(min-width:1024px) 448px, 90vw"
          className="h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      {chip && (
        <div className="absolute -bottom-5 left-4 right-4 rounded-[var(--radius-lg)] bg-canvas px-4 py-3 shadow-[var(--shadow-md)] sm:right-auto">
          <p className="text-sm font-semibold text-navy-700">{chip.title}</p>
          <p className="text-xs text-ink-muted">{chip.text}</p>
        </div>
      )}
    </div>
  );
}

function Gauge({ cx, cy, label, needle }: { cx: number; cy: number; label: string; needle: number }) {
  const rad = ((needle - 90) * Math.PI) / 180;
  return (
    <g>
      <circle cx={cx} cy={cy} r="38" fill="#0B1E36" stroke="#48B4E2" strokeOpacity=".5" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * 30}
            y1={cy + Math.sin(a) * 30}
            x2={cx + Math.cos(a) * 35}
            y2={cy + Math.sin(a) * 35}
            stroke="#C3D3E7"
            strokeWidth="1.5"
          />
        );
      })}
      <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * 26} y2={cy + Math.sin(rad) * 26} stroke="#FDC700" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="3" fill="#FDC700" />
      <text x={cx} y={cy + 54} textAnchor="middle" fontSize="9" fill="#93AECF" fontFamily="var(--font-mono)" letterSpacing="1">
        {label}
      </text>
    </g>
  );
}

/** Six-pack cockpit instrument panel illustration (CPSS hero). */
export function InstrumentPanel() {
  const labels = [
    ['AIRSPEED', 40],
    ['ATTITUDE', 0],
    ['ALTIMETER', 210],
    ['TURN', -20],
    ['HEADING', 120],
    ['VERT SPEED', 60],
  ] as const;
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[var(--radius-xl)] p-5 shadow-[var(--shadow-lg)]" style={{ background: 'var(--grad-altitude)' }}>
        <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="Illustration of six cockpit instruments used in CPSS instrument-reading tests">
          {labels.map(([label, n], i) => (
            <Gauge key={label} cx={55 + (i % 3) * 95} cy={52 + Math.floor(i / 3) * 112} label={label} needle={n} />
          ))}
        </svg>
      </div>
      <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-[var(--radius-lg)] bg-canvas px-4 py-3 shadow-[var(--shadow-md)]">
        <span className="type-kicker text-amber-800">One attempt</span>
        <span className="text-sm font-semibold text-navy-700">Prepare before your SSB</span>
      </div>
    </div>
  );
}

/** Boarding-pass style card (A320 + ground staff heroes). */
export function BoardingPass({
  from,
  to,
  rows,
  footer,
  className,
}: {
  from: { code: string; label: string };
  to: { code: string; label: string };
  rows: { label: string; value: string }[];
  footer: string;
  className?: string;
}) {
  return (
    <div className={cn('relative mx-auto w-full max-w-md', className)}>
      <div className="overflow-hidden rounded-[var(--radius-xl)] bg-canvas shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between px-6 py-4 text-white" style={{ background: 'var(--grad-altitude)' }}>
          <span className="type-kicker text-sky-300">Boarding pass</span>
          <span className="type-kicker text-navy-200">Future Wings</span>
        </div>
        <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6">
          <div>
            <p className="font-display text-4xl font-bold text-navy-700">{from.code}</p>
            <p className="text-xs text-ink-muted">{from.label}</p>
          </div>
          <div className="flex flex-1 items-center gap-2 text-sky-400">
            <span className="h-px flex-1 border-t-2 border-dashed border-sky-300" />
            <Plane size={20} className="text-sky-700" aria-hidden />
            <span className="h-px flex-1 border-t-2 border-dashed border-sky-300" />
          </div>
          <div className="text-right">
            <p className="font-display text-4xl font-bold text-navy-700">{to.code}</p>
            <p className="text-xs text-ink-muted">{to.label}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-dashed border-line px-6 py-5">
          {rows.map((r) => (
            <div key={r.label}>
              <dt className="type-kicker text-ink-muted">{r.label}</dt>
              <dd className="mt-1 font-semibold text-navy-700">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center justify-between border-t border-line bg-cloud px-6 py-4">
          <span className="text-sm text-ink-muted">{footer}</span>
          <span aria-hidden className="flex h-8 gap-[3px]">
            {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3].map((w, i) => (
              <span key={i} className="h-full bg-navy-700" style={{ width: w }} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
