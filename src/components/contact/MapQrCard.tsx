import { ScanLine } from 'lucide-react';
import { CONTACT } from '@/data/site';
import { cn } from '@/lib/cn';

/**
 * "Scan to open in Google Maps" card. Shown from md up only: on a phone you can't
 * scan your own screen, so phones get the "Get directions" link instead.
 */
export default function MapQrCard({ className }: { className?: string }) {
  if (!CONTACT.googleMapsUrl) return null;
  return (
    <a
      href={CONTACT.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group hidden items-center gap-5 rounded-[var(--radius-lg)] border border-line bg-canvas p-4 pr-6 transition-colors hover:border-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 md:flex md:w-fit',
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CONTACT.mapQr}
        alt="QR code that opens Future Wings Aviation Academy in Google Maps"
        width={112}
        height={112}
        loading="lazy"
        className="h-28 w-28 shrink-0 rounded-[var(--radius-md)] border border-line"
      />
      <span>
        <span className="flex items-center gap-2 font-semibold text-navy-700">
          <ScanLine size={18} className="text-sky-700" aria-hidden />
          Scan for directions
        </span>
        <span className="mt-1 block max-w-[220px] type-small text-ink-muted text-pretty">
          Point your phone camera here to open the academy in Google Maps.
        </span>
      </span>
    </a>
  );
}
