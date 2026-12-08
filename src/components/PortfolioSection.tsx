'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Eye, X } from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
import type { Locale } from '@/data/site';
import { EASE_OUT, FadeUp } from './MotionPrimitives';

type FilterKey = 'all' | 'woocommerce' | 'wordpress' | 'real-estate' | 'frontend';

const FILTERS: Record<Locale, { key: FilterKey; label: string }[]> = {
  en: [
    { key: 'all', label: 'All (7)' },
    { key: 'woocommerce', label: 'WooCommerce' },
    { key: 'wordpress', label: 'WordPress' },
    { key: 'real-estate', label: 'Real Estate' },
    { key: 'frontend', label: 'Frontend' },
  ],
  ar: [
    { key: 'all', label: 'الكل (7)' },
    { key: 'woocommerce', label: 'ووكومرس' },
    { key: 'wordpress', label: 'ووردبريس' },
    { key: 'real-estate', label: 'عقارات' },
    { key: 'frontend', label: 'واجهات أمامية' },
  ],
};

export function PortfolioSection({
  locale,
  isArchive = false,
}: {
  locale: Locale;
  isArchive?: boolean;
}) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [filter, setFilter] = useState<FilterKey>('all');
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [modalImgIdx, setModalImgIdx] = useState(0);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    if (modalProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalProject]);

  const openModal = (project: Project) => {
    setModalProject(project);
    setModalImgIdx(0);
  };

  const requestSimilar = (title: string) => {
    setModalProject(null);
    const note = isAr ? `أرغب في مشروع مشابه لـ: ${title}` : `Interested in a project similar to: ${title}`;
    window.dispatchEvent(new CustomEvent('ah:pick-intent', { detail: { track: 'woocommerce', note } }));
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      className={isArchive ? 'pb-20 pt-4' : 'border-y py-20 md:py-28'}
      style={
        isArchive
          ? undefined
          : {
              backgroundColor: 'var(--bg-alt)',
              borderColor: 'var(--line)',
            }
      }
    >
      <div className="mx-auto w-full max-w-[1160px] px-5">
        {!isArchive && (
          <FadeUp className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[640px]">
              <span
                className="mb-2.5 block text-[12px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                {isAr ? 'الأعمال المختارة' : 'Selected Work'}
              </span>
              <h2 className="mb-2.5 text-[28px] font-extrabold tracking-tight sm:text-[40px]" style={{ color: 'var(--ink)' }}>
                {isAr ? 'مشاريع حقيقية مبنية للأداء والوضوح.' : 'Production builds engineered for speed & conversion.'}
              </h2>
              <p className="text-[16px]" style={{ color: 'var(--muted)' }}>
                {isAr
                  ? 'افحص كل مشروع على الرابط المباشر أو افتح المعاينة السريعة لاستعراض شاشات الكمبيوتر والآيباد والجوال.'
                  : 'Inspect live builds directly, review technical architecture in each case study, or preview screens across devices.'}
              </p>
            </div>
            <Link
              href={isAr ? '/ar/projects-ar/' : '/project/'}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-bold transition-colors hover:border-[var(--ink)]"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line-strong)',
                color: 'var(--ink)',
              }}
            >
              <span>{isAr ? 'أرشيف الأعمال الكامل' : 'Full Archive (7)'}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </FadeUp>
        )}

        {/* Framer Motion Shared-Element Filter Bar */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={isAr ? 'تصفية المشاريع' : 'Filter projects'}>
          {FILTERS[locale].map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className="relative cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-bold transition-colors"
                style={{
                  borderColor: active ? 'transparent' : 'var(--line-strong)',
                  backgroundColor: active ? 'transparent' : 'var(--surface)',
                  color: active ? 'var(--bg)' : 'var(--muted)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--ink)' }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid: Featured full-width first when showing All, then spacious 2-col grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const copy = project[locale];
              const featured = filter === 'all' && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className={`group flex flex-col overflow-hidden rounded-[24px] border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    featured ? 'md:col-span-2 md:grid md:grid-cols-[1.22fr_0.98fr]' : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div
                    onClick={() => openModal(project)}
                    className={`relative cursor-pointer overflow-hidden ${
                      featured ? 'aspect-[16/10] md:aspect-auto md:min-h-[370px]' : 'aspect-[16/10]'
                    }`}
                    style={{ backgroundColor: 'var(--bg-alt)' }}
                  >
                    <img
                      src={project.cover}
                      alt={copy.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(project);
                      }}
                      className="absolute bottom-3.5 end-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#090d16]/80 px-3.5 py-1.5 text-[12.5px] font-bold text-white backdrop-blur-md transition-colors hover:bg-blue-600"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{isAr ? 'معاينة الشاشات' : 'Preview'}</span>
                    </button>
                  </div>

                  <div className={`flex flex-1 flex-col gap-3 ${featured ? 'justify-center p-7 md:p-9' : 'p-6'}`}>
                    <div className="flex items-center justify-between gap-2 text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      <span>{copy.categoryLabel}</span>
                      <span className="font-mono opacity-70" style={{ color: 'var(--muted-2)' }}>
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className={`font-extrabold leading-snug ${featured ? 'text-[22px] sm:text-[27px]' : 'text-[20px]'}`}
                      style={{ color: 'var(--ink)' }}
                    >
                      {copy.title}
                    </h3>

                    <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {copy.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border px-2 py-0.5 text-[11.5px] font-semibold"
                          style={{
                            backgroundColor: 'var(--surface-subtle)',
                            borderColor: 'var(--line)',
                            color: 'var(--ink-2)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-auto border-t pt-3 text-[13px] font-bold"
                      style={{ borderColor: 'var(--line)', color: 'var(--ink-2)' }}
                    >
                      {copy.outcome}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href={getProjectPath(project, locale)}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-bold transition-all hover:-translate-y-0.5"
                        style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                      >
                        <span>{isAr ? 'دراسة الحالة' : 'Case Study'}</span>
                        <Arrow className="h-3.5 w-3.5" />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-bold transition-colors hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]"
                        style={{ color: 'var(--muted)' }}
                      >
                        <span>{isAr ? 'الموقع المباشر' : 'Live Site'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Multi-Screen Quick-Preview Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[120] grid place-items-center bg-[#090d16]/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={modalProject[locale].title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[92vh] w-full max-w-[920px] gap-4 overflow-y-auto rounded-[26px] border p-6 shadow-2xl"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="mb-1 block text-[11.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    {modalProject[locale].categoryLabel}
                  </span>
                  <h3 className="text-[20px] font-extrabold" style={{ color: 'var(--ink)' }}>
                    {modalProject[locale].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors hover:border-[var(--ink)]"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {modalProject.gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setModalImgIdx(i)}
                    className="cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-colors"
                    style={{
                      backgroundColor: i === modalImgIdx ? 'var(--ink)' : 'var(--surface-subtle)',
                      color: i === modalImgIdx ? 'var(--bg)' : 'var(--muted)',
                      borderColor: i === modalImgIdx ? 'var(--ink)' : 'var(--line-strong)',
                    }}
                  >
                    {isAr ? g.labelAr : g.labelEn}
                  </button>
                ))}
              </div>

              <div
                className="aspect-[16/10] w-full overflow-hidden rounded-2xl border"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-alt)' }}
              >
                <img
                  src={modalProject.gallery[modalImgIdx]?.src ?? modalProject.cover}
                  alt={modalProject[locale].title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { k: isAr ? 'التحدي' : 'CHALLENGE', v: modalProject[locale].challenge },
                  { k: isAr ? 'الهندسة والحل' : 'ARCHITECTURE', v: modalProject[locale].solution },
                  { k: isAr ? 'النتيجة الموثقة' : 'IMPACT', v: modalProject[locale].result },
                ].map((col) => (
                  <div
                    key={col.k}
                    className="rounded-xl border p-3.5"
                    style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--line)' }}
                  >
                    <div className="mb-1 text-[11px] font-bold tracking-wider" style={{ color: 'var(--accent)' }}>
                      {col.k}
                    </div>
                    <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {col.v}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-bold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span>{isAr ? 'الموقع المباشر' : 'Live Website'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={getProjectPath(modalProject, locale)}
                    onClick={() => setModalProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13.5px] font-bold"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--line-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>{isAr ? 'دراسة الحالة الكاملة' : 'Full Case Study'}</span>
                    <Arrow className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {!isArchive && (
                  <button
                    type="button"
                    onClick={() => requestSimilar(modalProject[locale].title)}
                    className="cursor-pointer rounded-full bg-emerald-600 px-4 py-2 text-[13.5px] font-bold text-white transition-colors hover:bg-emerald-700"
                  >
                    {isAr ? 'اطلب مشروعاً مشابهاً' : 'Request Similar Build'}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
