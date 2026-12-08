'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { getProjectPath, PROJECTS } from '@/data/projects';
import { SITE, type Locale } from '@/data/site';
import { EASE_OUT } from './MotionPrimitives';

export function HeroSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState('');

  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  const flagship = PROJECTS[0];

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

  const openResume = () => {
    window.dispatchEvent(new CustomEvent('ah:open-resume'));
  };

  return (
    <section className="pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {/* Top Quiet Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b pb-4 text-[13px] font-medium md:mb-16"
          style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span style={{ color: 'var(--ink-2)' }}>
              {isAr
                ? 'متاح للتوظيف عن بُعد ومشاريع مختارة'
                : 'Available for full-time roles & select projects'}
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

        {/* Monumental Editorial Typography with Instrument Serif Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT }}
          className="mb-12 max-w-[1060px] md:mb-16"
        >
          <h1
            className={`font-display font-bold ${
              isAr
                ? 'text-[38px] leading-[1.18] sm:text-[56px] lg:text-[68px]'
                : 'text-[42px] leading-[1.02] tracking-[-0.04em] sm:text-[64px] lg:text-[82px]'
            }`}
            style={{ color: 'var(--ink)' }}
          >
            {isAr ? (
              <>
                مهندس ووردبريس وواجهات أمامية أصمم مواقع ومتاجر{' '}
                <span style={{ color: 'var(--muted)' }}>فائقة السرعة والوضوح.</span>
              </>
            ) : (
              <>
                WordPress &amp; Frontend Engineer crafting{' '}
                <span className="font-editorial-serif font-normal" style={{ color: 'var(--muted)' }}>
                  sub-second
                </span>{' '}
                web products.
              </>
            )}
          </h1>
        </motion.div>

        {/* Hairline Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
          className="mb-14 grid items-end gap-10 border-t pt-7 lg:grid-cols-[1.25fr_0.75fr] md:mb-18"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <img
              src={SITE.portrait}
              alt={isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
              className="h-14 w-14 shrink-0 rounded-full border object-cover"
              style={{ borderColor: 'var(--line-strong)' }}
            />
            <div>
              <p className="mb-5 max-w-[540px] text-[16px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                {isAr
                  ? 'أحمد حمدي — أجمع بين React و Next.js وخبرة ووردبريس وووكومرس لبناء مواقع شركات ومتاجر إلكترونية سريعة ومستقرة للشركات والعملاء.'
                  : 'I’m Ahmed Hamdy. I combine React & Next.js frontend craft with deep WordPress & WooCommerce engineering — shipping sub-second sites for companies and growing brands.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-semibold">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 transition-opacity hover:opacity-85"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <span>{isAr ? 'تواصل معي' : 'Start a conversation'}</span>
                  <Arrow className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isAr ? 'السيرة الذاتية' : 'View Resume'}</span>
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

          <div className="grid grid-cols-3 gap-6 lg:justify-items-end">
            {[
              { n: '99/100', l: isAr ? 'سرعة PageSpeed' : 'PageSpeed' },
              { n: '0.9s', l: isAr ? 'زمن التحميل' : 'Mobile Load' },
              { n: '15+', l: isAr ? 'مشروع منجز' : 'Shipped' },
            ].map((m) => (
              <div key={m.n}>
                <div className="font-mono text-[22px] font-semibold tracking-tight sm:text-[26px]" style={{ color: 'var(--ink)' }}>
                  {m.n}
                </div>
                <div className="text-[12.5px]" style={{ color: 'var(--muted)' }}>
                  {m.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Full-Width Architectural Parallax Flagship Frame */}
        <motion.div
          ref={showcaseRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT }}
          className="group"
        >
          <Link href={getProjectPath(flagship, locale)} className="block">
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <motion.img
                style={{ scale: imgScale }}
                src={flagship.cover}
                alt={flagship[locale].title}
                className="aspect-[16/9] w-full object-cover md:aspect-[21/10]"
              />
            </div>
          </Link>

          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13.5px]"
            style={{ color: 'var(--muted)' }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[12px] uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                {isAr ? 'أبرز عمل مميز' : 'Featured Flagship'}
              </span>
              <span>—</span>
              <span>{flagship[locale].title}</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden font-mono text-[12.5px] sm:inline">99/100 · 0.9s</span>
            </div>

            <div className="flex items-center gap-5 font-semibold">
              <Link
                href={getProjectPath(flagship, locale)}
                className="inline-flex items-center gap-1 transition-opacity hover:opacity-70"
                style={{ color: 'var(--ink)' }}
              >
                <span>{isAr ? 'دراسة الحالة' : 'Case study'}</span>
                <Arrow className="h-3.5 w-3.5" />
              </Link>
              <a
                href={flagship.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
              >
                <span>{isAr ? 'مباشر' : 'Live'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
