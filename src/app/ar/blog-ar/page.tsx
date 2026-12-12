import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogArchiveClient } from '@/components/BlogArchiveClient';
import { PageShell } from '@/components/PageShell';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'المقالات التقنية — أحمد حمدي',
  description: 'أدلة عملية في تسريع ووكومرس، معايير Core Web Vitals، وهندسة مواقع ووردبريس والواجهات الأمامية.',
  alternates: {
    canonical: `${SITE.url}/ar/blog-ar/`,
    languages: { en: `${SITE.url}/blog/`, ar: `${SITE.url}/ar/blog-ar/` },
  },
};

export default function ArabicBlogArchivePage() {
  return (
    <PageShell locale="ar" switchHref="/blog/">
      <section className="pb-8 pt-14 md:pt-20">
        <div className="mx-auto w-full max-w-[920px] px-6">
          <div className="mb-6 flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
            <Link href="/ar/" className="hover:text-[var(--ink)]">الرئيسية</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>المقالات</span>
          </div>
          <h1 className="font-display mb-4 text-[34px] font-bold tracking-tight sm:text-[50px]" style={{ color: 'var(--ink)' }}>
            المقالات التقنية
          </h1>
          <p className="max-w-[600px] text-[16.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            أدلة عملية في تسريع متاجر ووكومرس، معايير Core Web Vitals، وبناء واجهات ووردبريس نظيفة وسريعة.
          </p>
        </div>
      </section>

      <section className="pb-28 pt-2">
        <div className="mx-auto w-full max-w-[920px] px-6">
          <BlogArchiveClient locale="ar" />
        </div>
      </section>
    </PageShell>
  );
}
