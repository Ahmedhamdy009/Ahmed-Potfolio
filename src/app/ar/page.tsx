import type { Metadata } from 'next';
import { HomePageView } from '@/components/HomePageView';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'أحمد حمدي — مهندس ووردبريس وواجهات أمامية | مواقع ومتاجر ووكومرس فائقة السرعة',
  description:
    'أحمد حمدي مهندس ووردبريس وواجهات أمامية يجمع بين React و Next.js وخبرة ووردبريس وووكومرس لبناء مواقع سريعة بأداء 95–99 على PageSpeed.',
  openGraph: {
    locale: 'ar_EG',
    alternateLocale: 'en_US',
    title: 'أحمد حمدي — مهندس ووردبريس وواجهات أمامية',
    description:
      'أبني مواقع شركات ومنصات عقارية ومتاجر ووكومرس سريعة ومستقرة بأعلى معايير هندسة الويب.',
    images: [{ url: SITE.ogImage }],
  },
  alternates: {
    canonical: `${SITE.url}/ar/`,
    languages: {
      en: `${SITE.url}/`,
      ar: `${SITE.url}/ar/`,
    },
  },
};

export default function ArabicHomePage() {
  return <HomePageView locale="ar" />;
}
