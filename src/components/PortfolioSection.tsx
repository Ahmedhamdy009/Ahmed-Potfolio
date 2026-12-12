'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
import type { Locale } from '@/data/site';
import { LiveSandboxModal } from './LiveSandboxModal';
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

function GalleryCard({
  project,
  locale,
  onOpenSandbox,
  delay = 0,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  onOpenSandbox: (p: Project) => void;
  delay?: number;
  priority?: boolean;
}) {
  const isAr = locale === 'ar';
  const copy = project[locale];
  const hoverScreen = project.gallery[1]?.src ?? project.cover;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      className="group"
    >
      <Link
        href={getProjectPath(project, locale)}
        className="block"
        data-cursor-label={isAr ? 'استعراض ↗' : 'Explore ↗'}
      >
        <div
          className="relative mb-5 overflow-hidden rounded-2xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          <img
            src={project.cover}
            alt={copy.title}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="aspect-[16/10] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
          />
          <img
            src={hoverScreen}
            alt={`${copy.shortName} preview`}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
          />
        </div>
      </Link>

      <div className="flex items-baseline justify-between gap-4">
        <Link href={getProjectPath(project, locale)}>
          <h3
            className="font-display text-[22px] font-bold tracking-tight transition-opacity group-hover:opacity-70"
            style={{ color: 'var(--ink)' }}
          >
            {copy.shortName}
          </h3>
        </Link>
        <div className="flex items-center gap-3 text-[13px]" style={{ color: 'var(--muted)' }}>
          <span>{copy.categoryLabel}</span>
          <span className="font-mono opacity-60">{project.year}</span>
        </div>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px]" style={{ color: 'var(--muted)' }}>
          {copy.outcome}
        </p>
        <div className="flex items-center gap-4 text-[13px] font-semibold">
          <button
            type="button"
            onClick={() => onOpenSandbox(project)}
            className="inline-flex cursor-pointer items-center gap-1 transition-opacity hover:opacity-70"
            style={{ color: 'var(--ink)' }}
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{isAr ? 'تجربة حية' : 'Sandbox'}</span>
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
            style={{ color: 'var(--muted)' }}
          >
            <span>{isAr ? 'مباشر' : 'Live'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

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
  const [hoveredRow, setHoveredRow] = useState<Project | null>(null);
  const [sandboxProject, setSandboxProject] = useState<Project | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      const found = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];
      setSandboxProject(found);
    };
    const filterHandler = (e: Event) => {
      const key = (e as CustomEvent<{ filter?: FilterKey }>).detail?.filter;
      if (key) setFilter(key);
    };
    window.addEventListener('ah:open-sandbox', handler);
    window.addEventListener('ah:filter-work', filterHandler);
    return () => {
      window.removeEventListener('ah:open-sandbox', handler);
      window.removeEventListener('ah:filter-work', filterHandler);
    };
  }, []);

  const featuredFour = PROJECTS.slice(0, 4);
  const indexThree = PROJECTS.slice(4);
  const filteredList =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  const underlineId = isArchive ? 'archiveTabUnderline' : 'homeTabUnderline';

  const filterBar = (
    <div className="mb-10 flex flex-wrap gap-6 border-b" style={{ borderColor: 'var(--line)' }} role="tablist">
      {FILTERS[locale].map((tab) => {
        const active = filter === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setFilter(tab.key)}
            className="relative cursor-pointer pb-3 text-[14px] font-medium transition-colors"
            style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
          >
            {tab.label}
            {active && (
              <motion.span
                layoutId={underlineId}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-x-0 bottom-[-1px] h-[2px]"
                style={{ backgroundColor: 'var(--ink)' }}
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {isArchive ? (
        <section className="pb-28 pt-4">
          <div className="mx-auto w-full max-w-[1200px] px-6">
            {filterBar}
            <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
              {filteredList.map((project, idx) => (
                <GalleryCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  onOpenSandbox={setSandboxProject}
                  delay={(idx % 2) * 0.06}
                  priority={idx < 2}
                />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section id="projects" className="pb-24 pt-2 md:pb-32">
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <FadeUp className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-2 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                  {isAr ? '01 / الأعمال المختارة' : '01 / Selected Work'}
                </span>
                <h2
                  className="font-display text-[30px] font-bold tracking-tight sm:text-[42px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {isAr ? 'مشاريع حية يمكنك تجربتها الآن.' : 'Live builds you can inspect & test.'}
                </h2>
              </div>

              <Link
                href={isAr ? '/ar/projects-ar/' : '/project/'}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold transition-opacity hover:opacity-70"
                style={{ color: 'var(--ink)' }}
              >
                <span>{isAr ? 'الأرشيف الكامل' : 'All projects'}</span>
                <Arrow className="h-4 w-4" />
              </Link>
            </FadeUp>

            {filterBar}

            {filter === 'all' ? (
              <>
                <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
                  {featuredFour.map((project, idx) => (
                    <GalleryCard
                      key={project.id}
                      project={project}
                      locale={locale}
                      onOpenSandbox={setSandboxProject}
                      delay={(idx % 2) * 0.08}
                      priority={idx < 2}
                    />
                  ))}
                </div>

                {/* Sleek Editorial Index + Desktop Live Preview */}
                <FadeUp className="relative mt-20 border-t pt-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                      {isAr ? 'مشاريع إضافية' : 'More Selected Builds'}
                    </span>
                    <span className="hidden text-[12.5px] lg:inline" style={{ color: 'var(--muted-2)' }}>
                      {isAr ? 'مرّر المؤشر للمعاينة أو اضغط تجربة حية' : 'Hover to preview · Click Sandbox to inspect'}
                    </span>
                  </div>

                  <div className="grid items-center gap-8 lg:grid-cols-[1fr_290px]">
                    <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
                      {indexThree.map((project, i) => {
                        const copy = project[locale];
                        const isActive = hoveredRow?.id === project.id;
                        return (
                          <div
                            key={project.id}
                            onMouseEnter={() => setHoveredRow(project)}
                            onMouseLeave={() => setHoveredRow(null)}
                            className="group grid items-center gap-3 py-5 transition-colors sm:grid-cols-[44px_1.1fr_1fr_auto]"
                            style={{ borderColor: 'var(--line)' }}
                          >
                            <span className="font-mono text-[13px]" style={{ color: 'var(--muted-2)' }}>
                              0{i + 5}
                            </span>
                            <Link
                              href={getProjectPath(project, locale)}
                              className={`font-display text-[19px] font-bold tracking-tight transition-transform duration-300 ${
                                isActive ? (isAr ? '-translate-x-1.5' : 'translate-x-1.5') : ''
                              }`}
                              style={{ color: 'var(--ink)' }}
                            >
                              {copy.shortName}
                            </Link>
                            <span className="text-[14px]" style={{ color: 'var(--muted)' }}>
                              {copy.categoryLabel}
                            </span>
                            <div className="flex items-center gap-4 text-[13px] font-semibold">
                              <button
                                type="button"
                                onClick={() => setSandboxProject(project)}
                                className="inline-flex cursor-pointer items-center gap-1 transition-opacity hover:opacity-70"
                                style={{ color: 'var(--ink)' }}
                              >
                                <Play className="h-3 w-3 fill-current" />
                                <span>{isAr ? 'تجربة' : 'Sandbox'}</span>
                              </button>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                                style={{ color: 'var(--muted)' }}
                              >
                                <span>{isAr ? 'مباشر' : 'Live'}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                              <Link
                                href={getProjectPath(project, locale)}
                                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                                style={{ color: 'var(--muted)' }}
                              >
                                <span>{isAr ? 'التفاصيل' : 'Case'}</span>
                                <Arrow className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSandboxProject(hoveredRow ?? indexThree[0])}
                      data-cursor-label={isAr ? 'تجربة حية ↗' : 'Launch Sandbox'}
                      aria-label={
                        isAr
                          ? `معاينة ${(hoveredRow ?? indexThree[0])[locale].shortName}`
                          : `Inspect ${(hoveredRow ?? indexThree[0])[locale].shortName}`
                      }
                      className="hidden aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border-0 p-0 text-start lg:block"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={(hoveredRow ?? indexThree[0]).id}
                          src={(hoveredRow ?? indexThree[0]).cover}
                          alt={(hoveredRow ?? indexThree[0])[locale].title}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="h-full w-full object-cover"
                        />
                      </AnimatePresence>
                    </button>
                  </div>
                </FadeUp>
              </>
            ) : (
              <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
                {filteredList.map((project, idx) => (
                  <GalleryCard
                    key={project.id}
                    project={project}
                    locale={locale}
                    onOpenSandbox={setSandboxProject}
                    delay={(idx % 2) * 0.06}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <LiveSandboxModal
        project={sandboxProject}
        onClose={() => setSandboxProject(null)}
        onSelectProject={setSandboxProject}
        locale={locale}
      />
    </>
  );
}
