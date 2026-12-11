import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import ClientShell from '@/components/ClientShell';
import JsonLd from '@/components/page/JsonLd';
import { ORGANIZATION_SCHEMA } from '@/lib/schema';

const sora = localFont({
  src: [
    { path: '../fonts/sora-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/sora-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sora',
  display: 'swap',
});

const inter = localFont({
  src: '../fonts/inter-latin.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

const jetbrains = localFont({
  src: '../fonts/jetbrains-mono-latin-500-normal.woff2',
  weight: '500',
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Future Wings Aviation Academy, Dehradun · Pilot Training',
    template: '%s · Future Wings',
  },
  description:
    'CPL ground school, CPSS coaching, cabin crew and ground staff training in Dehradun. Led by Capt/Wg. Cdr (Retd.) Rohit Kadyan. Online and offline batches.',
  metadataBase: new URL('https://www.futurewingsavn.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'Future Wings Aviation Academy',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Future Wings Aviation Academy, Dehradun' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Future Wings Aviation Academy, Dehradun' }],
  },
  robots: { index: true, follow: true },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <meta name="theme-color" content="#183961" />
        <JsonLd data={ORGANIZATION_SCHEMA} />
      </head>
      <body>
        {/* Skip to main content */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
