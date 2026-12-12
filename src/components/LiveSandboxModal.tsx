'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
import type { Locale } from '@/data/site';
import { EASE_OUT } from './MotionPrimitives';

type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export function LiveSandboxModal({
  project,
  onClose,
  onSelectProject,
  locale,
}: {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  locale: Locale;
}) {
  const isAr = locale === 'ar';
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [viewMode, setViewMode] = useState<'live' | 'screens'>('live');
  const [screenIdx, setScreenIdx] = useState(0);
  const [iframeReady, setIframeReady] = useState(false);
  const [iframeSlow, setIframeSlow] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    setScreenIdx(0);
    setIframeReady(false);
    setIframeSlow(false);
    setViewMode(project.embeddable ? 'live' : 'screens');
  }, [project]);

  useEffect(() => {
    if (!project || viewMode !== 'live' || iframeReady) return;
    const t = setTimeout(() => setIframeSlow(true), 5500);
    return () => clearTimeout(t);
  }, [project, viewMode, iframeReady]);

  const totalScreens = project?.gallery.length ?? 0;
  const projectIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const stepProject = (delta: number) => {
    if (projectIdx === -1) return;
    const nextIdx = (projectIdx + delta + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  useEffect(() => {
    if (!project) {
      prevFocusRef.current?.focus?.();
      return;
    }
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setTimeout(() => closeBtnRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'screens' && totalScreens > 1) {
        if (e.key === 'ArrowRight') {
          setScreenIdx((i) => (isAr ? (i - 1 + totalScreens) % totalScreens : (i + 1) % totalScreens));
        } else if (e.key === 'ArrowLeft') {
          setScreenIdx((i) => (isAr ? (i + 1) % totalScreens : (i - 1 + totalScreens) % totalScreens));
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, viewMode, totalScreens, isAr, onClose]);

  const targetWidth =
    device === 'desktop' ? '100%' : device === 'tablet' ? '768px' : '390px';

  const requestSimilar = () => {
    if (!project) return;
    const note = isAr
      ? `أرغب في بناء مشروع بمستوى: ${project[locale].shortName}`
      : `Interested in a build similar to: ${project[locale].shortName}`;
    onClose();
    window.dispatchEvent(new CustomEvent('ah:pick-intent', { detail: { mode: 'project', note } }));
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[125] flex flex-col bg-[#08080a]/92 p-3 backdrop-blur-md sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={project[locale].title}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex h-full w-full max-w-[1320px] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0e0e11] text-white shadow-2xl"
          >
            {/* Studio Top Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1 rounded-full border border-white/12 bg-white/5 p-0.5">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label={isAr ? 'المشروع السابق' : 'Previous project'}
                    className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    {isAr ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
                  </button>
                  <span className="px-1.5 font-mono text-[11px] text-zinc-400">
                    0{projectIdx + 1}/0{PROJECTS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label={isAr ? 'المشروع التالي' : 'Next project'}
                    className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    {isAr ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <select
                  value={project.id}
                  onChange={(e) => {
                    const found = PROJECTS.find((p) => p.id === e.target.value);
                    if (found) onSelectProject(found);
                  }}
                  aria-label={isAr ? 'اختر المشروع' : 'Switch project'}
                  className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[13.5px] font-semibold text-white outline-none focus:border-white/40"
                >
                  {PROJECTS.map((p) => (
                    <option key={p.id} value={p.id} className="bg-[#121216] text-white">
                      {p[locale].shortName} — {p[locale].categoryLabel}
                    </option>
                  ))}
                </select>

                <span dir="ltr" className="hidden font-mono text-[12px] text-zinc-400 lg:inline">
                  {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center rounded-full border border-white/12 bg-white/5 p-0.5 text-[12px] font-semibold">
                  {project.embeddable && (
                    <button
                      type="button"
                      onClick={() => setViewMode('live')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                        viewMode === 'live' ? 'bg-white text-black' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>{isAr ? 'تفاعل حي' : 'Live Site'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setViewMode('screens')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                      viewMode === 'screens' ? 'bg-white text-black' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>{isAr ? 'الشاشات' : 'Screens'}</span>
                  </button>
                </div>

                {viewMode === 'live' && (
                  <div className="hidden items-center rounded-full border border-white/12 bg-white/5 p-0.5 sm:flex">
                    {(
                      [
                        { k: 'desktop' as const, Icon: Monitor, label: isAr ? 'سطح المكتب 1440px' : 'Desktop 1440px' },
                        { k: 'tablet' as const, Icon: Tablet, label: isAr ? 'تابلت 768px' : 'Tablet 768px' },
                        { k: 'mobile' as const, Icon: Smartphone, label: isAr ? 'جوال 390px' : 'Mobile 390px' },
                      ] as const
                    ).map(({ k, Icon, label }) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setDevice(k)}
                        title={label}
                        aria-label={label}
                        className={`inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                          device === k ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                )}

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[12px] font-semibold text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                >
                  <span>{isAr ? 'فتح بنافذة' : 'Open Tab'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Stage */}
            <div className="relative flex flex-1 flex-col items-center justify-center overflow-auto bg-[#070709] p-3 sm:p-5">
              {viewMode === 'live' && project.embeddable ? (
                <motion.div
                  animate={{ width: targetWidth }}
                  transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                  className="relative h-full min-h-[520px] max-w-full overflow-hidden rounded-xl border border-white/12 bg-white shadow-2xl"
                >
                  {!iframeReady && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0e0e11] px-6 text-center text-zinc-400">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-600 border-t-white" />
                      <span className="font-mono text-[12px]">
                        {isAr ? 'جارٍ تحميل الموقع الحي...' : 'Loading live interactive build...'}
                      </span>
                      {iframeSlow && (
                        <div className="mt-2 flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setViewMode('screens')}
                            className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-black"
                          >
                            {isAr ? 'عرض الشاشات بدلاً من ذلك' : 'Switch to Crisp Screens'}
                          </button>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-white/20 px-4 py-1.5 text-[12px] font-semibold text-white"
                          >
                            {isAr ? 'فتح في نافذة جديدة ↗' : 'Open External Tab ↗'}
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                  <iframe
                    key={project.liveUrl}
                    src={project.liveUrl}
                    title={project[locale].title}
                    onLoad={() => setIframeReady(true)}
                    className="h-full w-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </motion.div>
              ) : (
                <div className="flex h-full w-full max-w-[980px] flex-col items-center justify-center gap-4">
                  <div className="relative w-full overflow-hidden rounded-xl border border-white/12 bg-black">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={project.gallery[screenIdx]?.src ?? project.cover}
                        src={project.gallery[screenIdx]?.src ?? project.cover}
                        alt={project[locale].title}
                        initial={{ opacity: 0.25 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.22 }}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </AnimatePresence>

                    {totalScreens > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setScreenIdx((i) => (i - 1 + totalScreens) % totalScreens)}
                          aria-label={isAr ? 'الشاشة السابقة' : 'Previous screen'}
                          className="absolute start-3 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
                        >
                          {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => setScreenIdx((i) => (i + 1) % totalScreens)}
                          aria-label={isAr ? 'الشاشة التالية' : 'Next screen'}
                          className="absolute end-3 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
                        >
                          {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                      </>
                    )}

                    <span className="absolute bottom-3 end-3 rounded-full bg-black/75 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                      0{screenIdx + 1} / 0{totalScreens}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {project.gallery.map((g, i) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => setScreenIdx(i)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                          i === screenIdx
                            ? 'border-white bg-white text-black'
                            : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
                        }`}
                      >
                        {isAr ? g.labelAr : g.labelEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quiet Bottom Engineering Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-[12.5px] text-zinc-400">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-white">{project[locale].shortName}</span>
                <span>·</span>
                <span className="font-mono text-[12px]">{project.stack.join(' · ')}</span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={requestSimilar}
                  className="cursor-pointer font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  {isAr ? 'اطلب مشروعاً مشابهاً' : 'Request similar build'}
                </button>
                <Link
                  href={getProjectPath(project, locale)}
                  onClick={onClose}
                  className="font-semibold text-white hover:underline"
                >
                  {isAr ? 'دراسة الحالة الكاملة' : 'Full case study'}
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
