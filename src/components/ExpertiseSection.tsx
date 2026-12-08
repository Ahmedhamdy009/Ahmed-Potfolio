'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

const PILLARS = {
  en: [
    {
      num: '01',
      title: 'WordPress Architecture & Portals',
      desc: 'Bespoke company websites, real estate directories, and editorial platforms engineered with clean ACF Pro data models so teams manage content safely without breaking layouts.',
      stack: 'WordPress Core · ACF Pro · Custom Post Types · Elementor Pro · Bilingual EN/AR RTL',
      proofLabel: 'See in production: Aurelia Estates',
      proofHref: '/project/aurelia-estates-luxury-uae-real-estate-curated-residences-portal/',
    },
    {
      num: '02',
      title: 'High-Converting WooCommerce Stores',
      desc: 'Sub-second online storefronts designed for mobile shoppers — pairing instant AJAX side-carts and fast filtering with reliable payment and shipping integrations.',
      stack: 'WooCommerce · AJAX Side-Cart · Express Checkout · Payment Gateways · Order Tracking',
      proofLabel: 'See in production: One-Shop (99/100)',
      proofHref: '/project/one-shop-omnichannel-woocommerce-fashion-tech-fragrance-store/',
    },
    {
      num: '03',
      title: 'Modern Frontend & Core Web Vitals',
      desc: 'Translating Figma systems into responsive React, Next.js, or WordPress interfaces while resolving performance bottlenecks to reach 95–99/100 on Google PageSpeed.',
      stack: 'React · Next.js · TypeScript · Tailwind CSS · Core Web Vitals · Technical SEO & Schema',
      proofLabel: 'Read performance playbook',
      proofHref: '/blog/mastering-core-web-vitals/',
    },
  ],
  ar: [
    {
      num: '01',
      title: 'هندسة مواقع ومنصات ووردبريس',
      desc: 'مواقع شركات ومنصات عقارية وأعمال مبنية بهيكلة ACF Pro منظمة تمنح فريقك تحكماً آمناً وسهلاً في تعديل المحتوى دون التأثير على التصميم أو السرعة.',
      stack: 'WordPress Core · ACF Pro · Custom Post Types · Elementor Pro · ثنائي اللغة EN/AR RTL',
      proofLabel: 'شاهد مثالاً حياً: أوريليا إستيتس',
      proofHref: '/ar/project/aurelia-estates-ar/',
    },
    {
      num: '02',
      title: 'متاجر ووكومرس عالية التحويل',
      desc: 'متاجر إلكترونية سريعة مصممة لمتسوقي الجوال — تجمع بين السلة الجانبية الفورية AJAX والفلترة السريعة مع ربط سلس لبوابات الدفع والشحن.',
      stack: 'WooCommerce · سلة جانبية AJAX · دفع مبسّط · بوابات الدفع والشحن · تتبع الطلبات',
      proofLabel: 'شاهد مثالاً حياً: متجر ون شوب (99/100)',
      proofHref: '/ar/project/one-shop-ar/',
    },
    {
      num: '03',
      title: 'الواجهات الحديثة ومعايير الأداء',
      desc: 'تحويل تصميمات Figma إلى واجهات React و Next.js أو ووردبريس متجاوبة بدقة، ومعالجة مشاكل السرعة للوصول إلى تقييم 95–99 على Google PageSpeed.',
      stack: 'React · Next.js · TypeScript · Tailwind CSS · Core Web Vitals · السيو التقني',
      proofLabel: 'اقرأ دليل تحسين السرعة',
      proofHref: '/ar/blog/mastering-core-web-vitals-ar/',
    },
  ],
} as const;

export function ExpertiseSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const rows = PILLARS[locale];

  return (
    <section id="expertise" className="obsidian-grid relative bg-[#0b0b0d] py-24 text-[#f5f5f3] md:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <FadeUp className="lg:sticky lg:top-28 lg:self-start">
            <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest text-zinc-400">
              {isAr ? '02 / الخبرات الهندسية' : '02 / Expertise'}
            </span>
            <h2 className="font-display mb-5 text-[30px] font-bold leading-[1.12] tracking-tight text-white sm:text-[42px]">
              {isAr
                ? 'دقة هندسية من أول خط تصميم حتى الإطلاق.'
                : 'Engineering precision from Figma to production.'}
            </h2>
            <p className="max-w-[380px] text-[15.5px] leading-relaxed text-zinc-400">
              {isAr
                ? 'أعمل بنفس الانضباط داخل فرق الشركات التقنية أو في قيادة مشاريع العملاء المستقلة — كود نظيف، سرعة حقيقية، وتسليم موثق.'
                : 'Built to work seamlessly inside product engineering teams or lead commercial launches end-to-end — clean code, real speed, zero bloat.'}
            </p>
          </FadeUp>

          <div className="divide-y divide-white/10 border-t border-white/10">
            {rows.map((row, idx) => (
              <FadeUp key={row.num} delay={idx * 0.06} className="py-8 md:py-10">
                <div className="grid gap-3 sm:grid-cols-[48px_1fr]">
                  <span className="font-mono text-[13px] text-zinc-500">{row.num}</span>
                  <div>
                    <h3 className="font-display mb-3 text-[22px] font-bold tracking-tight text-white">
                      {row.title}
                    </h3>
                    <p className="mb-4 max-w-[600px] text-[15px] leading-[1.75] text-zinc-400">
                      {row.desc}
                    </p>
                    <p className="mb-4 font-mono text-[12.5px] leading-relaxed text-zinc-500">
                      {row.stack}
                    </p>
                    <Link
                      href={row.proofHref}
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-zinc-200 transition-colors hover:text-white"
                    >
                      <span>{row.proofLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <FadeUp className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
          {[
            { k: '99/100', v: isAr ? 'أداء Lighthouse موثق' : 'Verified Lighthouse Speed' },
            { k: '0.00', v: isAr ? 'ثبات بصري بدون قفز CLS' : 'Cumulative Layout Shift' },
            { k: '100%', v: isAr ? 'ملكية كاملة وفيديو شرح' : 'Ownership & Video Handover' },
            { k: isAr ? '14 يوماً' : '14 Days', v: isAr ? 'دعم تقني بعد الإطلاق' : 'Post-Launch Support' },
          ].map((stat) => (
            <div key={stat.k}>
              <div className="font-mono text-[24px] font-semibold text-white">{stat.k}</div>
              <div className="mt-1 text-[13px] text-zinc-400">{stat.v}</div>
            </div>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
