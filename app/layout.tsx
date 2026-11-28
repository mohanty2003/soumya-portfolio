import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

const SITE_URL = 'https://soumya-mohanty.vercel.app';
const OG_IMAGE = `${SITE_URL}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Soumya Ranjan Mohanty — Ph.D. Research Scholar, Cryogenic Engineering',
    template: '%s — Soumya Ranjan Mohanty',
  },
  description:
    'Ph.D. Research Scholar at NIT Rourkela specializing in Cryogenic Engineering, Heat Transfer, Computational Fluid Dynamics and Thermohydraulic Systems.',
  keywords: [
    'Cryogenics',
    'Heat Transfer',
    'CFD',
    'Multiphase Flow',
    'Thermohydraulics',
    'Helium Systems',
    'NIT Rourkela',
    'Mechanical Engineering',
    'Thermal Engineering',
    'Soumya Ranjan Mohanty',
  ],
  authors: [{ name: 'Soumya Ranjan Mohanty' }],
  creator: 'Soumya Ranjan Mohanty',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Soumya Ranjan Mohanty — Research Portfolio',
    title: 'Soumya Ranjan Mohanty — Ph.D. Research Scholar, Cryogenic Engineering',
    description:
      'Ph.D. Research Scholar at NIT Rourkela specializing in Cryogenic Engineering, Heat Transfer, CFD and Thermohydraulic Systems.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Soumya Ranjan Mohanty' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Soumya Ranjan Mohanty — Ph.D. Research Scholar',
    description:
      'Cryogenic Engineering research at NIT Rourkela — Heat Transfer, CFD, Multiphase Flow & Thermohydraulics.',
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: SITE_URL },
  themeColor: '#090e1a',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Soumya Ranjan Mohanty',
  jobTitle: 'Ph.D. Research Scholar',
  department: 'Mechanical Engineering',
  worksFor: {
    '@type': 'CollegeOrUniversity',
    name: 'National Institute of Technology Rourkela',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rourkela',
    addressRegion: 'Odisha',
    addressCountry: 'India',
  },
  knowsAbout: [
    'Cryogenics',
    'Heat Transfer',
    'Computational Fluid Dynamics',
    'Multiphase Flow',
    'Thermohydraulics',
    'Helium Systems',
  ],
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen antialiased`}>
        <div className="ambient-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
