'use client';

import { Shield, BookOpen, Compass, Laptop, Home, Users } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import Reveal from '@/components/motion/Reveal';

const FEATURES = [
  {
    Icon: Shield,
    title: 'Led by Capt/Wg. Cdr (Retd.) Rohit Kadyan',
    desc: 'Military discipline and real flying experience in every class.',
  },
  {
    Icon: BookOpen,
    title: 'Concept-first DGCA prep',
    desc: "We teach why, not only what. That's how first-attempt passes happen.",
  },
  {
    Icon: Compass,
    title: 'Honest counselling',
    desc: 'The right course for you, not the most expensive one. Parents are always welcome.',
  },
  {
    Icon: Laptop,
    title: 'Online or offline',
    desc: 'Join live classes from anywhere in India, or study with us in Dehradun.',
  },
  {
    Icon: Home,
    title: 'PG support in Dehradun',
    desc: 'Safe, comfortable PG accommodation arranged for outstation students.',
  },
  {
    Icon: Users,
    title: 'Mentor until you fly',
    desc: 'Your mentor stays with you through medicals, exams, flying school and interviews.',
  },
];

export default function WhyUsSection() {
  return (
    <section className="py-16 md:py-24 bg-sky-50" aria-label="Why Future Wings">
      <Container>
        <Reveal className="text-center mb-12">
          <Kicker>WHY STUDENTS CHOOSE US</Kicker>
          <SectionHeading className="mt-3 mb-4 text-balance">
            Honest guidance before you spend a rupee on flying.
          </SectionHeading>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ Icon, title, desc }) => (
            <StaggerItem key={title} variant="scale-in">
              <div
                className="group bg-canvas rounded-[var(--radius-xl)] p-6 border border-line
                  hover:border-sky-300 hover:shadow-[var(--shadow-md)] transition-all duration-200 h-full"
              >
                <div className="w-11 h-11 rounded-full bg-sky-100 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Icon size={18} className="text-sky-700" aria-hidden />
                </div>
                <h3 className="type-h4 text-navy-700 mb-2">{title}</h3>
                <p className="type-small text-ink-muted text-pretty">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
