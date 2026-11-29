import { CONTACT, ORG, FOUNDER } from '@/data/site';

export const SITE_URL = ORG.url;

export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: ORG.name,
  alternateName: ORG.shortName,
  legalName: ORG.legalName,
  url: SITE_URL,
  logo: abs('/images/logo/logo-640.webp'),
  image: abs('/images/hero/hero-poster.webp'),
  telephone: CONTACT.phone1.replace(/\s/g, ''),
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '363 Chakkitola Road, Near Solitaire Heights Apartment',
    addressLocality: 'Dehradun',
    addressRegion: 'Uttarakhand',
    postalCode: '248001',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng },
  hasMap: CONTACT.googleMapsUrl ?? undefined,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  founder: {
    '@type': 'Person',
    name: 'Wing Commander Rohit',
    jobTitle: FOUNDER.role,
    image: abs(FOUNDER.image.src),
  },
};

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.href),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
