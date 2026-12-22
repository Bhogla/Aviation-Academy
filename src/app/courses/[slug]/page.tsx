import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CoursePageTemplate from '@/components/course/CoursePageTemplate';
import { FounderPanel, PhotoFrame, BoardingPass } from '@/components/course/HeroVisuals';
import { CplHours, A320Routes, A320Pay, CabinMentorship, AdaptDisclaimer, CadetProgrammes, CadetNios, GroundStaffSalary, CplSalaryProgression } from '@/components/course/CourseExtras';
import BrochureDownload from '@/components/sections/BrochureDownload';
import { COURSE_PAGES } from '@/data/coursePages';
import { getCourse, type CourseId } from '@/data/courses';
import { BROCHURES } from '@/data/site';
import { abs } from '@/lib/schema';

const SLUG_TO_ID: Record<string, CourseId> = {
  'commercial-pilot': 'cpl',
  'a320-cadet-pilot': 'a320',
  'cabin-crew': 'cabin-crew',
  'ground-staff': 'ground-staff',
  'airline-pilot-selection-adapt': 'adapt',
  'cadet-pilot-preparation': 'cadet',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SLUG_TO_ID).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const id = SLUG_TO_ID[slug];
  if (!id) return {};
  const data = COURSE_PAGES[id];
  const published = getCourse(id).published;
  return {
    title: data.meta.title,
    description: data.meta.description,
    alternates: { canonical: abs(data.path) },
    robots: published ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = SLUG_TO_ID[slug];
  if (!id) notFound();
  const data = COURSE_PAGES[id];

  if (id === 'cpl') {
    return (
      <CoursePageTemplate
        data={data}
        batchKey="cpl"
        heroAside={<FounderPanel />}
        afterCurriculum={<CplHours />}
        outcomesContent={<CplSalaryProgression />}
        beforeCta={<BrochureDownload brochures={BROCHURES.filter((b) => b.slug === 'cpl-prospectus')} />}
      />
    );
  }

  if (id === 'a320') {
    return (
      <CoursePageTemplate
        data={data}
        heroAside={
          <BoardingPass
            from={{ code: 'CDT', label: 'Cadet' }}
            to={{ code: 'FO', label: 'First Officer' }}
            rows={[
              { label: 'Aircraft', value: 'Airbus A320' },
              { label: 'Cadet track', value: '24 months' },
              { label: 'Cadet age', value: '18–29' },
              { label: 'Stipend', value: 'AED 5,000/mo' },
            ]}
            footer="International recruitment 2026"
          />
        }
        afterOverview={<A320Routes />}
        outcomesContent={<A320Pay />}
      />
    );
  }

  if (id === 'cabin-crew') {
    return (
      <CoursePageTemplate
        data={data}
        batchKey="cabinCrew"
        heroAside={
          <PhotoFrame
            src="/images/photos/student-04-cabin-uniform-rooftop.webp"
            alt="Future Wings cabin crew student in uniform"
            width={560}
            height={1200}
            position="center 15%"
            chip={{ title: 'Interview-ready in 5–6 months', text: 'Grooming, service and safety training' }}
          />
        }
        afterOverview={<CabinMentorship />}
        beforeCta={<BrochureDownload brochures={BROCHURES.filter((b) => b.slug === 'cabin-crew-ground-staff')} />}
      />
    );
  }

  if (id === 'adapt') {
    return (
      <CoursePageTemplate
        data={data}
        heroAside={
          <PhotoFrame
            src="/images/courses/adapt-hero.webp"
            alt="ADAPT aptitude test preparation at Future Wings"
            width={960}
            height={640}
            position="center"
            chip={{ title: 'ADAPT, CASS & COMPASS', text: 'Structured practice for airline selection' }}
          />
        }
        afterCurriculum={<AdaptDisclaimer />}
      />
    );
  }

  if (id === 'cadet') {
    return (
      <CoursePageTemplate
        data={data}
        heroAside={
          <PhotoFrame
            src="/images/courses/cadet-hero.webp"
            alt="Cadet pilot programme preparation at Future Wings"
            width={960}
            height={640}
            position="center"
            chip={{ title: 'IndiGo · Air India · Akasa · SpiceJet', text: 'Eligibility audit for every live programme' }}
          />
        }
        afterOverview={<CadetProgrammes />}
        afterCurriculum={<CadetNios />}
      />
    );
  }

  // ground staff
  return (
    <CoursePageTemplate
      data={data}
      batchKey="groundStaff"
      heroAside={
        <BoardingPass
          from={{ code: 'CHK', label: 'Check-in' }}
          to={{ code: 'GTE', label: 'Gate' }}
          rows={[
            { label: 'Programme', value: 'Ground Staff' },
            { label: 'Duration', value: '4–5 months' },
            { label: 'Systems', value: 'DCS training' },
            { label: 'Placement', value: '100% assistance' },
          ]}
          footer="Airport operations track"
        />
      }
      outcomesContent={<GroundStaffSalary />}
      beforeCta={<BrochureDownload brochures={BROCHURES.filter((b) => b.slug === 'cabin-crew-ground-staff')} />}
    />
  );
}
