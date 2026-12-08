'use client';

import { Briefcase, Code2, Gauge, Globe2, ShieldCheck } from 'lucide-react';
import { TECH_STACK, type Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

const LIGHTHOUSE = {
  en: [
    { label: 'Performance', score: 99, offset: 2 },
    { label: 'Accessibility', score: 100, offset: 0 },
    { label: 'Best Practices', score: 100, offset: 0 },
    { label: 'SEO', score: 100, offset: 0 },
  ],
  ar: [
    { label: 'الأداء', score: 99, offset: 2 },
    { label: 'الوصول', score: 100, offset: 0 },
    { label: 'الممارسات', score: 100, offset: 0 },
    { label: 'السيو', score: 100, offset: 0 },
  ],
};

export function BentoHighlights({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const rings = LIGHTHOUSE[locale];
  const stackGroups = TECH_STACK[locale];

  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto w-full max-w-[1160px] px-5">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Card 1: Dark Obsidian Verified Engineering Standard (7 cols) */}
          <FadeUp className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#090d16] p-7 text-white shadow-lg lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'radial-gradient(55% 65% at 88% 0%, rgba(37, 99, 235, 0.22), transparent 68%)',
              }}
            />
            <div className="relative z-10">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-blue-400">
                  <Gauge className="h-4 w-4" />
                  <span>{isAr ? 'معيار الأداء الهندسي الموثق' : 'Verified Production Standard'}</span>
                </div>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-0.5 font-mono text-[11.5px] font-bold text-emerald-300">
                  0.9s · 0.00 CLS
                </span>
              </div>

              <h2 className="mb-6 text-[22px] font-extrabold leading-snug text-white sm:text-[26px]">
                {isAr
                  ? 'كود نظيف خالٍ من الحشو يحقق نتائج حقيقية على Google PageSpeed.'
                  : 'Zero-bloat engineering verified live on Google PageSpeed before handover.'}
              </h2>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {rings.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center"
                  >
                    <div className="relative mx-auto mb-2 h-16 w-16">
                      <svg viewBox="0 0 62 62" className="h-16 w-16 -rotate-90">
                        <circle cx="31" cy="31" r="25.5" fill="none" stroke="rgba(52,211,153,0.16)" strokeWidth="4.5" />
                        <circle
                          cx="31"
                          cy="31"
                          r="25.5"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray="160"
                          strokeDashoffset={item.offset}
                        />
                      </svg>
                      <div className="absolute inset-0 grid place-items-center font-mono text-[16px] font-extrabold text-emerald-400">
                        {item.score}
                      </div>
                    </div>
                    <div className="text-[12px] font-semibold text-slate-300">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Card 2: Dual Readiness (Companies + Freelance) (5 cols) */}
          <FadeUp delay={0.07} className="lg:col-span-5">
            <div
              className="flex h-full flex-col justify-between rounded-[26px] border p-7 shadow-sm"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <div>
                <div
                  className="mb-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  <Briefcase className="h-4 w-4" />
                  <span>{isAr ? 'جاهز للشركات والمشاريع' : 'Companies & Freelance'}</span>
                </div>
                <h3 className="mb-3 text-[21px] font-extrabold leading-snug" style={{ color: 'var(--ink)' }}>
                  {isAr
                    ? 'انضباط هندسي يليق بفرق التطوير، ومرونة تنفيذ تخدم العملاء مباشرة.'
                    : 'Engineering discipline built for product teams & direct client ownership.'}
                </h3>
                <p className="mb-5 text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {isAr
                    ? 'سواء كنت مسؤول توظيف تبحث عن مطور ووردبريس وواجهات أمامية يعتمد عليه، أو صاحب علامة تريد متجراً وموقعاً سريعاً — ستحصل على كود منظم وتواصل واضح.'
                    : 'Whether joining an engineering team remotely or leading an end-to-end WooCommerce launch, I deliver clean architecture, reliable timelines, and direct communication.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                <div className="flex items-start gap-2.5">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <div>
                    <div className="text-[13.5px] font-bold" style={{ color: 'var(--ink)' }}>
                      {isAr ? 'ثنائي اللغة' : 'Bilingual RTL'}
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                      {isAr ? 'عربي وإنجليزي بدقة' : 'Native EN & AR'}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--green)' }} />
                  <div>
                    <div className="text-[13.5px] font-bold" style={{ color: 'var(--ink)' }}>
                      {isAr ? 'ضمان تسليم' : 'Verified Handoff'}
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                      {isAr ? 'فيديو + دعم 14 يوماً' : 'Docs + 14-Day Support'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Card 3: Categorized Technical Stack Matrix (Full 12 cols) */}
          <FadeUp delay={0.12} className="lg:col-span-12">
            <div
              className="rounded-[26px] border p-7 shadow-sm"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  <Code2 className="h-4 w-4" />
                  <span>{isAr ? 'المنظومة التقنية والمهارات الهندسية' : 'Technical Stack & Core Engineering'}</span>
                </div>
                <span className="text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
                  {isAr ? 'أدوات إنتاجية فعلية مستخدمة في مشاريع حية' : 'Production-tested across live commercial builds'}
                </span>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {stackGroups.map((col, idx) => (
                  <div
                    key={col.group}
                    className={idx > 0 ? 'border-t pt-5 md:border-s md:border-t-0 md:ps-6 md:pt-0' : ''}
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <h3 className="mb-3 text-[15px] font-extrabold" style={{ color: 'var(--ink)' }}>
                      {col.group}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {col.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border px-2.5 py-1.5 text-[12.5px] font-semibold"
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
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
