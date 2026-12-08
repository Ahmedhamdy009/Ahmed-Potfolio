import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
import type { Locale } from '@/data/site';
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
  const contactHref = isAr ? '/ar/#contact' : '/#contact';

  return (
    <PageShell locale={locale} switchHref={switchHref}>
      <section className="pb-8 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold" style={{ color: 'var(--muted)' }}>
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

          <span className="mb-2.5 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            {copy.categoryLabel} · {project.year}
          </span>
          <h1 className="mb-4 max-w-[820px] text-[30px] font-extrabold leading-tight tracking-tight sm:text-[46px]" style={{ color: 'var(--ink)' }}>
            {copy.title}
          </h1>
          <p className="mb-6 max-w-[680px] text-[17px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {copy.summary}
          </p>

          <div className="mb-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border px-3 py-1 text-[12.5px] font-bold"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink-2)' }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>{isAr ? 'زيارة الموقع المباشر' : 'Visit Live Website'}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-[14.5px] font-bold transition-colors hover:border-[var(--ink)]"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            >
              <span>{isAr ? 'ناقش مشروعاً مشابهاً' : 'Discuss a Similar Build'}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-2">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <CaseStudyGallery gallery={project.gallery} title={copy.title} locale={locale} />

          {/* Challenge / Architecture / Impact */}
          <div className="mb-8 grid gap-5 md:grid-cols-3">
            {[
              { k: isAr ? '01 · التحدي' : '01 · CHALLENGE', v: copy.challenge },
              { k: isAr ? '02 · الحل والهندسة' : '02 · ARCHITECTURE', v: copy.solution },
              { k: isAr ? '03 · النتيجة الموثقة' : '03 · VERIFIED IMPACT', v: copy.result },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-[20px] border p-6"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="mb-2 text-[11.5px] font-bold tracking-wider" style={{ color: 'var(--accent)' }}>
                  {item.k}
                </div>
                <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {item.v}
                </p>
              </div>
            ))}
          </div>

          {/* Engineering Highlights */}
          <div
            className="mb-10 rounded-[22px] border p-6 md:p-7"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <h2 className="mb-4 text-[18px] font-extrabold" style={{ color: 'var(--ink)' }}>
              {isAr ? 'أبرز النقاط الهندسية المُسلّمة' : 'Key Engineering Deliverables'}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {copy.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5 text-[14.5px] font-semibold" style={{ color: 'var(--ink-2)' }}>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Project */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border p-7"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
          >
            <div>
              <span className="mb-1 block text-[11.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {isAr ? 'المشروع التالي' : 'Next Case Study'}
              </span>
              <h3 className="text-[20px] font-extrabold" style={{ color: 'var(--ink)' }}>
                {nextCopy.title}
              </h3>
            </div>
            <Link
              href={getProjectPath(nextProject, locale)}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
            >
              <span>{isAr ? 'استعراض المشروع' : 'View Case Study'}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
