import type { Metadata } from 'next';

import FlightHero from '@/components/hero/FlightHero';
import GoalSelector from '@/components/sections/GoalSelector';
import StatsSection from '@/components/sections/StatsSection';
import PartnersMarquee from '@/components/sections/PartnersMarquee';
import FounderSection from '@/components/sections/FounderSection';
import CoursesSection from '@/components/sections/CoursesSection';
import RoadmapSection from '@/components/sections/RoadmapSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import StudyModesSection from '@/components/sections/StudyModesSection';
import WhyDehradunSection from '@/components/sections/WhyDehradunSection';
import GallerySection from '@/components/sections/GallerySection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import QuizTeaserSection from '@/components/sections/QuizTeaserSection';
import FaqSection from '@/components/sections/FaqSection';
import FinalCtaSection from '@/components/sections/FinalCtaSection';
import InstagramReelsSection from '@/components/sections/InstagramReelsSection';
import LocationSection from '@/components/sections/LocationSection';

export const metadata: Metadata = {
  title: 'Future Wings Aviation Academy, Dehradun · Pilot Training',
  description:
    'CPL ground school, CPSS coaching, cabin crew and ground staff training in Dehradun. Led by Capt/Wg. Cdr (Retd.) Rohit Kadyan. Online and offline batches.',
  alternates: { canonical: 'https://www.futurewingsavn.com' },
  openGraph: {
    title: 'Future Wings Aviation Academy, Dehradun · Pilot Training',
    description:
      'CPL ground school, CPSS coaching, cabin crew and ground staff training in Dehradun. Led by Capt/Wg. Cdr (Retd.) Rohit Kadyan.',
    url: 'https://www.futurewingsavn.com',
    siteName: 'Future Wings Aviation Academy',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Future Wings Aviation Academy, Dehradun' }],
  },
};

export default function HomePage() {
  return (
    <>

      {/* 1. Hero: scroll-driven camera flight (plane → cockpit → cabin → apron) */}
      <FlightHero />

      {/* 1B. Course picker */}
      <GoalSelector />

      {/* 2. Stats strip */}
      <StatsSection />

      {/* 2B. Partners marquee */}
      <PartnersMarquee />

      {/* 3. Founder */}
      <FounderSection />

      {/* 3B. Instagram reels */}
      <InstagramReelsSection />

      {/* 4. Courses */}
      <CoursesSection />

      {/* 5. CPL Roadmap */}
      <RoadmapSection />

      {/* 6. Why Future Wings */}
      <WhyUsSection />

      {/* 7. Study modes */}
      <StudyModesSection />

      {/* 8. Why Dehradun */}
      <WhyDehradunSection />

      {/* 9. Gallery */}
      <GallerySection />

      {/* 10. Testimonials */}
      <TestimonialsSection />

      {/* 11. Scholarship quiz teaser */}
      <QuizTeaserSection />

      {/* 12. FAQs */}
      <FaqSection />

      {/* 13. Final CTA + form */}
      <FinalCtaSection />

      {/* 14. Location */}
      <LocationSection />
    </>
  );
}
