import type { Metadata } from 'next';
import { HomePageView } from '@/components/HomePageView';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Ahmed Hamdy — WordPress & Frontend Engineer | Fast Websites & WooCommerce Stores',
  description:
    'Ahmed Hamdy is a WordPress & Frontend Engineer bridging React/Next.js with deep WordPress & WooCommerce mastery — building 95–99 PageSpeed web products.',
  openGraph: {
    locale: 'en_US',
    alternateLocale: 'ar_EG',
    title: 'Ahmed Hamdy — WordPress & Frontend Engineer',
    description:
      'Bridging React & Next.js with deep WordPress & WooCommerce mastery — shipping clean, fast commercial web products.',
    images: [{ url: SITE.ogImage }],
  },
  alternates: {
    canonical: `${SITE.url}/`,
    languages: {
      en: `${SITE.url}/`,
      ar: `${SITE.url}/ar/`,
    },
  },
};

export default function HomePage() {
  return <HomePageView locale="en" />;
}
