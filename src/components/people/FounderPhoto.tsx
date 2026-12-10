import { Shield } from 'lucide-react';
import { FOUNDER } from '@/data/site';
import { cn } from '@/lib/cn';

/**
 * Shared founder photo panel.
 *
 * Style notes (match the CPL course-page hero):
 * - Aspect 5/4 and NO overflow:hidden on the container. The transparent-PNG
 *   head breaks out above the top edge of the soft-blue panel.
 * - Panel starts at 12% from the top so the top 12% of the image sits above
 *   the panel.
 * - Image is `h-full object-bottom`, bottom-aligned to the box, so shoulders
 *   and arms are never cropped at either edge.
 * - Caller supplies optional chips. Positions available: 'bottom-left' (hangs
 *   off the box) and 'top-right' (sits inside near the top-right corner).
 *   A `mobileChip` renders below the image on screens < md where the
 *   absolutely-positioned chips are hidden.
 */

export interface FounderChip {
  position: 'bottom-left' | 'top-right';
  /**
   * 'default' = icon + title + subtitle in a small card.
   * 'stat'    = big primary (e.g. "600+") with a small caption below.
   */
  variant?: 'default' | 'stat';
  icon?: React.ReactNode;
  primary: React.ReactNode;
  secondary?: React.ReactNode;
}

export interface FounderPhotoProps {
  chips?: FounderChip[];
  /** Chip stacked below the image on screens < md. */
  mobileChip?: FounderChip;
  className?: string;
}

function ChipCard({ chip, extraClass }: { chip: FounderChip; extraClass?: string }) {
  if (chip.variant === 'stat') {
    return (
      <div
        className={cn(
          'rounded-[var(--radius-md)] bg-canvas px-3 py-2 text-center shadow-[var(--shadow-md)]',
          extraClass
        )}
      >
        <p className="type-h4 leading-none text-sky-700">{chip.primary}</p>
        {chip.secondary && (
          <p className="mt-0.5 leading-tight text-ink-muted" style={{ fontSize: '0.7rem' }}>
            {chip.secondary}
          </p>
        )}
      </div>
    );
  }
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-[var(--radius-lg)] bg-canvas px-4 py-3 shadow-[var(--shadow-md)]',
        extraClass
      )}
    >
      {chip.icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100">
          {chip.icon}
        </span>
      )}
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-navy-700">{chip.primary}</span>
        {chip.secondary && (
          <span className="block text-xs text-ink-muted">{chip.secondary}</span>
        )}
      </span>
    </div>
  );
}

export default function FounderPhoto({ chips, mobileChip, className }: FounderPhotoProps) {
  const bottomLeft = chips?.find((c) => c.position === 'bottom-left');
  const topRight = chips?.find((c) => c.position === 'top-right');

  return (
    <div className={cn('relative mx-auto w-full max-w-md', className)}>
      <div className="relative aspect-[5/4] overflow-visible">
        {/* Soft-blue panel. Starts 12% from the top so the head overflows above. */}
        <div
          className="absolute inset-x-0 bottom-0 top-[12%] overflow-hidden rounded-[var(--radius-xl)]"
          style={{ background: 'linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 100%)' }}
          aria-hidden
        >
          {/* Decorative ring */}
          <div
            className="absolute left-1/2 top-[6%] aspect-square w-[62%] -translate-x-1/2 rounded-full border-[18px] border-white/60"
          />
          {/* Dashed flight-path arc */}
          <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 400" fill="none">
            <path d="M 60 340 Q 200 60 340 180" stroke="#48B4E2" strokeWidth="2" strokeDasharray="8 6" fill="none" />
          </svg>
        </div>

        {/* Image — transparent PNG cutout. h-full bottom-aligned means the top
            12% breaks out above the panel. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FOUNDER.image.src}
          srcSet={FOUNDER.image.srcSet}
          sizes="(min-width:1024px) 448px, 90vw"
          width={FOUNDER.image.width}
          height={FOUNDER.image.height}
          alt={FOUNDER.image.alt}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-full w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom"
          style={{ userSelect: 'none' }}
        />

        {/* Bottom-left chip hangs 5 units below the box — floating-label style. */}
        {bottomLeft && (
          <div className="absolute -bottom-5 left-4 z-20 hidden md:block">
            <ChipCard chip={bottomLeft} />
          </div>
        )}

        {/* Top-right chip sits inside the box, near the corner. */}
        {topRight && (
          <div className="absolute right-5 top-5 z-20 hidden md:block">
            <ChipCard chip={topRight} />
          </div>
        )}
      </div>

      {/* Mobile-only chip below the image (replaces the absolutely-positioned ones). */}
      {mobileChip && (
        <div className="mt-6 flex justify-center md:hidden">
          <ChipCard chip={mobileChip} />
        </div>
      )}
    </div>
  );
}

/** Convenience default chip used by the simple course-page variant. */
export const DEFAULT_FOUNDER_CHIP: FounderChip = {
  position: 'bottom-left',
  icon: <Shield size={16} className="text-sky-700" aria-hidden />,
  primary: FOUNDER.displayName,
  secondary: 'Mentored by Capt/Wg. Cdr (Retd.) Rohit Kadyan',
};
