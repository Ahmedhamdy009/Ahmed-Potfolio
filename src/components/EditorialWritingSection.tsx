'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BLOGS, getBlogPath } from '@/data/blogs';
import type { Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

export function EditorialWritingSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const articles = BLOGS[locale].slice(0, 4);

  const facts = isAr
    ? [
        { k: 'التوفر', v: 'دوام كامل / عمل عن بُعد / مشاريع مختارة' },
        { k: 'أسلوب التنفيذ', v: 'نطاق واضح ← تصميم ← كود نظيف ← إطلاق موثق' },
        { k: 'اللغات', v: 'العربية والإنجليزية (RTL / LTR)' },
        { k: 'التسليم', v: 'ملكية كاملة 100% + فيديو شرح للوحة التحكم' },
      ]
    : [
        { k: 'Availability', v: 'Full-Time / Remote Roles & Select Projects' },
        { k: 'Workflow', v: 'Scope → Interface → Clean Code → Verified Launch' },
        { k: 'Languages', v: 'English & Arabic (Native RTL / LTR)' },
        { k: 'Handover', v: '100% Ownership + Recorded Admin Walkthrough' },
      ];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: Calm About & Key Facts */}
          <FadeUp>
            <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              {isAr ? '03 / عنّي ومنهجية العمل' : '03 / About & Process'}
            </span>
            <h2
              className="font-display mb-5 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px]"
              style={{ color: 'var(--ink)' }}
            >
              {isAr
                ? 'أبني مواقع سريعة وهادئة تدوم لسنوات.'
                : 'Building calm, fast web products built to last.'}
            </h2>
            <p className="mb-8 text-[15.5px] leading-[1.8]" style={{ color: 'var(--muted)' }}>
              {isAr
                ? 'تركيزي دائماً على الأساس الهندسي الصحيح: بنية صفحات نظيفة، تحميل فوري على الجوال، وسهولة إدارة يومية دون تعقيد أو إضافات زائدة. هذا ما تحتاجه الشركات التقنية وما يصنع فرقاً حقيقياً للعملاء.'
                : 'My work centers on fundamentals that never age: clean semantic architecture, sub-second mobile performance, and effortless daily content control. Zero template bloat, zero shortcuts.'}
            </p>

            <dl className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
              {facts.map((item) => (
                <div
                  key={item.k}
                  className="grid gap-1 py-3.5 text-[14px] sm:grid-cols-[120px_1fr]"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <dt className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {item.k}
                  </dt>
                  <dd style={{ color: 'var(--muted)' }}>{item.v}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>

          {/* Right: Clean Typographic Writing Index */}
          <FadeUp delay={0.08}>
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <span className="font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'مقالات تقنية مختارة' : 'Selected Writing'}
              </span>
              <Link
                href={isAr ? '/ar/blog-ar/' : '/blog/'}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold transition-opacity hover:opacity-70"
                style={{ color: 'var(--ink)' }}
              >
                <span>{isAr ? 'جميع المقالات (6)' : 'All 6 articles'}</span>
                <Arrow className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={getBlogPath(article, locale)}
                  className="group flex items-start justify-between gap-5 py-6 transition-opacity hover:opacity-75"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                      <span>{article.tag}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3
                      className="font-display text-[18px] font-bold leading-snug tracking-tight"
                      style={{ color: 'var(--ink)' }}
                    >
                      {article.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{ color: 'var(--muted)' }}
                  />
                </Link>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
