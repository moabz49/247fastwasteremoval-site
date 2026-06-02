import type { Metadata, Viewport } from 'next';
import './globals.css';
import { primaryKeywords, site } from '@/lib/site';

export const metadata: Metadata = {
  applicationName: site.name,
  title: {
    default: '247FastWasteRemoval | Same-Day Waste Removal Greater Manchester',
    template: '%s | 247FastWasteRemoval',
  },
  description:
    'Same-day waste removal and rubbish clearance across Greater Manchester. Fast quotes, clear pricing and same-day slots for house, garden, trade and commercial waste.',
  keywords: [
    ...primaryKeywords,
    'Waste Removal Greater Manchester',
    'Rubbish Removal Greater Manchester',
    'Waste Removal Altrincham',
    'Waste Removal Stockport',
    'Waste Removal Warrington',
    'Waste Removal Salford',
    'Waste Removal Oldham',
    'Waste Removal Rochdale',
    'Waste Removal Bolton',
    'Waste Removal Tameside',
    'Same-day Waste Removal Manchester',
    'Emergency Rubbish Removal Manchester',
    'House Clearance Manchester',
    'House Clearance Greater Manchester',
    'Garden Waste Removal Manchester',
    'Commercial Waste Removal Manchester',
    'Cheap Waste Removal Manchester',
    'Licensed Waste Removal Manchester',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'Waste removal service',
  metadataBase: new URL(site.url),
  openGraph: {
    title: '247FastWasteRemoval | Same-Day Waste Removal Greater Manchester',
    description:
      'Urgent same-day rubbish removal and waste clearance across Greater Manchester. Fast, local, reliable and ready to call now.',
    type: 'website',
    url: site.url,
    siteName: site.name,
    locale: 'en_GB',
    images: [
      {
        url: '/images/hero-white-sprinter-logo.jpg',
        width: 1600,
        height: 900,
        alt: '247FastWasteRemoval same-day waste removal van in Greater Manchester',
      },
    ],
  },
  alternates: {
    canonical: site.url,
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: 'summary_large_image',
    title: '247FastWasteRemoval | Same-Day Waste Removal Greater Manchester',
    description: 'Urgent same-day rubbish removal and waste clearance across Greater Manchester.',
    images: ['/images/hero-white-sprinter-logo.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#ef1010',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
