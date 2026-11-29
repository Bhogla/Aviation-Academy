import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion, { AccordionItem } from '@/components/ui/Accordion';
import Reveal from '@/components/motion/Reveal';

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'q1',
    question: 'Is Future Wings a flying school?',
    answer:
      'No. We are a pilot preparation and mentorship institute. We train you for the DGCA theory exams and guide you through medicals and paperwork. Your 200 hours of flying are completed at a partner flying school in India or abroad.',
  },
  {
    id: 'q2',
    question: 'Who can join the pilot programme?',
    answer:
      'Students who have passed 10+2 with Physics and Mathematics (NIOS is accepted) and are at least 17 years old. Science and technical graduates are welcome too. You\'ll also need to clear the DGCA Class 2 and Class 1 medicals.',
  },
  {
    id: 'q3',
    question: 'How long is the ground training?',
    answer:
      'About three months for the CPL ground school. Flying training at a partner school usually takes another 10 to 12 months, depending on weather and your progress.',
  },
  {
    id: 'q4',
    question: 'Can I study online?',
    answer:
      'Yes. You can join live online classes from anywhere in India. Many students start online and visit Dehradun later.',
  },
  {
    id: 'q5',
    question: 'Do you help with DGCA exams and medicals?',
    answer:
      'Yes. We prepare you for every DGCA subject and guide you through the Class 2 and Class 1 medical process, your DGCA computer number and RTR(A).',
  },
  {
    id: 'q6',
    question: 'Is your ground school "DGCA approved"?',
    answer:
      'No ground school in India is officially "DGCA approved", and any institute that claims this is misleading you. What matters is a syllabus aligned to DGCA exams and teachers who know the subjects deeply.',
  },
  {
    id: 'q7',
    question: 'Do you offer education loans?',
    answer:
      'We help you apply for an education loan through our lending partner. Approval and terms are decided by the lender.',
  },
  {
    id: 'q8',
    question: 'What support do I get after the course?',
    answer:
      'Your mentor stays with you for flying school selection, licensing and airline interview preparation.',
  },
  {
    id: 'q9',
    question: 'How do I reach Dehradun?',
    answer:
      'Jolly Grant Airport has regular flights from major cities, and Dehradun is well connected by train and road. We can help outstation students with PG accommodation.',
  },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: typeof item.answer === 'string' ? item.answer : '',
    },
  })),
};

export default function FaqSection() {
  return (
    <section className="py-16 md:py-24 bg-cloud" aria-label="Frequently asked questions">
      {/* JSON-LD for FAQ rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <Container>
        <div className="max-w-2xl mx-auto">
          <Reveal className="text-center mb-10">
            <Kicker>FAQS</Kicker>
            <SectionHeading className="mt-3 text-balance">
              Questions parents and students ask us most.
            </SectionHeading>
          </Reveal>

          <Accordion items={FAQ_ITEMS} />
        </div>
      </Container>
    </section>
  );
}
