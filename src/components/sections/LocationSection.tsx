'use client';

import { useState } from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { CONTACT } from '@/data/site';
import Reveal from '@/components/motion/Reveal';
import MapQrCard from '@/components/contact/MapQrCard';
import { DIRECTIONS_URL } from '@/components/contact/MapEmbed';

export default function LocationSection() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="py-16 md:py-24 bg-canvas" aria-label="Location">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Info */}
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

              {/* Get directions button */}
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-5 py-3 rounded-[var(--radius-md)]
                  border-2 border-sky-700 text-sky-700 type-small font-semibold
                  hover:bg-sky-700 hover:text-white transition-all duration-200"
              >
                <Navigation size={16} aria-hidden />
                Get directions
              </a>

              <MapQrCard className="mt-2" />

              {/* Uttarakhand catchment */}
              <div className="mt-8 rounded-[var(--radius-lg)] border border-line bg-cloud p-5">
                <p className="type-small font-semibold text-navy-700 mb-2">Students from across Uttarakhand</p>
                <p className="type-small text-ink-muted text-pretty">
                  Many of our students travel from other cities in Uttarakhand. Haridwar is about 1–1.5 hours away by road, Rishikesh around 45 minutes, and Roorkee roughly 2 hours. Students from Haldwani and other Kumaon towns typically take a 5–6 hour bus or drive, and often choose our PG accommodation in Dehradun for the duration of their course. We schedule batches to suit outstation students, and our counsellors can help you plan travel and stay before you arrive.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Map (lazy-load on click) */}
          <div className="relative aspect-[4/3] rounded-[var(--radius-xl)] overflow-hidden bg-cloud border border-line">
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
        </div>
      </Container>
    </section>
  );
}
