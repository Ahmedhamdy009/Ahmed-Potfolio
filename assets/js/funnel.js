/* ==========================================================================
   AHMED HAMDY — WORDPRESS & FRONTEND PORTFOLIO INTERACTIVE ENGINE
   Light/Dark Theme · Guided Project Selector · Smart WhatsApp Brief
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // 1. Light / Dark Theme Switcher (Matches ahmedhamdy09.me behavior)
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

  // Optional GTM / Analytics Event Hook
  function trackEvent(name, data) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name, lang: isRTL ? 'ar' : 'en' }, data || {}));
    } catch (_) {}
  }

  const state = {
    service: isRTL ? 'موقع ووردبريس مخصص' : 'Custom WordPress Website',
    timeline: isRTL ? 'جاهز للبدء فوراً' : 'Ready to Start Now'
  };

  // 2. Scroll Progress + Sticky CTA Bar
  const progressEl = document.querySelector('.scroll-progress');
  const stickyEl = document.querySelector('.sticky-cta');
  const heroEl = document.getElementById('hero');
  const contactEl = document.getElementById('contact');

  function onScroll() {
    const doc = document.documentElement;
    const maxS = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progressEl) progressEl.style.width = Math.min(100, (window.scrollY / maxS) * 100).toFixed(1) + '%';

    if (stickyEl && heroEl) {
      const heroDone = heroEl.getBoundingClientRect().bottom < 100;
      const contactVisible = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight - 60 : false;
      stickyEl.classList.toggle('is-visible', heroDone && !contactVisible);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Mobile Navigation Drawer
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

  // 4. Interactive "What Are You Looking to Build?" Project Path Selector
  const pathCards = document.querySelectorAll('[data-path-card]');
  const pathPanels = document.querySelectorAll('[data-path-panel]');
  pathCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const key = card.getAttribute('data-path-card');
      pathCards.forEach(function (c) {
        const active = c === card;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      pathPanels.forEach(function (p) {
        p.hidden = p.getAttribute('data-path-panel') !== key;
      });
      selectServiceByKey(key);
      trackEvent('project_path_selected', { path: key });
    });
  });

  // 5. Projects Category Filter (Exact WP Categories)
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
      trackEvent('project_filter', { category: cat });
    });
  });

  // 6. Service & Timeline Pill Selectors in #contact
  const servicePills = document.querySelectorAll('[data-service-pill]');
  const timePills = document.querySelectorAll('[data-time-pill]');

  function selectServiceByKey(key) {
    servicePills.forEach(function (pill) {
      if (pill.getAttribute('data-service-key') === key) {
        servicePills.forEach(function (p) { p.classList.remove('is-selected'); });
        pill.classList.add('is-selected');
        state.service = pill.textContent.trim();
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

  // 1-Click "Request This Service" triggers across Service cards & Path CTAs
  document.querySelectorAll('[data-pick-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      const key = el.getAttribute('data-pick-service');
      const customLabel = el.getAttribute('data-pick-label');
      if (key) selectServiceByKey(key);
      if (customLabel) state.service = customLabel;
      trackEvent('service_cta_click', { service: state.service });
    });
  });

  // 7. Build Formatted Project Brief -> WhatsApp / Email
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
        url ? `• رابط الموقع الحالي (إن وجد): ${url}` : null,
        note ? `• تفاصيل المشروع: ${note}` : null
      ].filter(Boolean).join('\n');
    } else {
      return [
        'Hello Ahmed, I reviewed your portfolio and would like to discuss a new web development project:',
        `• Project Type: ${state.service}`,
        `• Timeline: ${state.timeline}`,
        name ? `• Name: ${name}` : null,
        url ? `• Existing Website URL: ${url}` : null,
        note ? `• Project Details: ${note}` : null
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
      if (statusEl) {
        statusEl.textContent = isRTL
          ? 'تم تجهيز تفاصيل مشروعك — جاري فتح محادثة واتساب مباشرة...'
          : 'Your project brief is ready — opening WhatsApp directly...';
      }
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }

  if (btnEmail) {
    btnEmail.addEventListener('click', function () {
      const text = buildMessage();
      const subject = isRTL ? 'استفسار حول مشروع تطوير موقع جديد' : 'New Web Development Project Inquiry';
      trackEvent('email_project_inquiry', { service: state.service });
      if (statusEl) {
        statusEl.textContent = isRTL ? 'تم فتح تطبيق البريد الإلكتروني بتفاصيل المشروع.' : 'Opening your email app with the project brief.';
      }
      window.location.href = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  }

  // 8. Smooth Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }
})();
