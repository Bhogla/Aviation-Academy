import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import { ORG, CONTACT, SOCIALS } from '@/data/site';
import { PUBLISHED_COURSES } from '@/data/courses';
import FlyingPlane from '@/components/page/FlyingPlane';

// Finish the fly-in once the plane is fully on screen: the footer ends the page,
// so it can never scroll up to the middle of the viewport.
const PLANE_OFFSET: ['start end', 'end end'] = ['start end', 'end end'];

const currentYear = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'How to Become a Pilot', href: '/how-to-become-a-pilot' },
  { label: 'Fee Structure', href: '/fee-structure' },
  { label: 'Education Loan', href: '/education-loan' },
  { label: 'Scholarship Quiz', href: '/scholarship-quiz' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white relative">
      {/* Swoosh line at top edge */}
      <div
        className="h-[3px] w-full"
        style={{ background: 'var(--grad-swoosh)' }}
        aria-hidden
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8 py-16 pb-28 md:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1: Brand */}
          <div className="space-y-5 lg:col-start-1 lg:row-start-1">
            <Image
              src="/images/logo/logo-on-dark-360.webp"
              alt="Future Wings Aviation Academy"
              width={160}
              height={48}
              className="h-12 w-auto object-contain"
              sizes="160px"
            />
            <p className="type-small text-navy-200 leading-relaxed max-w-[280px]">
              {ORG.type}. Led by Capt/Wg. Cdr (Retd.) Rohit Kadyan, ex-Indian Air Force.
            </p>
            {/* Socials — only render confirmed handles */}
            <div className="flex items-center gap-3">
              {SOCIALS.instagram && (
                <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Future Wings on Instagram" className="text-sky-300 hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
              )}
              {SOCIALS.youtube && (
                <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Future Wings on YouTube" className="text-sky-300 hover:text-white transition-colors">
                  <Youtube size={18} />
                </a>
              )}
              {SOCIALS.facebook && (
                <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Future Wings on Facebook" className="text-sky-300 hover:text-white transition-colors">
                  <Facebook size={18} />
                </a>
              )}
              {SOCIALS.linkedin && (
                <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Future Wings on LinkedIn" className="text-sky-300 hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
              )}
              {/* Social row hidden when no URLs are set */}
            </div>
          </div>

          {/* Column 2: Courses */}
          <div className="lg:col-start-2 lg:row-start-1">
            <p className="type-small font-semibold text-white uppercase tracking-wider mb-4">Courses</p>
            <ul className="space-y-2.5">
              {PUBLISHED_COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    href={course.slug}
                    className="type-small text-navy-200 hover:text-white transition-colors"
                  >
                    {course.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Same fly-in plane as the About page. On desktop it fills the space under
              Brand + Courses, beside the taller Quick links and Contact columns. */}
          <div className="overflow-x-clip sm:col-span-2 lg:col-start-1 lg:row-start-2 lg:self-end">
            <FlyingPlane maxWidthClass="max-w-xl" offset={PLANE_OFFSET} />
          </div>

          {/* Column 3: Quick links */}
          <div className="lg:col-start-3 lg:row-start-1 lg:row-span-2">
            <p className="type-small font-semibold text-white uppercase tracking-wider mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-small text-navy-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-start-4 lg:row-start-1 lg:row-span-2">
            <p className="type-small font-semibold text-white uppercase tracking-wider mb-4">Visit or Call</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-sky-300 mt-0.5 shrink-0" aria-hidden />
                <address className="not-italic type-small text-navy-200 leading-relaxed">
                  {CONTACT.addressFull}
                </address>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-sky-300 mt-0.5 shrink-0" aria-hidden />
                <div className="type-small text-navy-200 space-y-1">
                  <a href={CONTACT.phone1Tel} className="block whitespace-nowrap hover:text-white transition-colors">{CONTACT.phone1}</a>
                  <a href={CONTACT.phone2Tel} className="block whitespace-nowrap hover:text-white transition-colors">{CONTACT.phone2}</a>
                  <a href={CONTACT.phone3Tel} className="block whitespace-nowrap hover:text-white transition-colors">{CONTACT.phone3}</a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-sky-300 mt-0.5 shrink-0" aria-hidden />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-navy-200 hover:text-white transition-colors leading-relaxed md:whitespace-nowrap"
                  style={{ fontSize: '0.8125rem', overflowWrap: 'anywhere' }}
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="text-sky-300 shrink-0" aria-hidden />
                <span className="type-small text-navy-200">{CONTACT.hoursShort}</span>
              </li>
              {CONTACT.googleMapsUrl && (
                <li>
                  <a
                    href={CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small text-sky-300 hover:text-white transition-colors"
                  >
                    Get directions
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-navy-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="type-small text-navy-300">
              &copy; {currentYear} {ORG.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="type-small text-navy-300 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="type-small text-navy-300 hover:text-white transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
          <p className="type-small text-navy-400 leading-relaxed max-w-3xl">
            Future Wings is a pilot preparation and training institute, not a flying school. Flying training is completed at partner flying schools. Licences are issued by the DGCA.
          </p>
        </div>
      </div>
    </footer>
  );
}
