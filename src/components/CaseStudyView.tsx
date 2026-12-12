import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
import { SITE, type Locale } from '@/data/site';
import { CaseStudyGallery } from './CaseStudyClient';
import { PageShell } from './PageShell';

export function CaseStudyView({ project, locale }: { project: Project; locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const copy = project[locale];
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const nextCopy = nextProject[locale];

  const switchHref = getProjectPath(project, isAr ? 'en' : 'ar');
  const homeHref = isAr ? '/ar/' : '/';
  const workHref = isAr ? '/ar/projects-ar/' : '/project/';
  const contactHref = isAr
    ? `/ar/?ref=${encodeURIComponent(project.id)}#contact`
    : `/?ref=${encodeURIComponent(project.id)}#contact`;

  const creativeWorkLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: copy.title,
    description: copy.summary,
    image: `${SITE.url}${project.cover}`,
    url: `${SITE.url}${getProjectPath(project, locale)}`,
    author: { '@type': 'Person', name: 'Ahmed Hamdy', url: SITE.url },
    keywords: project.stack.join(', '),
    inLanguage: locale,
  };

  return (
    <PageShell locale={locale} switchHref={switchHref}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkLd) }}
      />
      <section className="pb-10 pt-14 md:pt-20">
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <div className="mb-6 flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
            <Link href={homeHref} className="hover:text-[var(--ink)]">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={workHref} className="hover:text-[var(--ink)]">
              {isAr ? 'الأعمال' : 'Work'}
            </Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>{copy.shortName}</span>
          </div>

          <div className="grid items-end gap-8 border-b pb-10 lg:grid-cols-[1.3fr_0.7fr]" style={{ borderColor: 'var(--line)' }}>
            <div>
              <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {copy.categoryLabel} · {project.year}
              </span>
              <h1 className="font-display text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[50px]" style={{ color: 'var(--ink)' }}>
                {copy.title}
              </h1>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">
              <p className="text-[15.5px] leading-relaxed lg:text-end" style={{ color: 'var(--muted)' }}>
                {copy.summary}
              </p>
              <div className="flex flex-wrap items-center gap-5 text-[14px] font-semibold">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 transition-opacity hover:opacity-85"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <span>{isAr ? 'الموقع المباشر' : 'Visit live site'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link href={contactHref} className="transition-opacity hover:opacity-70" style={{ color: 'var(--ink)' }}>
                  {isAr ? 'اطلب مشروعاً مشابهاً' : 'Discuss a similar build'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-2">
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <CaseStudyGallery project={project} locale={locale} />

          {/* Clean Hairline Architecture Breakdown */}
          <div className="mb-14 grid gap-10 border-y py-12 md:grid-cols-3" style={{ borderColor: 'var(--line)' }}>
            {[
              { k: isAr ? '01 / التحدي' : '01 / Challenge', v: copy.challenge },
              { k: isAr ? '02 / الحل الهندسي' : '02 / Architecture', v: copy.solution },
              { k: isAr ? '03 / النتيجة' : '03 / Outcome', v: copy.result },
            ].map((item) => (
              <div key={item.k}>
                <div className="mb-3 font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  {item.k}
                </div>
                <p className="text-[15px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                  {item.v}
                </p>
              </div>
            ))}
          </div>

          {/* Deliverables + Stack */}
          <div className="mb-16 grid gap-10 md:grid-cols-2">
            <div>
              <div className="mb-4 font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'المخرجات الرئيسية' : 'Key Deliverables'}
              </div>
              <ul className="space-y-3 text-[15px]" style={{ color: 'var(--ink-2)' }}>
                {copy.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-4 font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'التقنيات المستخدمة' : 'Technical Stack'}
              </div>
              <p className="font-mono text-[14px] leading-loose" style={{ color: 'var(--muted)' }}>
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          {/* Next Case Study + Archive Recovery Row */}
          <div
            className="flex flex-wrap items-center justify-between gap-6 border-t pt-10"
            style={{ borderColor: 'var(--line)' }}
          >
            <Link
              href={getProjectPath(nextProject, locale)}
              className="group flex flex-1 items-center justify-between gap-4 transition-opacity hover:opacity-75"
            >
              <div>
                <span className="mb-1 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  {isAr ? 'المشروع التالي' : 'Next Case Study'}
                </span>
                <h2 className="font-display text-[24px] font-bold tracking-tight sm:text-[32px]" style={{ color: 'var(--ink)' }}>
                  {nextCopy.title}
                </h2>
              </div>
              <Arrow className="h-6 w-6 shrink-0" style={{ color: 'var(--ink)' }} />
            </Link>

            <Link
              href={workHref}
              className="shrink-0 rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition-colors hover:border-[var(--ink)]"
              style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            >
              {isAr ? 'كل المشاريع' : 'All Projects'}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
