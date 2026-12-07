/* ==========================================================================
   AHMED HAMDY — V3 INTERACTIVE ENGINE
   Hero Live Switcher · Scope & Timeline Estimator · Multi-Device Preview Modal
   Spotlight Cards · Lighthouse SVG Rings · ScrollSpy · Smart WhatsApp Brief
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // 1. Light / Dark Theme Switcher
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('ah_theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  const themeBtn = document.getElementById('theme-toggle');

  function syncThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.getAttribute('data-theme') !== 'light';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.innerHTML = isDark
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ah_theme', next);
      syncThemeIcon();
    });
  }

  function trackEvent(name, data) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name, lang: isRTL ? 'ar' : 'en' }, data || {}));
    } catch (_) {}
  }

  // 2. Cursor Spotlight Glow on .spot-card
  document.querySelectorAll('.spot-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // 3. Scroll Progress + Sticky CTA + ScrollSpy Nav
  const progressEl = document.querySelector('.scroll-progress');
  const stickyEl = document.querySelector('.sticky-cta');
  const heroEl = document.getElementById('hero');
  const contactEl = document.getElementById('contact');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const spySections = navAnchors.map(function (a) {
    return { a: a, el: document.querySelector(a.getAttribute('href')) };
  }).filter(function (item) { return item.el; });

  function onScroll() {
    const doc = document.documentElement;
    const maxS = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progressEl) progressEl.style.width = Math.min(100, (window.scrollY / maxS) * 100).toFixed(1) + '%';

    if (stickyEl && heroEl) {
      const heroDone = heroEl.getBoundingClientRect().bottom < 90;
      const contactVis = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight - 60 : false;
      stickyEl.classList.toggle('is-visible', heroDone && !contactVis);
    }

    const pos = window.scrollY + 140;
    let current = null;
    spySections.forEach(function (s) {
      if (s.el.offsetTop <= pos) current = s.a;
    });
    navAnchors.forEach(function (a) { a.classList.toggle('is-current', a === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. Mobile Drawer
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

  // 5. Hero Interactive Live Project Switcher
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  const heroImg = document.getElementById('hero-stage-img');
  const heroUrl = document.getElementById('hero-stage-url');
  const heroScore = document.getElementById('hero-stage-score');
  const heroTitle = document.getElementById('hero-stage-title');
  const heroSub = document.getElementById('hero-stage-sub');
  const heroLive = document.getElementById('hero-stage-live');

  if (heroTabs.length && heroImg) {
    heroTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        heroTabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        heroImg.style.opacity = '0.2';
        setTimeout(function () {
          heroImg.src = tab.getAttribute('data-img') || heroImg.src;
          heroImg.alt = tab.getAttribute('data-title') || '';
          if (heroUrl) heroUrl.textContent = tab.getAttribute('data-url-label') || '';
          if (heroScore) heroScore.textContent = tab.getAttribute('data-score') || '';
          if (heroTitle) heroTitle.textContent = tab.getAttribute('data-title') || '';
          if (heroSub) heroSub.textContent = tab.getAttribute('data-sub') || '';
          if (heroLive) heroLive.href = tab.getAttribute('data-live') || '#projects';
          heroImg.style.opacity = '1';
        }, 120);
      });
    });
  }

  // 6. Interactive Website Scope & Delivery Estimator
  const state = {
    serviceKey: 'wordpress',
    service: isRTL ? 'موقع ووردبريس مخصص' : 'Custom WordPress Website',
    timeline: isRTL ? 'جاهز للبدء فوراً' : 'Ready to Start Now',
    estType: 'wordpress',
    estPages: 7,
    estBilingual: false,
    estAddons: new Set(['seo', 'speed']),
    estSummary: ''
  };

  const estTypeBtns = document.querySelectorAll('[data-est-type]');
  const estPagesSlider = document.getElementById('est-pages');
  const estPagesVal = document.getElementById('est-pages-val');
  const estLangBtns = document.querySelectorAll('[data-est-lang]');
  const estAddonBtns = document.querySelectorAll('[data-est-addon]');

  const EST_MAP = {
    wordpress: { baseMin: 4, baseMax: 6, stackEn: 'WordPress + ACF Pro + Clean CSS', stackAr: 'ووردبريس + ACF Pro + كود نظيف', labelEn: 'Custom WordPress Website', labelAr: 'موقع ووردبريس مخصص' },
    woocommerce: { baseMin: 7, baseMax: 10, stackEn: 'WooCommerce + AJAX Cart + 95+ Speed', stackAr: 'ووكومرس + سلة AJAX + سرعة +95', labelEn: 'WooCommerce Online Store', labelAr: 'متجر WooCommerce متكامل' },
    redesign: { baseMin: 3, baseMax: 5, stackEn: 'UI/UX Overhaul + Core Web Vitals 95+', stackAr: 'تحديث واجهة + تسريع +95', labelEn: 'Website Redesign & Speed Rescue', labelAr: 'إعادة تصميم وتسريع موقع (+95)' },
    figma: { baseMin: 3, baseMax: 6, stackEn: 'Figma to WordPress / Clean Frontend', stackAr: 'تحويل Figma بدقة Pixel-Perfect', labelEn: 'Figma to WordPress / Frontend', labelAr: 'تحويل Figma إلى موقع حي' }
  };

  function recalcEstimate() {
    if (!estPagesSlider) return;
    const cfg = EST_MAP[state.estType] || EST_MAP.wordpress;
    const pages = Number(estPagesSlider.value);
    state.estPages = pages;
    if (estPagesVal) estPagesVal.textContent = pages + (pages >= 20 ? '+' : '');

    let minD = cfg.baseMin + Math.floor((pages - 3) / 4);
    let maxD = cfg.baseMax + Math.ceil((pages - 3) / 3);
    if (state.estBilingual) { minD += 2; maxD += 3; }
    if (state.estAddons.has('design')) { minD += 2; maxD += 3; }
    if (state.estAddons.has('payments')) { minD += 1; maxD += 2; }

    const elDays = document.getElementById('est-out-days');
    const elStack = document.getElementById('est-out-stack');
    const elLangOut = document.getElementById('est-out-lang');
    const elChecks = document.getElementById('est-out-checks');

    if (elDays) elDays.textContent = isRTL ? `${minD} – ${maxD} أيام` : `${minD}–${maxD} Days`;
    if (elStack) elStack.textContent = isRTL ? cfg.stackAr : cfg.stackEn;
    if (elLangOut) elLangOut.textContent = state.estBilingual
      ? (isRTL ? 'ثنائي اللغة (AR + EN)' : 'Bilingual (EN + AR RTL)')
      : (isRTL ? 'لغة واحدة' : 'Single Language');

    const items = [];
    items.push(isRTL ? `${cfg.labelAr} (${pages} صفحات/قوالب)` : `${cfg.labelEn} (${pages} pages/templates)`);
    if (state.estBilingual) items.push(isRTL ? 'دعم كامل للعربية RTL والإنجليزية LTR' : 'Full Bilingual EN/AR (RTL & LTR) setup');
    if (state.estAddons.has('design')) items.push(isRTL ? 'تصميم واجهات UI/UX مخصص قبل التطوير' : 'Custom Figma UI/UX prototype before build');
    if (state.estAddons.has('payments')) items.push(isRTL ? 'ربط بوابات الدفع الإلكتروني والشحن' : 'Payment gateway & shipping zone integration');
    if (state.estAddons.has('seo')) items.push(isRTL ? 'تهيئة Technical SEO وبيانات Schema.org' : 'Technical SEO, Schema.org & clean semantic HTML');
    if (state.estAddons.has('speed')) items.push(isRTL ? 'ضبط Core Web Vitals لتحقيق سرعة +95' : 'Core Web Vitals tuning for 95+ Google PageSpeed');
    items.push(isRTL ? 'فيديو تدريبي مسجّل لإدارة الموقع بسهولة' : 'Recorded video walkthrough for effortless editing');

    if (elChecks) {
      const checkSvg = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      elChecks.innerHTML = items.map(function (it) { return `<li>${checkSvg}<span>${it}</span></li>`; }).join('');
    }

    state.estSummary = isRTL
      ? `نطاق المشروع المقترح: ${cfg.labelAr} | الصفحات: ${pages} | اللغة: ${state.estBilingual ? 'عربي + إنجليزي' : 'لغة واحدة'} | المدة التقديرية: ${minD}-${maxD} أيام | الإضافات: ${Array.from(state.estAddons).join(', ')}`
      : `Estimated Scope: ${cfg.labelEn} | Pages: ${pages} | Languages: ${state.estBilingual ? 'Bilingual EN+AR' : 'Single'} | Est. Timeline: ${minD}-${maxD} days | Options: ${Array.from(state.estAddons).join(', ')}`;
  }

  estTypeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.estType = btn.getAttribute('data-est-type');
      estTypeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      selectServiceByKey(state.estType);
      recalcEstimate();
    });
  });

  if (estPagesSlider) estPagesSlider.addEventListener('input', recalcEstimate);

  estLangBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.estBilingual = btn.getAttribute('data-est-lang') === 'bilingual';
      estLangBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      recalcEstimate();
    });
  });

  estAddonBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-est-addon');
      if (state.estAddons.has(key)) {
        state.estAddons.delete(key);
        btn.classList.remove('is-on');
      } else {
        state.estAddons.add(key);
        btn.classList.add('is-on');
      }
      recalcEstimate();
    });
  });
  recalcEstimate();

  const estCtaBtn = document.getElementById('est-send-cta');
  if (estCtaBtn) {
    estCtaBtn.addEventListener('click', function () {
      selectServiceByKey(state.estType);
      const noteEl = document.getElementById('brief-note');
      if (noteEl && state.estSummary) {
        noteEl.value = state.estSummary;
      }
      trackEvent('scope_estimator_attached', { scope: state.estSummary });
    });
  }

  // 7. Multi-Device Quick-Preview Modal for Projects
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('pm-title');
  const modalBadge = document.getElementById('pm-badge');
  const modalImg = document.getElementById('pm-img');
  const modalTabs = document.getElementById('pm-tabs');
  const modalChallenge = document.getElementById('pm-challenge');
  const modalSolution = document.getElementById('pm-solution');
  const modalResult = document.getElementById('pm-result');
  const modalLive = document.getElementById('pm-live');
  const modalCase = document.getElementById('pm-case');
  const modalClose = document.getElementById('pm-close');
  const modalSimilar = document.getElementById('pm-similar');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }

  if (modal && window.AH_PROJECTS_DATA) {
    document.querySelectorAll('[data-preview-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-preview-id');
        const p = window.AH_PROJECTS_DATA[id];
        if (!p) return;

        if (modalTitle) modalTitle.textContent = p.title;
        if (modalBadge) modalBadge.textContent = p.badge;
        if (modalChallenge) modalChallenge.textContent = p.challenge;
        if (modalSolution) modalSolution.textContent = p.solution;
        if (modalResult) modalResult.textContent = p.result;
        if (modalLive) modalLive.href = p.live;
        if (modalCase) modalCase.href = p.caseUrl;
        if (modalSimilar) {
          modalSimilar.onclick = function () {
            closeModal();
            const noteEl = document.getElementById('brief-note');
            if (noteEl) {
              noteEl.value = isRTL
                ? `أرغب في بناء مشروع بمستوى مشابه لمشروع: ${p.title}`
                : `I would like to build a website similar in quality to: ${p.title}`;
            }
          };
        }

        const imgs = p.gallery && p.gallery.length ? p.gallery : [{ label: 'Preview', src: p.cover }];
        if (modalImg) modalImg.src = imgs[0].src;
        if (modalTabs) {
          modalTabs.innerHTML = imgs.map(function (g, i) {
            return `<button type="button" class="choice-pill${i === 0 ? ' is-selected' : ''}" data-pm-src="${g.src}">${g.label}</button>`;
          }).join('');
          modalTabs.querySelectorAll('button').forEach(function (tb) {
            tb.addEventListener('click', function () {
              modalTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-selected', x === tb); });
              if (modalImg) modalImg.src = tb.getAttribute('data-pm-src');
            });
          });
        }

        modal.classList.add('is-open');
        document.body.classList.add('modal-open');
        trackEvent('project_quick_preview', { project: id });
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  // 8. Projects Category Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const caseCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      caseCards.forEach(function (card) {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.classList.toggle('is-hidden', !(cat === 'all' || cats.includes(cat)));
      });
    });
  });

  // 9. Contact Pill Selectors & 1-Click Service Request
  const servicePills = document.querySelectorAll('[data-service-pill]');
  const timePills = document.querySelectorAll('[data-time-pill]');

  function selectServiceByKey(key) {
    servicePills.forEach(function (pill) {
      if (pill.getAttribute('data-service-key') === key) {
        servicePills.forEach(function (p) { p.classList.remove('is-selected'); });
        pill.classList.add('is-selected');
        state.service = pill.textContent.trim();
        state.serviceKey = key;
      }
    });
  }

  servicePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      servicePills.forEach(function (p) { p.classList.remove('is-selected'); });
      pill.classList.add('is-selected');
      state.service = pill.textContent.trim();
    });
  });

  timePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      timePills.forEach(function (p) { p.classList.remove('is-selected'); });
      pill.classList.add('is-selected');
      state.timeline = pill.textContent.trim();
    });
  });

  document.querySelectorAll('[data-pick-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      const key = el.getAttribute('data-pick-service');
      const lbl = el.getAttribute('data-pick-label');
      if (key) selectServiceByKey(key);
      if (lbl) state.service = lbl;
    });
  });

  // 10. WhatsApp & Email Dispatch
  function buildMessage() {
    const name = (document.getElementById('brief-name')?.value || '').trim();
    const url = (document.getElementById('brief-url')?.value || '').trim();
    const note = (document.getElementById('brief-note')?.value || '').trim();
    if (isRTL) {
      return [
        'مرحباً أحمد، اطلعت على معرض أعمالك وأرغب في مناقشة مشروع جديد معك:',
        `• نوع المشروع: ${state.service}`,
        `• التوقيت المطلوب: ${state.timeline}`,
        name ? `• الاسم: ${name}` : null,
        url ? `• رابط الموقع الحالي: ${url}` : null,
        note ? `• تفاصيل إضافية:\n${note}` : null
      ].filter(Boolean).join('\n');
    } else {
      return [
        'Hello Ahmed, I reviewed your portfolio and would like to discuss a new web development project:',
        `• Project Type: ${state.service}`,
        `• Timeline: ${state.timeline}`,
        name ? `• Name: ${name}` : null,
        url ? `• Existing Website URL: ${url}` : null,
        note ? `• Project Details:\n${note}` : null
      ].filter(Boolean).join('\n');
    }
  }

  const btnWa = document.getElementById('dispatch-whatsapp');
  const btnEmail = document.getElementById('dispatch-email');
  const statusEl = document.getElementById('brief-status');

  if (btnWa) {
    btnWa.addEventListener('click', function () {
      const text = buildMessage();
      trackEvent('whatsapp_project_inquiry', { service: state.service });
      if (statusEl) statusEl.textContent = isRTL ? 'تم تجهيز تفاصيل مشروعك — جاري فتح واتساب مباشرة...' : 'Your project brief is ready — opening WhatsApp...';
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }
  if (btnEmail) {
    btnEmail.addEventListener('click', function () {
      const text = buildMessage();
      const subject = isRTL ? 'استفسار حول مشروع تطوير موقع جديد' : 'New Web Development Project Inquiry';
      trackEvent('email_project_inquiry', { service: state.service });
      if (statusEl) statusEl.textContent = isRTL ? 'تم فتح البريد الإلكتروني بتفاصيل المشروع.' : 'Opening your email app with the brief.';
      window.location.href = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  }

  // 11. Reveal Observer + Animated KPI Counters + Lighthouse SVG Rings
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  const lhRings = document.querySelectorAll('.lh-ring');
  const counters = document.querySelectorAll('[data-count-to]');

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-count-to'));
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    if (prefersReduced || isNaN(target)) {
      el.textContent = prefix + target + suffix;
      return;
    }
    const start = performance.now();
    const dur = 950;
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(eased * target);
      el.textContent = prefix + val + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.classList.contains('reveal')) e.target.classList.add('in-view');
        if (e.target.classList.contains('lh-ring')) e.target.classList.add('is-animated');
        if (e.target.hasAttribute('data-count-to')) animateCounter(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(function (el) { io.observe(el); });
    lhRings.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
    lhRings.forEach(function (el) { el.classList.add('is-animated'); });
  }
})();
