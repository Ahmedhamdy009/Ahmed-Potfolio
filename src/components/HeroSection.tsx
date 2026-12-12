'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, Copy, FileText, Play } from 'lucide-react';
import { SITE, type Locale } from '@/data/site';
import { Magnetic } from './DesignCraftLayer';
import { EASE_OUT } from './MotionPrimitives';

export function HeroSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setCairoTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Africa/Cairo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setCairoTime('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const openResume = () => window.dispatchEvent(new CustomEvent('ah:open-resume'));
  const openSandbox = () => window.dispatchEvent(new CustomEvent('ah:open-sandbox', { detail: { id: 'one-shop' } }));

  const pillars = isAr
    ? [
        { k: 'الواجهات الحديثة', v: 'React · Next.js · TypeScript · Tailwind' },
        { k: 'التجارة الإلكترونية', v: 'متاجر ووكومرس مخصصة وتجربة شراء فورية' },
        { k: 'الأنظمة واللغات', v: 'ووردبريس مخصص · ACF Pro · عربي وإنجليزي RTL' },
      ]
    : [
        { k: 'Frontend', v: 'React · Next.js · TypeScript · Tailwind CSS' },
        { k: 'Commerce', v: 'Custom WooCommerce & Sub-Second Checkouts' },
        { k: 'Architecture', v: 'WordPress Core · ACF Pro · Bilingual EN/AR RTL' },
      ];

  return (
    <section className="pb-14 pt-8 md:pb-20 md:pt-12">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {/* Top Quiet Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-4 text-[13px] font-medium md:mb-14"
          style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span style={{ color: 'var(--ink-2)' }}>
              {isAr
                ? 'متاح لفرص التوظيف عن بُعد ومشاريع مختارة'
                : 'Open to full-time engineering roles & select projects'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>{isAr ? 'القاهرة · عمل عن بُعد عالمياً' : 'Cairo · Remote Worldwide'}</span>
            {cairoTime && (
              <span dir="ltr" className="font-mono text-[12px] opacity-75">
                {cairoTime}
              </span>
            )}
          </div>
        </motion.div>

        {/* Monumental Editorial Display Statement */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT }}
          className="mb-11 max-w-[1080px] md:mb-14"
        >
          <h1
            className={`font-display font-bold ${
              isAr
                ? 'text-[38px] leading-[1.18] sm:text-[56px] lg:text-[68px]'
                : 'text-[44px] leading-[1.01] tracking-[-0.042em] sm:text-[66px] lg:text-[84px]'
            }`}
            style={{ color: 'var(--ink)' }}
          >
            {isAr ? (
              <>
                أصمّم وأبني منتجات ويب{' '}
                <span className="font-normal underline decoration-[var(--line-strong)] decoration-2 underline-offset-[10px]" style={{ color: 'var(--muted)' }}>
                  دقيقة الهندسة وسريعة الاستجابة.
                </span>
              </>
            ) : (
              <>
                Designing &amp; engineering{' '}
                <span className="font-editorial-serif font-normal" style={{ color: 'var(--muted)' }}>
                  high-craft
                </span>{' '}
                web products.
              </>
            )}
          </h1>
        </motion.div>

        {/* Swiss Architectural Draft Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
          style={{
            backgroundColor: 'var(--line)',
            transformOrigin: isAr ? '100% 50%' : '0% 50%',
          }}
          className="h-[1px] w-full"
        />

        {/* Bottom Hairline Split — Zero Cards, Zero Repetitive Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
          className="grid items-start gap-12 pt-8 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <img
              src={SITE.portrait}
              alt={isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
              decoding="async"
              fetchPriority="high"
              className="h-14 w-14 shrink-0 rounded-full border object-cover"
              style={{ borderColor: 'var(--line-strong)' }}
            />
            <div>
              <p className="mb-5 max-w-[520px] text-[15.8px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                {isAr
                  ? 'أحمد حمدي — مطور ووردبريس وواجهات أمامية. أبني مواقع شركات، منصات عقارية، ومتاجر إلكترونية بمعايير فرق الهندسة وبساطة إدارة يومية.'
                  : 'Ahmed Hamdy — WordPress & Frontend Engineer. I partner with engineering teams and ambitious brands to ship clean, fast commercial websites and WooCommerce flagships.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-semibold">
                <Magnetic>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 transition-opacity hover:opacity-85"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    <span>{isAr ? 'ابدأ محادثة' : 'Start a conversation'}</span>
                    <Arrow className="h-4 w-4" />
                  </Link>
                </Magnetic>

                <button
                  type="button"
                  onClick={openSandbox}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-opacity hover:opacity-70"
                  style={{ color: 'var(--ink)' }}
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isAr ? 'جرّب المشاريع حياً' : 'Interactive sandbox'}</span>
                </button>

                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isAr ? 'السيرة الذاتية' : 'Resume'}</span>
                </button>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ البريد' : 'Copy email'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Quiet Typographic Discipline Breakdown */}
          <dl className="divide-y" style={{ borderColor: 'var(--line)' }}>
            {pillars.map((item) => (
              <div
                key={item.k}
                className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[120px_1fr]"
                style={{ borderColor: 'var(--line)' }}
              >
                <dt className="font-mono text-[12px] uppercase tracking-wider" style={{ color: 'var(--muted-2)' }}>
                  {item.k}
                </dt>
                <dd className="text-[14px] font-medium" style={{ color: 'var(--ink-2)' }}>
                  {item.v}
                </dd>
              </div>
            ))}
            <div className="pt-3.5">
              <Link
                href="#projects"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-opacity hover:opacity-70"
                style={{ color: 'var(--ink)' }}
              >
                <span>{isAr ? 'انتقل إلى الأعمال المختارة' : 'Scroll to selected work'}</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
