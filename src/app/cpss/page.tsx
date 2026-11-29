import type { Metadata } from 'next';
import CoursePageTemplate from '@/components/course/CoursePageTemplate';
import { InstrumentPanel } from '@/components/course/HeroVisuals';
import { CpssWarning, CpssParts } from '@/components/course/CourseExtras';
import { COURSE_PAGES } from '@/data/coursePages';
import { abs } from '@/lib/schema';

const data = COURSE_PAGES.cpss;

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  alternates: { canonical: abs(data.path) },
  openGraph: { title: data.meta.title, description: data.meta.description, url: abs(data.path) },
};

export default function CpssPage() {
  return (
    <CoursePageTemplate
      data={data}
      batchKey="cpss"
      heroAside={<InstrumentPanel />}
      afterOverview={<CpssWarning />}
      outcomesContent={<CpssParts />}
    />
  );
}
