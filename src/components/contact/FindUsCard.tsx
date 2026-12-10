'use client';

import { useState } from 'react';
import { MapPin, Navigation, Clock, ScanLine } from 'lucide-react';
import { CONTACT, ORG } from '@/data/site';

const q = encodeURIComponent(`Future Wings Aviation Academy, ${CONTACT.addressFull}`);
const DIRECTIONS_URL = CONTACT.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${q}`;

export { DIRECTIONS_URL };

export default function FindUsCard() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-md)]">
      {/* Map */}
      <div className="relative aspect-[4/3] bg-sky-50">
        {mapLoaded ? (
          <iframe
            title="Map: Future Wings Aviation Academy, GMS Road, Dehradun"
            src={CONTACT.mapEmbedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0">
            <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
              <rect width="400" height="300" fill="#EAF5FC" />
              <path d="M-10 210 C 80 180, 140 240, 230 200 S 360 150, 420 170" stroke="#BAE6FD" strokeWidth="18" fill="none" />
              <path d="M60 -10 L 120 320" stroke="#fff" strokeWidth="10" />
              <path d="M-10 90 L 420 130" stroke="#fff" strokeWidth="12" />
              <path d="M250 -10 L 210 320" stroke="#fff" strokeWidth="8" />
              <path d="M-10 260 L 420 240" stroke="#fff" strokeWidth="6" />
              <path d="M320 -10 L 360 320" stroke="#fff" strokeWidth="6" />
              <g fill="#D7ECF8">
                <rect x="135" y="20" width="90" height="55" rx="6" />
                <rect x="270" y="30" width="60" height="70" rx="6" />
                <rect x="20" y="130" width="70" height="50" rx="6" />
                <rect x="140" y="140" width="55" height="40" rx="6" />
              </g>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-700 shadow-[var(--shadow-blue)]">
                <MapPin size={26} className="text-white" aria-hidden />
              </span>
              <p className="max-w-xs font-semibold text-navy-700">{CONTACT.addressOneLine}</p>
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="inline-flex h-11 cursor-pointer items-center rounded-[var(--radius-md)] bg-canvas px-4 text-sm font-semibold text-navy-700 shadow-[var(--shadow-sm)] hover:bg-cloud focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                Load map
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Address + Hours + CTA + QR */}
      <div className="p-5 sm:p-6">
        <p className="font-semibold text-navy-700">{ORG.name}</p>
        <address className="mt-1 type-body not-italic text-ink-muted">
          {CONTACT.addressFull}
        </address>
        <p className="mt-2 flex items-center gap-1.5 type-small text-ink-muted">
          <Clock size={14} className="shrink-0 text-sky-700" aria-hidden />
          {CONTACT.hoursShort}
        </p>

        {/* CTA row */}
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] bg-sky-700 px-5 text-sm font-semibold text-white hover:bg-sky-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <Navigation size={16} aria-hidden />
            Get Directions
          </a>
          <a
            href={`tel:${CONTACT.phone1Tel.replace('tel:', '')}`}
            className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] border-2 border-sky-700 px-5 text-sm font-semibold text-sky-700 hover:bg-sky-700 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            Call us
          </a>
        </div>

        {/* QR — hidden on mobile, shown md+ */}
        {CONTACT.googleMapsUrl && (
          <div className="mt-5 hidden items-center gap-4 border-t border-line pt-5 md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CONTACT.mapQr}
              alt="QR code that opens Future Wings Aviation Academy in Google Maps"
              width={80}
              height={80}
              loading="lazy"
              className="h-20 w-20 shrink-0 rounded-[var(--radius-md)] border border-line"
            />
            <span>
              <span className="flex items-center gap-2 text-sm font-semibold text-navy-700">
                <ScanLine size={16} className="text-sky-700" aria-hidden />
                Scan for directions
              </span>
              <span className="mt-0.5 block max-w-[200px] type-small text-ink-muted text-pretty">
                Point your phone camera at this QR to open in Google Maps.
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
