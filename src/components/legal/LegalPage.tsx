import Container from '@/components/ui/Container';
import PageHero from '@/components/page/PageHero';

/** Shared shell for Privacy and Terms. */
export default function LegalPage({
  title,
  href,
  updated,
  intro,
  children,
}: {
  title: string;
  href: string;
  updated: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        crumbs={[{ name: title, href }]}
        kicker="LEGAL"
        title={title}
        intro={intro}
        footnote={<p className="type-small text-ink-muted">Last updated: {updated}</p>}
      />
      <section className="py-12 md:py-20">
        <Container size="slim">
          <div className="prose-fw">{children}</div>
        </Container>
      </section>
    </>
  );
}
