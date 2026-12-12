import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOGS, getBlogPath, type BlogArticle } from '@/data/blogs';
import { SITE, type Locale } from '@/data/site';
import { PageShell } from './PageShell';
import { ReadingProgress } from './ReadingProgress';

export function BlogArticleView({ article, locale }: { article: BlogArticle; locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const list = BLOGS[locale];
  const idx = list.findIndex((b) => b.slug === article.slug);
  const nextArticle = list[(idx + 1) % list.length];

  const homeHref = isAr ? '/ar/' : '/';
  const blogHref = isAr ? '/ar/blog-ar/' : '/blog/';
  const switchHref = isAr ? `/blog/${article.altSlug}/` : `/ar/blog/${article.altSlug}/`;
  const contactHref = isAr ? '/ar/#contact' : '/#contact';

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.desc,
    image: `${SITE.url}${article.img}`,
    author: { '@type': 'Person', name: 'Ahmed Hamdy', url: SITE.url },
    inLanguage: locale,
  };

  return (
    <PageShell locale={locale} switchHref={switchHref}>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <section className="pb-10 pt-14 md:pt-20">
        <div className="mx-auto w-full max-w-[760px] px-6">
          <div className="mb-6 flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
            <Link href={homeHref} className="hover:text-[var(--ink)]">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={blogHref} className="hover:text-[var(--ink)]">
              {isAr ? 'المقالات' : 'Writing'}
            </Link>
          </div>

          <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            {article.tag} · {article.readTime}
          </span>
          <h1 className="font-display mb-4 text-[30px] font-bold leading-tight tracking-tight sm:text-[44px]" style={{ color: 'var(--ink)' }}>
            {article.title}
          </h1>
          <p className="text-[17px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {article.desc}
          </p>
        </div>
      </section>

      <section className="pb-24 pt-2">
        <div className="mx-auto w-full max-w-[760px] px-6">
          <div className="mb-10 overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <img
              src={article.img}
              alt={article.title}
              decoding="async"
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <article
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: article.bodyHtml || `<p>${article.desc}</p>` }}
          />

          {/* Next Guide Navigation */}
          <Link
            href={getBlogPath(nextArticle, locale)}
            className="group mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-8 transition-opacity hover:opacity-75"
            style={{ borderColor: 'var(--line)' }}
          >
            <div>
              <span className="mb-1 block font-mono text-[11.5px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'المقال التالي' : 'Next Article'}
              </span>
              <h3 className="font-display text-[20px] font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
                {nextArticle.title}
              </h3>
            </div>
            <Arrow className="h-5 w-5 shrink-0" style={{ color: 'var(--ink)' }} />
          </Link>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-8"
            style={{ borderColor: 'var(--line)' }}
          >
            <div>
              <h3 className="font-display mb-1 text-[19px] font-bold" style={{ color: 'var(--ink)' }}>
                {isAr ? 'تريد مناقشة مشروع أو فرصة عمل؟' : 'Want to discuss a role or project?'}
              </h3>
              <p className="text-[14.5px]" style={{ color: 'var(--muted)' }}>
                {isAr ? 'تواصل معي مباشرة وسأرد عليك خلال ساعات.' : 'Reach out directly — I reply personally.'}
              </p>
            </div>
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
            >
              <span>{isAr ? 'تواصل الآن' : 'Get in touch'}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
