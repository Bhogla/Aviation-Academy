import { MessageCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import Callout from '@/components/page/Callout';
import CheckList from '@/components/page/CheckList';
import StepTimeline from '@/components/page/StepTimeline';
import IconTiles from '@/components/page/IconTiles';
import FeeTable from '@/components/page/FeeTable';
import FaqBlock from '@/components/page/FaqBlock';
import JsonLd from '@/components/page/JsonLd';
import Reveal from '@/components/page/Reveal';
import GlanceStrip from '@/components/course/GlanceStrip';
import SubNav, { type SubNavItem } from '@/components/course/SubNav';
import MobileActionBar from '@/components/course/MobileActionBar';
import CourseTestimonials from '@/components/course/CourseTestimonials';
import FinalCtaSection from '@/components/sections/FinalCtaSection';
import { BATCH_DATES, CONTACT, WA_MESSAGES } from '@/data/site';
import { getCourse } from '@/data/courses';
import type { CoursePageData } from '@/data/coursePages';
import { TESTIMONIALS } from '@/data/testimonials';
import { waLink } from '@/lib/whatsapp';
import { abs } from '@/lib/schema';

interface CoursePageTemplateProps {
  data: CoursePageData;
  heroAside?: React.ReactNode;
  /** Extra content rendered right after the overview (e.g. route cards, warning) */
  afterOverview?: React.ReactNode;
  /** Replaces the default outcomes tiles (e.g. A320 pay chart, CPSS test parts) */
  outcomesContent?: React.ReactNode;
  /** Extra content inside the curriculum section, after the subjects */
  afterCurriculum?: React.ReactNode;
  /** Content placed after the last content section and before the final CTA */
  beforeCta?: React.ReactNode;
  batchKey?: keyof typeof BATCH_DATES;
}

export default function CoursePageTemplate({
  data,
  heroAside,
  afterOverview,
  outcomesContent,
  afterCurriculum,
  beforeCta,
  batchKey,
}: CoursePageTemplateProps) {
  const course = getCourse(data.id);
  const batchDate = batchKey ? BATCH_DATES[batchKey] : null;
  const testimonials = data.testimonialIds
    .map((id) => TESTIMONIALS.find((t) => t.id === id))
    .filter((t): t is (typeof TESTIMONIALS)[number] => Boolean(t));

  const hasSteps = data.steps.items.length > 0;
  const hasOutcomes = data.outcomes.tiles.length > 0 || Boolean(outcomesContent);
  const hasFaqs = data.faqs.length > 0;

  const nav: SubNavItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'curriculum', label: data.id === 'a320' ? 'Preparation' : 'Curriculum' },
    ...(hasSteps ? [{ id: 'how-it-works', label: data.id === 'a320' ? 'Selection' : 'How it works' }] : []),
    { id: 'fees', label: 'Fees' },
    ...(hasOutcomes ? [{ id: 'outcomes', label: data.id === 'cpss' ? 'The test' : data.id === 'a320' ? 'Pay' : 'Careers' }] : []),
    ...(hasFaqs ? [{ id: 'faqs', label: 'FAQs' }] : []),
  ];

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: data.meta.description,
    url: abs(data.path),
    provider: { '@id': `${abs('/')}#organization`, '@type': 'EducationalOrganization', name: 'Future Wings Aviation Academy' },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: course.modeLabel.includes('ONLINE') ? ['online', 'onsite'] : ['onsite'],
      location: 'Dehradun, Uttarakhand, India',
    },
  };

  return (
    <div className="has-action-bar has-subnav">
      <JsonLd data={courseSchema} />

      <PageHero
        overlap
        crumbs={[
          { name: 'Courses', href: '/courses' },
          { name: data.crumb, href: data.path },
        ]}
        kicker={data.hero.kicker}
        title={data.hero.title}
        intro={data.hero.intro}
        actions={
          <>
            <EnquiryButton course={data.id}>{data.hero.primaryLabel}</EnquiryButton>
            <Button variant="outline" size="lg" href={waLink(CONTACT.whatsappNumber, WA_MESSAGES[data.waKey])} external>
              <MessageCircle size={18} aria-hidden />
              Chat on WhatsApp
            </Button>
          </>
        }
        footnote={
          batchDate ? (
            <Callout variant="notice" className="max-w-xl py-3 md:py-3">
              <span className="font-semibold">Next batch: {batchDate}.</span> Limited seats.
            </Callout>
          ) : undefined
        }
        aside={heroAside}
      />

      <GlanceStrip items={data.glance} />

      {/* The sticky SubNav needs a tall parent: this wrapper spans every section it links to. */}
      <div className="pt-10 md:pt-14">
        <SubNav items={nav} />

      {/* Overview */}
      <section id="overview" className="py-16 md:py-24">
        <Container>
          <Reveal className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader kicker="OVERVIEW" title={data.overview.title} className="mb-6 md:mb-6" />
              <div className="space-y-4 type-body-lg text-ink-muted">
                {data.overview.paragraphs.map((p) => (
                  <p key={p} className="max-w-[62ch] text-pretty">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-5">
              <div className="rounded-[var(--radius-xl)] border border-line bg-cloud p-6 md:p-8">
                <p className="type-kicker text-sky-700">Who it&apos;s for</p>
                <p className="type-h4 mt-2 text-navy-700">{course.audience}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {course.eligibilityHighlights.map((h) => (
                    <li key={h} className="flex gap-2 type-small text-ink">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" />
                      {h}
                    </li>
                  ))}
                </ul>
                <EnquiryButton course={data.id} size="md" variant="secondary" className="mt-6 w-full">
                  Ask a counsellor
                </EnquiryButton>
              </div>
            </aside>
          </Reveal>
          {afterOverview && <div className="mt-12 md:mt-16">{afterOverview}</div>}
        </Container>
      </section>

      {/* Eligibility */}
      <section id="eligibility" className="bg-cloud py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader kicker="ELIGIBILITY" title={data.eligibility.title} />
            </div>
            <Reveal className="lg:col-span-7">
              <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
                <CheckList items={data.eligibility.items} />
              </div>
              {data.eligibility.note && (
                <Callout variant="eligibility" className="mt-5">
                  {data.eligibility.note}
                </Callout>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-16 md:py-24">
        <Container>
          <SectionHeader kicker={data.curriculum.kicker} title={data.curriculum.title} intro={data.curriculum.intro} />
          {data.curriculum.subjects && (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {data.curriculum.subjects.map(({ icon: Icon, title, items }, i) => (
                <Reveal as="li" key={title} delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-canvas p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100">
                        <Icon size={20} className="text-sky-700" aria-hidden />
                      </span>
                      <h3 className="type-h4 text-navy-700">{title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {items.map((it) => (
                        <li key={it} className="flex gap-2.5 type-small text-ink-muted">
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span className="text-pretty">{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ul>
          )}
          {data.curriculum.list && (
            <div className="rounded-[var(--radius-xl)] border border-line bg-cloud p-6 md:p-8">
              <CheckList items={data.curriculum.list} columns={2} />
            </div>
          )}
          {afterCurriculum && <div className="mt-12">{afterCurriculum}</div>}
        </Container>
      </section>

      {/* How it works */}
      {hasSteps && (
      <section id="how-it-works" className="bg-cloud py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-40 lg:self-start">
              <SectionHeader kicker="STEP BY STEP" title={data.steps.title} intro={data.steps.intro} />
              <EnquiryButton course={data.id} size="md" className="hidden lg:inline-flex">
                {data.hero.primaryLabel}
              </EnquiryButton>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] md:p-8">
                <StepTimeline steps={data.steps.items} />
              </div>
            </div>
          </div>
        </Container>
      </section>
      )}

      {/* Fees */}
      <section id="fees" className="py-16 md:py-24">
        <Container>
          <SectionHeader kicker="FEES" title={data.fees.title} intro={data.fees.intro} />
          {data.fees.onCall ? (
            <div className="flex flex-col items-start gap-6 rounded-[var(--radius-xl)] border border-line bg-sky-50 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="type-h4 text-navy-700">Fee shared on your counselling call</p>
                <p className="type-body mt-1 max-w-xl text-ink-muted text-pretty">
                  We explain the full cost, what&apos;s included and instalment options in one short call. No obligation.
                </p>
              </div>
              <EnquiryButton course={data.id} size="md" className="shrink-0">
                Get the fee details
              </EnquiryButton>
            </div>
          ) : (
            <div className="space-y-8">
              {data.fees.tables?.map((t) => (
                <div key={t.caption}>
                  <h3 className="type-h4 mb-4 text-navy-700">{t.caption}</h3>
                  <FeeTable rows={t.rows} total={t.total} caption={t.caption} />
                </div>
              ))}
              {data.fees.notes && (
                <Callout variant="note">
                  {data.fees.notes.map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </Callout>
              )}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="outline" size="md" href="/fee-structure">
                  Full fee structure
                </Button>
                <Button variant="ghost" size="md" href="/education-loan">
                  Need finance? Explore education loans →
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Outcomes */}
      {hasOutcomes && (
      <section id="outcomes" className="bg-cloud py-16 md:py-24">
        <Container>
          <SectionHeader kicker={data.outcomes.kicker} title={data.outcomes.title} intro={data.outcomes.intro} />
          {outcomesContent ?? <IconTiles items={data.outcomes.tiles} columns={4} />}
          {data.outcomes.note && <p className="type-small mt-6 max-w-2xl text-ink-muted text-pretty">{data.outcomes.note}</p>}
        </Container>
      </section>
      )}

      {testimonials.length > 0 && <CourseTestimonials items={testimonials} />}

      {/* FAQs */}
      {hasFaqs && (
      <section id="faqs" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeader kicker="FAQS" title="Questions we hear most" />
            </div>
            <div className="lg:col-span-8">
              <FaqBlock items={data.faqs} idPrefix={data.id} />
            </div>
          </div>
        </Container>
      </section>
      )}

      </div>

      {beforeCta && (
      <section className="py-16 md:py-24">
        <Container>
          {beforeCta}
        </Container>
      </section>
      )}

      <FinalCtaSection heading={data.cta.heading} text={data.cta.text} defaultCourse={data.id} />

      <MobileActionBar course={data.id} />
    </div>
  );
}
