import Container from '@/components/ui/Container';
import FounderBlock from '@/components/sections/FounderBlock';

export default function FounderSection() {
  return (
    <section className="py-16 md:py-24 bg-canvas overflow-visible" aria-label="Meet the founder">
      <Container>
        <FounderBlock
          imagePosition="left"
          body={
            <>
              <p className="text-pretty">
                Capt/Wg. Cdr (Retd.) Rohit Kadyan brings 25+ Years of Military &amp; Commercial Flying Experience.
                In the Air Force, discipline isn&apos;t a poster on the wall. It&apos;s how every flight begins and ends.
              </p>
              <p className="text-pretty">
                He started Future Wings to fix a problem he kept seeing: talented students from North India losing years
                and lakhs of rupees to bad advice. Here, every student gets honest counselling, a clear plan and a mentor
                who stays with them until they reach the cockpit or the cabin.
              </p>
            </>
          }
          quote="A syllabus can teach procedure. Only mentorship builds a pilot."
          link={{ href: '/about', label: 'Read our story' }}
        />
      </Container>
    </section>
  );
}
