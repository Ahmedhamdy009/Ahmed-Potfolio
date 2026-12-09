'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Globe, Image as ImageIcon, Monitor, Smartphone, Tablet, X } from 'lucide-react';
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

  useEffect(() => {
    setScreenIdx(0);
    setIframeReady(false);
  }, [project?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const targetWidth =
    device === 'desktop' ? '100%' : device === 'tablet' ? '768px' : '390px';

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
              {/* Project Switcher */}
              <div className="flex items-center gap-3">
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

              {/* Mode + Responsive Device Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center rounded-full border border-white/12 bg-white/5 p-0.5 text-[12px] font-semibold">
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
                        { k: 'desktop' as const, Icon: Monitor, label: 'Desktop 1440px' },
                        { k: 'tablet' as const, Icon: Tablet, label: 'Tablet 768px' },
                        { k: 'mobile' as const, Icon: Smartphone, label: 'Mobile 390px' },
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
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Morphing Interactive Stage */}
            <div className="relative flex flex-1 flex-col items-center justify-center overflow-auto bg-[#070709] p-3 sm:p-5">
              {viewMode === 'live' ? (
                <motion.div
                  animate={{ width: targetWidth }}
                  transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                  className="relative h-full min-h-[520px] max-w-full overflow-hidden rounded-xl border border-white/12 bg-white shadow-2xl"
                >
                  {!iframeReady && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0e0e11] text-zinc-400">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-600 border-t-white" />
                      <span className="font-mono text-[12px]">
                        {isAr ? 'جارٍ تحميل الموقع الحي...' : 'Loading live interactive build...'}
                      </span>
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
                <div className="flex h-full w-full max-w-[1000px] flex-col items-center justify-center gap-4">
                  <div className="w-full overflow-hidden rounded-xl border border-white/12 bg-black">
                    <img
                      src={project.gallery[screenIdx]?.src ?? project.cover}
                      alt={project[locale].title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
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
              <Link
                href={getProjectPath(project, locale)}
                onClick={onClose}
                className="font-semibold text-white hover:underline"
              >
                {isAr ? 'قراءة دراسة الحالة الكاملة ←' : 'Read full case study →'}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
