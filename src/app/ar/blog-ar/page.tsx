import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { BLOGS, getBlogPath } from '@/data/blogs';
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
      <section className="pb-10 pt-14 md:pt-20">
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
          <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
            {BLOGS.ar.map((article, idx) => (
              <Link
                key={article.slug}
                href={getBlogPath(article, 'ar')}
                className="group grid items-start gap-4 py-8 transition-opacity hover:opacity-75 sm:grid-cols-[44px_1fr_auto]"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="font-mono text-[13px] pt-1" style={{ color: 'var(--muted-2)' }}>
                  0{idx + 1}
                </span>
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                    <span>{article.tag}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display mb-2 text-[21px] font-bold leading-snug tracking-tight" style={{ color: 'var(--ink)' }}>
                    {article.title}
                  </h2>
                  <p className="max-w-[620px] text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {article.desc}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0" style={{ color: 'var(--muted)' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
