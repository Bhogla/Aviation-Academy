import { FileText } from 'lucide-react';
import Reveal from '@/components/page/Reveal';
import type { Brochure } from '@/data/site';

interface BrochureDownloadProps {
  brochures: Brochure[];
  heading?: string;
}

export default function BrochureDownload({
  brochures,
  heading = 'Downloads',
}: BrochureDownloadProps) {
  return (
    <div>
      <h3 className="type-kicker mb-4 text-sky-700">{heading}</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {brochures.map((b) => (
          <Reveal key={b.slug}>
            <a
              href={b.file}
              download
              target="_blank"
              rel="noopener"
              aria-label={`Download the ${b.title} (PDF, ${b.size})`}
              className="group flex h-full gap-4 rounded-[var(--radius-lg)] border border-line bg-canvas p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-sky-100 transition-colors group-hover:bg-sky-200">
                <FileText size={20} className="text-sky-700" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="type-body font-semibold text-navy-700 group-hover:text-sky-700 transition-colors">
                  {b.title}
                </p>
                <p className="mt-0.5 type-small text-ink-muted text-pretty">{b.description}</p>
                <p className="mt-2 type-small font-medium text-ink-muted/70">
                  PDF · {b.size} · {b.pages} pages
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
