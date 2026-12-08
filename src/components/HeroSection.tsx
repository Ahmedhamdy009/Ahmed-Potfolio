'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { SITE, type Locale } from '@/data/site';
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

  return (
    <section className="pb-20 pt-12 md:pb-28 md:pt-16">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {/* Top Quiet Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b pb-5 text-[13px] font-medium md:mb-20"
          style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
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

        {/* Monumental Pure Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT }}
          className="mb-14 max-w-[1040px] md:mb-20"
        >
          <h1
            className={`font-display font-bold ${
              isAr
                ? 'text-[38px] leading-[1.2] sm:text-[54px] lg:text-[68px]'
                : 'text-[42px] leading-[1.03] tracking-[-0.04em] sm:text-[62px] lg:text-[80px]'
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
                WordPress &amp; Frontend Engineer{' '}
                <span style={{ color: 'var(--muted)' }}>crafting fast, clear web products.</span>
              </>
            )}
          </h1>
        </motion.div>

        {/* Bottom Hairline Summary Strip — Zero Boxes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
          className="grid items-end gap-10 border-t pt-8 lg:grid-cols-[1.25fr_0.75fr]"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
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
                  : 'I’m Ahmed Hamdy. I combine React & Next.js frontend craft with deep WordPress & WooCommerce engineering — shipping sub-second sites built for companies and growing brands.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14.5px] font-semibold">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-opacity hover:opacity-85"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <span>{isAr ? 'تواصل معي' : 'Start a conversation'}</span>
                  <Arrow className="h-4 w-4" />
                </Link>

                <Link
                  href="#projects"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  <span>{isAr ? 'استعرض الأعمال' : 'Selected work'}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? (isAr ? 'تم نسخ البريد' : 'Copied email') : isAr ? 'نسخ البريد' : 'Copy email'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3 Quiet Typographic Facts — Zero Boxes */}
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
      </div>
    </section>
  );
}
