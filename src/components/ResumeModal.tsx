'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Printer, X } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SITE, TECH_STACK, type Locale } from '@/data/site';
import { EASE_OUT } from './MotionPrimitives';

export function ResumeModal({
  open,
  onClose,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
}) {
  const isAr = locale === 'ar';
  const [copiedText, setCopiedText] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const copyPlaintextResume = async () => {
    const summary = isAr
      ? [
          'أحمد حمدي — مهندس ووردبريس وواجهات أمامية | القاهرة، مصر (عمل عن بُعد)',
          `البريد: ${SITE.email} | واتساب: ${SITE.phoneDisplay} | GitHub: https://github.com/Ahmedhamdy009`,
          '',
          'المهارات الأساسية:',
          ...TECH_STACK.ar.map((g) => `- ${g.group}: ${g.items.join(', ')}`),
          '',
          'أبرز المشاريع:',
          ...PROJECTS.slice(0, 5).map((p) => `- ${p.ar.shortName}: ${p.ar.outcome} (${p.liveUrl})`),
        ].join('\n')
      : [
          'Ahmed Hamdy — WordPress & Frontend Engineer | Cairo, Egypt (Remote Worldwide)',
          `Email: ${SITE.email} | WhatsApp: ${SITE.phoneDisplay} | GitHub: https://github.com/Ahmedhamdy009`,
          '',
          'Core Competencies:',
          ...TECH_STACK.en.map((g) => `- ${g.group}: ${g.items.join(', ')}`),
          '',
          'Selected Production Builds:',
          ...PROJECTS.slice(0, 5).map((p) => `- ${p.en.shortName}: ${p.en.outcome} (${p.liveUrl})`),
        ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2200);
    } catch {}
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
      setTimeout(() => closeBtnRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
      prevFocusRef.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="print-modal-root fixed inset-0 z-[120] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'السيرة الذاتية — أحمد حمدي' : 'Resume — Ahmed Hamdy'}
        >
          <motion.div
            id="printable-resume"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-2xl border p-7 shadow-2xl sm:p-10"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--line-strong)' }}
          >
            {/* Header */}
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--line)' }}>
              <div>
                <h2 className="font-display text-[28px] font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
                  {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
                </h2>
                <p className="mt-0.5 text-[15px] font-medium" style={{ color: 'var(--muted)' }}>
                  {isAr
                    ? 'مهندس ووردبريس وواجهات أمامية · القاهرة، مصر (عمل عن بُعد عالمياً)'
                    : 'WordPress & Frontend Engineer · Cairo, Egypt (Remote Worldwide)'}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12.5px]" style={{ color: 'var(--muted)' }}>
                  <span dir="ltr">{SITE.email}</span>
                  <span dir="ltr">{SITE.phoneDisplay}</span>
                  <a href="https://github.com/Ahmedhamdy009" target="_blank" rel="noopener noreferrer" className="underline">
                    github.com/Ahmedhamdy009
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ahmed-hamdy-b1620a392"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyPlaintextResume}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-[var(--ink)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  {copiedText ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedText ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ كنص' : 'Copy text'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-opacity hover:opacity-85"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{isAr ? 'حفظ PDF / طباعة' : 'Save PDF / Print'}</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border transition-colors hover:border-[var(--ink)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="mb-7">
              <div className="mb-2 font-mono text-[11.5px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'الملخص المهني' : 'Profile'}
              </div>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                {isAr
                  ? 'مهندس ووردبريس وواجهات أمامية متخصص في بناء مواقع شركات ومنصات عقارية ومتاجر ووكومرس فائقة السرعة (95–99 على Google PageSpeed). أجمع بين React و Next.js و TypeScript وخبرة إنتاجية عميقة في ووردبريس و ACF Pro مع دعم كامل للعربية والإنجليزية.'
                  : 'WordPress & Frontend Engineer specializing in high-speed commercial websites, real estate portals, and conversion-focused WooCommerce stores (95–99 Google PageSpeed). Bridges React, Next.js, and TypeScript frontend craft with clean WordPress, ACF Pro, and bilingual EN/AR RTL engineering.'}
              </p>
            </div>

            {/* Technical Stack */}
            <div className="mb-7">
              <div className="mb-3 font-mono text-[11.5px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'المهارات التقنية' : 'Core Competencies'}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {TECH_STACK[locale].map((g) => (
                  <div key={g.group}>
                    <div className="mb-1 text-[13.5px] font-bold" style={{ color: 'var(--ink)' }}>
                      {g.group}
                    </div>
                    <p className="text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {g.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Production Builds */}
            <div className="mb-7">
              <div className="mb-3 font-mono text-[11.5px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                {isAr ? 'أبرز المشاريع المنفّذة' : 'Selected Production Builds'}
              </div>
              <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
                {PROJECTS.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3" style={{ borderColor: 'var(--line)' }}>
                    <div>
                      <span className="font-semibold text-[14.5px]" style={{ color: 'var(--ink)' }}>
                        {p[locale].shortName}
                      </span>
                      <span className="mx-2 text-[13px]" style={{ color: 'var(--muted)' }}>
                        — {p[locale].outcome}
                      </span>
                    </div>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] hover:underline"
                      style={{ color: 'var(--muted)' }}
                    >
                      <span>{p.year}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages & Availability */}
            <div className="grid gap-4 border-t pt-5 text-[13.5px] sm:grid-cols-2" style={{ borderColor: 'var(--line)' }}>
              <div>
                <span className="font-bold" style={{ color: 'var(--ink)' }}>
                  {isAr ? 'اللغات: ' : 'Languages: '}
                </span>
                <span style={{ color: 'var(--muted)' }}>
                  {isAr ? 'العربية (لغة أم) · الإنجليزية (احترافية)' : 'Arabic (Native) · English (Professional)'}
                </span>
              </div>
              <div>
                <span className="font-bold" style={{ color: 'var(--ink)' }}>
                  {isAr ? 'التوفر: ' : 'Availability: '}
                </span>
                <span style={{ color: 'var(--muted)' }}>
                  {isAr ? 'دوام كامل / عمل عن بُعد / مشاريع مستقلة' : 'Full-Time · Remote · Select Freelance'}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
