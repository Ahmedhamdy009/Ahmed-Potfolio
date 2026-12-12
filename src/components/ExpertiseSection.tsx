'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import type { Locale } from '@/data/site';
import { EASE_OUT, FadeUp } from './MotionPrimitives';

const LENSES = {
  en: [
    {
      id: 'frontend',
      num: '01',
      tab: 'Modern Frontend',
      headline: 'Interface systems engineered for clarity, motion, and maintainability.',
      desc: 'Translating Figma systems into production React, Next.js, and TypeScript applications with disciplined component architecture, fluid responsiveness, and native bilingual RTL/LTR parity.',
      deliverables: [
        'Component systems in React, Next.js & TypeScript',
        'Fluid responsive layouts across desktop, tablet & mobile',
        'Accessible semantic markup & smooth Framer Motion choreography',
        'Performance-first asset pipelines & technical SEO',
      ],
      stack: 'React · Next.js · TypeScript · Tailwind CSS · Framer Motion · Figma to Code',
      sandboxId: 'one-shop',
      caseHref: '/blog/figma-to-pixel-perfect-code/',
      caseLabel: 'Read frontend architecture note',
    },
    {
      id: 'commerce',
      num: '02',
      tab: 'WooCommerce Systems',
      headline: 'High-velocity storefronts built for mobile buyers, not heavy templates.',
      desc: 'Custom WooCommerce engineering that strips away plugin bloat — delivering instant AJAX side-carts, rapid multi-level filtering, payment/shipping integrations, and clean admin control.',
      deliverables: [
        'Instant zero-reload AJAX side-cart & express checkout UX',
        'Structured multi-category product catalogs & live filters',
        'Payment gateways, shipping zones & live order tracking',
        'Zero-bloat asset dequeuing for instant mobile browsing',
      ],
      stack: 'WooCommerce · Custom PHP/JS · AJAX Cart · Payment APIs · Core Web Vitals',
      sandboxId: 'one-shop',
      caseHref: '/project/one-shop-omnichannel-woocommerce-fashion-tech-fragrance-store/',
      caseLabel: 'Inspect One-Shop case study',
    },
    {
      id: 'wordpress',
      num: '03',
      tab: 'WordPress Architecture',
      headline: 'Structured CMS builds teams can edit confidently for years.',
      desc: 'Custom WordPress portals, real estate platforms, and company websites architected with clean ACF Pro data schemas and Custom Post Types — eliminating fragile page-builder spaghetti.',
      deliverables: [
        'Structured ACF Pro fields & Custom Post Type architectures',
        'Interactive tools like multi-currency switchers & ROI calculators',
        'Clean Schema.org JSON-LD & technical search foundations',
        '100% ownership handover with recorded admin documentation',
      ],
      stack: 'WordPress Core · ACF Pro · CPT · Elementor Pro · Multi-Currency · EN/AR RTL',
      sandboxId: 'aurelia-estates',
      caseHref: '/project/aurelia-estates-luxury-uae-real-estate-curated-residences-portal/',
      caseLabel: 'Inspect Aurelia Estates case study',
    },
  ],
  ar: [
    {
      id: 'frontend',
      num: '01',
      tab: 'الواجهات الحديثة',
      headline: 'أنظمة واجهات مصممة للوضوح وسلاسة الحركة وسهولة الصيانة.',
      desc: 'تحويل تصميمات Figma إلى تطبيقات React و Next.js و TypeScript إنتاجية بهندسة مكونات منظمة، تجاوب دقيق، ودعم أصيل للغتين العربية والإنجليزية.',
      deliverables: [
        'هندسة مكونات قابلة للتوسع بـ React و Next.js و TypeScript',
        'تجاوب دقيق على الكمبيوتر والتابلت والجوال دون تكسّر',
        'حركة ناعمة ومدروسة بـ Framer Motion وبنية وصول سليمة',
        'تحسين مسارات الأصول والصور والسيو التقني من السطر الأول',
      ],
      stack: 'React · Next.js · TypeScript · Tailwind CSS · Framer Motion · Figma to Code',
      sandboxId: 'one-shop',
      caseHref: '/ar/blog/figma-to-pixel-perfect-code-ar/',
      caseLabel: 'اقرأ دليل هندسة الواجهات',
    },
    {
      id: 'commerce',
      num: '02',
      tab: 'أنظمة ووكومرس',
      headline: 'متاجر إلكترونية سريعة مبنية لمتسوقي الجوال بدون ثقل القوالب.',
      desc: 'هندسة ووكومرس مخصصة تزيل تضخم الإضافات — سلة جانبية فورية بدون إعادة تحميل، فلاتر سريعة، ربط بوابات الدفع والشحن، وتحكم إداري بسيط.',
      deliverables: [
        'سلة جانبية فورية AJAX وخطوات دفع مبسّطة للجوال',
        'كتالوجات متعددة المستويات وفلاتر بحث فورية',
        'ربط بوابات الدفع ومناطق الشحن وتتبع الطلبات',
        'إزالة السكربتات الزائدة لتحقيق استجابة لحظية',
      ],
      stack: 'WooCommerce · Custom PHP/JS · AJAX Cart · Payment APIs · Core Web Vitals',
      sandboxId: 'one-shop',
      caseHref: '/ar/project/one-shop-ar/',
      caseLabel: 'استعرض دراسة حالة ون شوب',
    },
    {
      id: 'wordpress',
      num: '03',
      tab: 'هندسة ووردبريس',
      headline: 'منصات ومواقع منظمة يديرها فريقك بثقة لسنوات.',
      desc: 'مواقع شركات ومنصات عقارية مبنية بهيكلة ACF Pro وأنواع محتوى مخصصة لتعديل أي محتوى بأمان تام دون التأثير على التصميم أو الأداء.',
      deliverables: [
        'هيكلة حقول ACF Pro وأنواع المحتوى المخصصة CPT',
        'أدوات تفاعلية مثل محول العملات وحاسبات التمويل والعائد',
        'بنية Schema.org نظيفة وأساسيات سيو تقني متينة',
        'تسليم ملكية كاملة مع توثيق وفيديو شرح للوحة التحكم',
      ],
      stack: 'WordPress Core · ACF Pro · CPT · Elementor Pro · محول عملات · EN/AR RTL',
      sandboxId: 'aurelia-estates',
      caseHref: '/ar/project/aurelia-estates-ar/',
      caseLabel: 'استعرض دراسة حالة أوريليا إستيتس',
    },
  ],
} as const;

export function ExpertiseSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const items = LENSES[locale];
  const [activeId, setActiveId] = useState<string>(items[0].id);
  const current = items.find((i) => i.id === activeId) ?? items[0];

  const launchSandbox = (id: string) => {
    window.dispatchEvent(new CustomEvent('ah:open-sandbox', { detail: { id } }));
  };

  const filterWork = (lensId: string) => {
    const key = lensId === 'commerce' ? 'woocommerce' : lensId === 'frontend' ? 'frontend' : 'wordpress';
    window.dispatchEvent(new CustomEvent('ah:filter-work', { detail: { filter: key } }));
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="expertise" className="obsidian-grid relative bg-[#0b0b0d] py-24 text-[#f5f5f3] md:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <FadeUp className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest text-zinc-400">
              {isAr ? '02 / عدسة الهندسة والتخصص' : '02 / Architecture Lens'}
            </span>
            <h2 className="font-display max-w-[680px] text-[30px] font-bold leading-[1.1] tracking-tight text-white sm:text-[44px]">
              {isAr
                ? 'استكشف كيف أبني كل طبقة من المنتج.'
                : 'Inspect how each layer is engineered.'}
            </h2>
          </div>

          <Link
            href={isAr ? '/ar/blog-ar/' : '/blog/'}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-zinc-300 transition-colors hover:text-white"
          >
            <span>{isAr ? 'المقالات التقنية' : 'Technical writing'}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </FadeUp>

        {/* Interactive Discipline Selector Tabs */}
        <div className="mb-12 flex flex-wrap gap-8 border-b border-white/12" role="tablist">
          {items.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className="relative flex cursor-pointer items-baseline gap-2.5 pb-4 text-start transition-colors"
                style={{ color: active ? '#ffffff' : '#71717a' }}
              >
                <span className="font-mono text-[12px] opacity-70">{item.num}</span>
                <span className="font-display text-[17px] font-bold sm:text-[19px]">{item.tab}</span>
                {active && (
                  <motion.span
                    layoutId="expertiseActiveLine"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-white"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Smooth Animated Discipline Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
          >
            <div>
              <h3 className="font-display mb-4 text-[24px] font-bold leading-snug tracking-tight text-white sm:text-[30px]">
                {current.headline}
              </h3>
              <p className="mb-7 max-w-[580px] text-[15.5px] leading-[1.8] text-zinc-400">
                {current.desc}
              </p>
              <p className="mb-8 font-mono text-[12.5px] leading-relaxed text-zinc-500">
                {current.stack}
              </p>
              <div className="flex flex-wrap items-center gap-6 text-[14px] font-semibold">
                <button
                  type="button"
                  onClick={() => launchSandbox(current.sandboxId)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-black transition-opacity hover:opacity-85"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isAr ? 'جرّب مثالاً حياً' : 'Launch live example'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => filterWork(current.id)}
                  className="inline-flex cursor-pointer items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                >
                  <span>{isAr ? 'تصفية المشاريع المطابقة ↑' : 'Filter matching builds ↑'}</span>
                </button>
                <Link
                  href={current.caseHref}
                  className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>{current.caseLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
              <div className="mb-4 font-mono text-[11.5px] uppercase tracking-widest text-zinc-500">
                {isAr ? 'معايير التسليم الفعلية' : 'Production Deliverables'}
              </div>
              <ul className="divide-y divide-white/10">
                {current.deliverables.map((d, idx) => (
                  <li key={d} className="flex items-start gap-3 py-4 text-[15px] text-zinc-200">
                    <span className="font-mono text-[12px] text-zinc-500 pt-0.5">0{idx + 1}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quiet 4-Step Delivery Workflow */}
        <FadeUp delay={0.08} className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-6 font-mono text-[11.5px] uppercase tracking-widest text-zinc-500">
            {isAr ? 'منهجية التنفيذ والتسليم' : 'Delivery Workflow'}
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {(isAr
              ? [
                  { n: '01', t: 'النطاق والهندسة', d: 'تحديد الأهداف، هيكل البيانات، ومسار التحويل قبل البرمجة.' },
                  { n: '02', t: 'الواجهة والنظام', d: 'تصميم نظيف متجاوب أو تحويل ملف Figma بدقة كاملة.' },
                  { n: '03', t: 'كود سريع خالٍ من الحشو', d: 'تطوير React/Next.js أو ووردبريس/ووكومرس بأعلى أداء.' },
                  { n: '04', t: 'إطلاق موثق ودعم', d: 'فحص سرعة وأمان، فيديو شرح للإدارة، ودعم ما بعد الإطلاق.' },
                ]
              : [
                  { n: '01', t: 'Scope & Architecture', d: 'Align on goals, data schemas, and milestones before writing code.' },
                  { n: '02', t: 'Interface & System', d: 'Responsive layout craft or pixel-accurate Figma translation.' },
                  { n: '03', t: 'Lean Engineering', d: 'Zero-bloat React, Next.js, WordPress & WooCommerce implementation.' },
                  { n: '04', t: 'Verified Launch', d: 'Live PageSpeed audit, admin walkthrough video & post-launch support.' },
                ]
            ).map((step) => (
              <div key={step.n}>
                <span className="mb-2 block font-mono text-[12px] text-zinc-500">{step.n}</span>
                <h4 className="font-display mb-1.5 text-[16px] font-bold text-white">{step.t}</h4>
                <p className="text-[13.8px] leading-relaxed text-zinc-400">{step.d}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
