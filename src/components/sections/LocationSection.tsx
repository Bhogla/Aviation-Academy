'use client';

import { useState } from 'react';
import { MapPin, Clock, Navigation, ScanLine } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { CONTACT } from '@/data/site';
import Reveal from '@/components/motion/Reveal';
import { DIRECTIONS_URL } from '@/components/contact/MapEmbed';

export default function LocationSection() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="py-16 md:py-24 bg-canvas" aria-label="Location">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left column: info */}
          <Reveal>
            <SectionHeading className="mb-8 text-balance">
              Visit the academy.
            </SectionHeading>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-sky-700" aria-hidden />
                </div>
                <div>
                  <p className="type-small font-semibold text-navy-700 mb-1">Address</p>
                  <address className="type-body text-ink-muted not-italic text-pretty">
                    {CONTACT.addressFull}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={18} className="text-sky-700" aria-hidden />
                </div>
                <div>
                  <p className="type-small font-semibold text-navy-700 mb-1">Office hours</p>
                  <p className="type-body text-ink-muted">{CONTACT.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Navigation size={18} className="text-sky-700" aria-hidden />
                </div>
                <div>
                  <p className="type-small font-semibold text-navy-700 mb-1">Nearest airport</p>
                  <p className="type-body text-ink-muted">{CONTACT.nearestAirport}</p>
                </div>
              </div>

              {/* Mobile-only: Get directions (full width) */}
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 px-5 py-3 rounded-[var(--radius-md)]
                  border-2 border-sky-700 text-sky-700 type-small font-semibold
                  hover:bg-sky-700 hover:text-white transition-all duration-200
                  lg:hidden"
              >
                <Navigation size={16} aria-hidden />
                Get directions
              </a>

              {/* Uttarakhand catchment */}
              <div className="rounded-[var(--radius-lg)] border border-line bg-cloud p-5">
                <p className="type-small font-semibold text-navy-700 mb-2">Students from across Uttarakhand</p>
                <p className="type-small text-ink-muted text-pretty">
                  Many of our students travel from other cities in Uttarakhand. Haridwar is about 1–1.5 hours away by road, Rishikesh around 45 minutes, and Roorkee roughly 2 hours. Students from Haldwani and other Kumaon towns typically take a 5–6 hour bus or drive, and often choose our PG accommodation in Dehradun for the duration of their course. We schedule batches to suit outstation students, and our counsellors can help you plan travel and stay before you arrive.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: Find us card (map + directions + QR) */}
          <Reveal variant="fade-up" delay={0.1}>
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-md)]">
              {/* Map */}
              <div className="relative aspect-[4/3] bg-cloud">
                {!mapLoaded ? (
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4
                      hover:bg-sky-50 transition-colors cursor-pointer group"
                    aria-label="Load map of Future Wings Aviation Academy"
                  >
                    <div className="w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center
                      group-hover:bg-sky-200 transition-colors">
                      <MapPin size={24} className="text-sky-700" aria-hidden />
                    </div>
                    <p className="type-small font-medium text-sky-700">
                      Click to load map
                    </p>
                    <p className="type-small text-ink-muted">GMS Road, Dehradun</p>
                  </button>
                ) : (
                  <iframe
                    src={CONTACT.mapEmbedUrl}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Future Wings Aviation Academy location on Google Maps"
                    aria-label="Map showing location of Future Wings Aviation Academy at GMS Road, Dehradun"
                  />
                )}
              </div>

              {/* Directions + QR inside the card */}
              <div className="p-4 sm:p-5 space-y-4">
                {/* Get directions button — hidden on mobile (shown above in left col), visible lg+ */}
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center gap-2 px-5 py-3 rounded-[var(--radius-md)]
                    border-2 border-sky-700 text-sky-700 type-small font-semibold
                    hover:bg-sky-700 hover:text-white transition-all duration-200"
                >
                  <Navigation size={16} aria-hidden />
                  Get directions
                </a>

                {/* QR — hidden below md (useless on the device holding it) */}
                {CONTACT.googleMapsUrl && (
                  <a
                    href={CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-4 border-t border-line pt-4 transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 md:flex"
                  >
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
                        Point your phone camera here to open the academy in Google Maps.
                      </span>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
