import type { Metadata } from 'next';
import { HomePageView } from '@/components/HomePageView';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'أحمد حمدي — مهندس ووردبريس وواجهات أمامية | مواقع ومتاجر ووكومرس فائقة السرعة',
  description:
    'أحمد حمدي مهندس ووردبريس وواجهات أمامية يجمع بين React و Next.js وخبرة ووردبريس وووكومرس لبناء مواقع سريعة بأداء 95–99 على PageSpeed.',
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
