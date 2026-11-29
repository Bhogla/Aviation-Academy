import Image from 'next/image';
import { Quote, Star } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/page/SectionHeader';
import type { Testimonial } from '@/data/testimonials';
import { cn } from '@/lib/cn';

function Avatar({ t }: { t: Testimonial }) {
  if (t.photoFile) {
    return (
      <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full">
        <Image
          src={`/images/photos/${t.photoFile.replace(/\.(jpe?g|png)$/, '.webp')}`}
          alt={t.name}
          fill
          sizes="48px"
          className="object-cover object-top"
        />
      </span>
    );
  }
  const initials = t.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 font-display font-semibold text-navy-700">
      {initials}
    </span>
  );
}

/** Two to four relevant testimonials on a course page. */
export default function CourseTestimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="py-16 md:py-24" aria-label="Student stories">
      <Container>
        <SectionHeader kicker="STUDENT STORIES" title="From students who took this path" />
        <ul className={cn('grid gap-4 md:gap-6', items.length >= 3 ? 'md:grid-cols-2' : 'md:grid-cols-2')}>
          {items.map((t) => (
            <li key={t.id} className="flex flex-col rounded-[var(--radius-xl)] border border-line bg-canvas p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <Quote size={28} className="fill-current text-sky-300" aria-hidden />
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" aria-hidden />
                  ))}
                </span>
              </div>
              <p className="type-body flex-1 text-ink-muted text-pretty">&ldquo;{t.shortText}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <Avatar t={t} />
                <div>
                  <p className="font-semibold text-navy-700">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.tagline}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
