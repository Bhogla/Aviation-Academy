'use client';

import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { CONTACT } from '@/data/site';

const q = encodeURIComponent(`Future Wings Aviation Academy, ${CONTACT.addressFull}`);
export const DIRECTIONS_URL = CONTACT.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${q}`;

/** Click-to-load Google Map so the page stays fast and no third-party loads until asked. */
export default function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border border-line bg-sky-50 sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[380px]">
      {loaded ? (
        <iframe
          title="Map: Future Wings Aviation Academy, Chakkitola Road, Dehradun"
          src={CONTACT.mapEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0">
          {/* stylised map placeholder */}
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
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="inline-flex h-11 items-center rounded-[var(--radius-md)] bg-canvas px-4 text-sm font-semibold text-navy-700 shadow-[var(--shadow-sm)] hover:bg-cloud focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                Load map
              </button>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] bg-sky-700 px-4 text-sm font-semibold text-white hover:bg-sky-800"
              >
                <Navigation size={16} aria-hidden /> Get Directions
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
