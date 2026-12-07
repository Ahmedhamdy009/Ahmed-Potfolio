/* ==========================================================================
   AHMED HAMDY — BEHAVIORAL CRO & FUNNEL ENGINE
   Zero Dependencies · Analytics DataLayer Ready · EN/AR Bilingual
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // Safe analytics event helper (ready for GTM / GA4 / Meta Pixel / TikTok Pixel)
  function trackEvent(eventName, payload) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: eventName, lang: isRTL ? 'ar' : 'en' }, payload || {}));
      if (typeof window.fbq === 'function') {
        if (eventName === 'whatsapp_brief_dispatch' || eventName === 'email_brief_dispatch') {
          window.fbq('track', 'Lead', payload || {});
        }
      }
    } catch (_) {}
  }

  // Shared visitor funnel state (persisted across sections for smart WhatsApp brief)
  const funnelState = {
    persona: isRTL ? 'صاحب متجر إلكتروني' : 'E-Commerce Brand Owner',
    goal: isRTL ? 'متجر ووكومرس عالي التحويل' : 'High-Converting E-Commerce Store',
    traffic: isRTL ? 'أشغّل إعلانات ممولة حالياً' : 'Currently Running Paid Ads',
    calcSummary: ''
  };

  // 1. Scroll progress bar + smart sticky CTA visibility
  const progressEl = document.querySelector('.scroll-progress');
  const stickyEl = document.querySelector('.sticky-cta');
  const heroEl = document.getElementById('hero');
  const auditEl = document.getElementById('audit');

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressEl) progressEl.style.width = pct.toFixed(1) + '%';

    if (stickyEl && heroEl) {
      const heroRect = heroEl.getBoundingClientRect();
      const auditInView = auditEl ? auditEl.getBoundingClientRect().top < window.innerHeight - 80 : false;
      if (heroRect.bottom < 120 && !auditInView) {
        stickyEl.classList.add('is-visible');
      } else {
        stickyEl.classList.remove('is-visible');
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile drawer navigation
  const menuBtn = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Audience Self-Selection Router
  const routerCards = document.querySelectorAll('[data-persona-card]');
  const routerPanels = document.querySelectorAll('[data-persona-panel]');
  if (routerCards.length && routerPanels.length) {
    routerCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const key = card.getAttribute('data-persona-card');
        const label = card.getAttribute('data-persona-label') || key;
        const goalKey = card.getAttribute('data-default-goal') || '';

        routerCards.forEach(function (c) {
          const active = c === card;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        routerPanels.forEach(function (p) {
          p.hidden = p.getAttribute('data-persona-panel') !== key;
        });

        funnelState.persona = label;
        if (goalKey) selectGoalByKey(goalKey);
        trackEvent('audience_persona_selected', { persona: key });
      });
    });
  }

  // 4. Interactive CRO & Ad-Spend Impact Calculator
  const slVisitors = document.getElementById('calc-visitors');
  const slCvr = document.getElementById('calc-cvr');
  const slAov = document.getElementById('calc-aov');

  function formatMoney(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function updateCalc() {
    if (!slVisitors || !slCvr || !slAov) return;
    const visitors = Number(slVisitors.value);
    const cvr = Number(slCvr.value);
    const aov = Number(slAov.value);

    // Conservative realistic CRO lift based on speed + UX + checkout friction removal
    const targetCvr = Math.min(8.0, +(cvr + Math.max(0.7, cvr * 0.45)).toFixed(1));
    const currentRev = visitors * (cvr / 100) * aov;
    const projectedRev = visitors * (targetCvr / 100) * aov;
    const monthlyUplift = Math.max(0, projectedRev - currentRev);
    const annualUplift = monthlyUplift * 12;

    const elVisVal = document.getElementById('val-visitors');
    const elCvrVal = document.getElementById('val-cvr');
    const elAovVal = document.getElementById('val-aov');
    const elMonthly = document.getElementById('out-monthly');
    const elCurrent = document.getElementById('out-current');
    const elTargetCvr = document.getElementById('out-target-cvr');
    const elAnnual = document.getElementById('out-annual');

    if (elVisVal) elVisVal.textContent = visitors.toLocaleString('en-US');
    if (elCvrVal) elCvrVal.textContent = cvr.toFixed(1) + '%';
    if (elAovVal) elAovVal.textContent = '$' + aov.toLocaleString('en-US');
    if (elMonthly) elMonthly.textContent = '+' + formatMoney(monthlyUplift);
    if (elCurrent) elCurrent.textContent = formatMoney(currentRev);
    if (elTargetCvr) elTargetCvr.textContent = targetCvr.toFixed(1) + '%';
    if (elAnnual) elAnnual.textContent = '+' + formatMoney(annualUplift);

    funnelState.calcSummary = isRTL
      ? `الزيارات الشهرية: ${visitors.toLocaleString('en-US')} | التحويل الحالي: ${cvr}% | متوسط الطلب: $${aov} | الزيادة التقديرية: +${formatMoney(monthlyUplift)}/شهرياً`
      : `Monthly Visitors: ${visitors.toLocaleString('en-US')} | Current CVR: ${cvr}% | AOV: $${aov} | Est. Monthly Uplift: +${formatMoney(monthlyUplift)}`;
  }

  [slVisitors, slCvr, slAov].forEach(function (sl) {
    if (sl) sl.addEventListener('input', updateCalc);
  });
  updateCalc();

  const calcCta = document.getElementById('calc-attach-cta');
  if (calcCta) {
    calcCta.addEventListener('click', function () {
      const noteEl = document.getElementById('brief-note');
      if (noteEl && funnelState.calcSummary) {
        if (!noteEl.value.includes(funnelState.calcSummary)) {
          noteEl.value = (noteEl.value ? noteEl.value + '\n' : '') + funnelState.calcSummary;
        }
      }
      trackEvent('cro_calculator_cta_click', { summary: funnelState.calcSummary });
    });
  }

  // 5. Case Study Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const caseCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && caseCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        caseCards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const match = cat === 'all' || cats.includes(cat);
          card.classList.toggle('is-hidden', !match);
        });
        trackEvent('case_study_filter', { category: cat });
      });
    });
  }

  // 6. Interactive Goal & Traffic Pill Selectors in Launcher
  const goalPills = document.querySelectorAll('[data-goal-pill]');
  const trafficPills = document.querySelectorAll('[data-traffic-pill]');

  function selectGoalByKey(key) {
    goalPills.forEach(function (pill) {
      const match = pill.getAttribute('data-goal-key') === key;
      if (match) {
        goalPills.forEach(function (p) { p.classList.remove('is-selected'); });
        pill.classList.add('is-selected');
        funnelState.goal = pill.textContent.trim();
      }
    });
  }

  goalPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      goalPills.forEach(function (p) { p.classList.remove('is-selected'); });
      pill.classList.add('is-selected');
      funnelState.goal = pill.textContent.trim();
    });
  });

  trafficPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      trafficPills.forEach(function (p) { p.classList.remove('is-selected'); });
      pill.classList.add('is-selected');
      funnelState.traffic = pill.textContent.trim();
    });
  });

  // Offer cards & Router CTA buttons -> preselect goal & scroll to #audit
  document.querySelectorAll('[data-select-goal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const gKey = btn.getAttribute('data-select-goal');
      if (gKey) selectGoalByKey(gKey);
      trackEvent('offer_selected', { goal: gKey });
    });
  });

  // 7. Build Formatted Executive Brief & Dispatch (WhatsApp / Email / Copy)
  function buildBriefText() {
    const name = (document.getElementById('brief-name')?.value || '').trim();
    const url = (document.getElementById('brief-url')?.value || '').trim();
    const note = (document.getElementById('brief-note')?.value || '').trim();

    if (isRTL) {
      return [
        'مرحباً أحمد، أرغب في طلب تحليل مجاني / بدء مشروع مهيأ للتحويل والمبيعات:',
        `• الصفة: ${funnelState.persona}`,
        `• الهدف المطلوب: ${funnelState.goal}`,
        `• حالة الترافيك والإعلانات: ${funnelState.traffic}`,
        name ? `• الاسم: ${name}` : null,
        url ? `• رابط الموقع / المتجر الحالي: ${url}` : null,
        note ? `• تفاصيل إضافية: ${note}` : null
      ].filter(Boolean).join('\n');
    } else {
      return [
        'Hi Ahmed, I would like to claim a Free CRO Audit / discuss a conversion-focused build:',
        `• Role: ${funnelState.persona}`,
        `• Goal: ${funnelState.goal}`,
        `• Traffic Status: ${funnelState.traffic}`,
        name ? `• Name: ${name}` : null,
        url ? `• Current Website / Store URL: ${url}` : null,
        note ? `• Additional Details: ${note}` : null
      ].filter(Boolean).join('\n');
    }
  }

  const btnWa = document.getElementById('dispatch-whatsapp');
  const btnEmail = document.getElementById('dispatch-email');
  const statusEl = document.getElementById('brief-status');

  if (btnWa) {
    btnWa.addEventListener('click', function () {
      const text = buildBriefText();
      const waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
      trackEvent('whatsapp_brief_dispatch', { goal: funnelState.goal, persona: funnelState.persona });
      if (statusEl) {
        statusEl.textContent = isRTL
          ? 'تم تجهيز ملخص مشروعك بنجاح — جاري فتح محادثة واتساب مباشرة...'
          : 'Your conversion brief is ready — opening WhatsApp directly...';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (btnEmail) {
    btnEmail.addEventListener('click', function () {
      const text = buildBriefText();
      const subject = isRTL
        ? 'طلب تحليل CRO مجاني ومناقشة مشروع جديد'
        : 'Free CRO Audit & Conversion Build Request';
      trackEvent('email_brief_dispatch', { goal: funnelState.goal, persona: funnelState.persona });
      if (statusEl) {
        statusEl.textContent = isRTL
          ? 'تم فتح تطبيق البريد الإلكتروني بملخص مشروعك.'
          : 'Opening your email client with your pre-filled brief.';
      }
      window.location.href = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  }

  // 8. Smooth Scroll Reveal
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }
})();
