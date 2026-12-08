'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock, ShieldCheck, Zap } from 'lucide-react';
import { FAQS, PROCESS, SERVICES, SITE, type Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

export function CapabilitiesAndAbout({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const services = SERVICES[locale];
  const steps = PROCESS[locale];
  const faqs = FAQS[locale];
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pickTrack = (key: string, title: string) => {
    const note = isAr ? `أرغب في مناقشة: ${title}` : `Interested in discussing: ${title}`;
    window.dispatchEvent(new CustomEvent('ah:pick-intent', { detail: { track: key, note } }));
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Capabilities + 4-Step Workflow */}
      <section id="capabilities" className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <FadeUp className="mb-12 max-w-[650px]">
            <span className="mb-2.5 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {isAr ? 'الخبرات والخدمات' : 'Capabilities & Services'}
            </span>
            <h2 className="mb-3 text-[28px] font-extrabold tracking-tight sm:text-[40px]" style={{ color: 'var(--ink)' }}>
              {isAr ? 'ثلاثة مسارات هندسية واضحة لتنفيذ أو تطوير موقعك.' : 'Three focused ways I engineer or upgrade web products.'}
            </h2>
            <p className="text-[16px]" style={{ color: 'var(--muted)' }}>
              {isAr
                ? 'تنفيذ بنطاق واضح وجودة هندسية عالية — سواء كعضو ضمن فريق شركة أو في مشاريع مستقلة.'
                : 'Clear scope, clean code, and measurable speed — delivered independently or integrated with your product team.'}
            </p>
          </FadeUp>

          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((srv, idx) => (
              <FadeUp key={srv.key} delay={idx * 0.06}>
                <article
                  className={`flex h-full flex-col rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    srv.featured ? 'bg-[#090d16] text-white shadow-md' : ''
                  }`}
                  style={
                    srv.featured
                      ? { borderColor: 'rgba(59, 130, 246, 0.35)' }
                      : { backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }
                  }
                >
                  <span
                    className="mb-3 block text-[11.5px] font-bold uppercase tracking-wider"
                    style={{ color: srv.featured ? '#60a5fa' : 'var(--accent)' }}
                  >
                    {srv.tag}
                  </span>
                  <h3 className="mb-2.5 text-[21px] font-extrabold" style={{ color: srv.featured ? '#ffffff' : 'var(--ink)' }}>
                    {srv.title}
                  </h3>
                  <p className="mb-6 text-[14.5px] leading-relaxed" style={{ color: srv.featured ? '#94a3b8' : 'var(--muted)' }}>
                    {srv.summary}
                  </p>
                  <ul
                    className="mb-7 grid gap-2.5 border-t pt-5 text-[14px]"
                    style={{ borderColor: srv.featured ? 'rgba(255,255,255,0.1)' : 'var(--line)' }}
                  >
                    {srv.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5"
                        style={{ color: srv.featured ? '#e2e8f0' : 'var(--ink-2)' }}
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: srv.featured ? '#60a5fa' : 'var(--accent)' }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <button
                      type="button"
                      onClick={() => pickTrack(srv.key, srv.title)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-3 text-[14px] font-bold transition-all hover:-translate-y-0.5"
                      style={
                        srv.featured
                          ? { backgroundColor: '#2563eb', borderColor: '#2563eb', color: '#ffffff' }
                          : {
                              backgroundColor: 'var(--surface-subtle)',
                              borderColor: 'var(--line-strong)',
                              color: 'var(--ink)',
                            }
                      }
                    >
                      <span>{srv.cta}</span>
                      <Arrow className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* 4-Step Engineering Workflow */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="grid gap-6 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: 'var(--line)' }}>
              {steps.map((s) => (
                <div key={s.num}>
                  <span className="mb-2 block font-mono text-[12.5px] font-bold" style={{ color: 'var(--accent)' }}>
                    {s.num}
                  </span>
                  <h4 className="mb-1.5 text-[16px] font-extrabold" style={{ color: 'var(--ink)' }}>
                    {s.title}
                  </h4>
                  <p className="text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* About, Guarantees & Essential FAQ */}
      <section
        id="about"
        className="border-y py-20 md:py-28"
        style={{ backgroundColor: 'var(--bg-alt)', borderColor: 'var(--line)' }}
      >
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <FadeUp>
              <div
                className="rounded-[24px] border p-7 shadow-sm"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
              >
                <div className="mb-5 flex items-center gap-4">
                  <img
                    src={SITE.portrait}
                    alt={isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
                    className="h-16 w-16 rounded-2xl border object-cover"
                    style={{ borderColor: 'var(--line-strong)' }}
                  />
                  <div>
                    <h3 className="text-[20px] font-extrabold" style={{ color: 'var(--ink)' }}>
                      {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
                    </h3>
                    <span className="text-[13.5px] font-bold" style={{ color: 'var(--accent)' }}>
                      {isAr ? 'مهندس ووردبريس وواجهات أمامية' : 'WordPress & Frontend Engineer'}
                    </span>
                  </div>
                </div>

                <p className="mb-3.5 text-[16.5px] font-bold leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {isAr
                    ? '«الجودة الحقيقية في الويب ليست شكلاً جميلاً فقط؛ بل كود نظيف، سرعة تحميل تحت ثانية، وتحكم إداري مستقر لسنوات.»'
                    : '“Great web engineering isn’t just visual polish — it’s clean maintainable code, sub-second speed, and effortless daily control.”'}
                </p>

                <p className="mb-6 text-[14.8px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {isAr
                    ? 'أعمل على تقاطع هندسة الواجهات الأمامية الحديثة ونظام ووردبريس وووكومرس — مما يمكّنني من الاندماج بسلاسة في فرق الشركات التقنية أو قيادة مشاريع تجارية متكاملة من التخطيط حتى الإطلاق.'
                    : 'I work at the intersection of modern React/Next.js frontend engineering and production WordPress/WooCommerce systems — making me equally effective inside agency engineering teams and independent commercial builds.'}
                </p>

                <div className="grid gap-3 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
                  {[
                    {
                      Icon: Zap,
                      t: isAr ? 'ضمان سرعة موثق 90–99 عند التسليم' : 'Verified 90–99 PageSpeed at Handover',
                    },
                    {
                      Icon: ShieldCheck,
                      t: isAr ? 'ملكية 100% وتحكم سهل مع فيديو شرح' : '100% Ownership + Recorded Admin Guide',
                    },
                    {
                      Icon: Clock,
                      t: isAr ? 'دعم تقني مجاني 14 يوماً بعد الإطلاق' : '14-Day Complimentary Launch Support',
                    },
                  ].map(({ Icon, t }) => (
                    <div key={t} className="flex items-center gap-3 text-[14px] font-semibold" style={{ color: 'var(--ink-2)' }}>
                      <span
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <span className="mb-2 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
              </span>
              <h3 className="mb-5 text-[24px] font-extrabold sm:text-[28px]" style={{ color: 'var(--ink)' }}>
                {isAr ? 'إجابات مباشرة قبل أن نبدأ' : 'Straight answers before we work together'}
              </h3>
              <div className="grid gap-3">
                {faqs.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-2xl border transition-colors"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: open ? 'var(--line-strong)' : 'var(--line)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        aria-expanded={open}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-[15px] font-bold"
                        style={{ color: 'var(--ink)' }}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                          style={{ color: open ? 'var(--accent)' : 'var(--muted)' }}
                        />
                      </button>
                      {open && (
                        <div className="px-5 pb-4 text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
