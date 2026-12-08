/* ==========================================================================
   AHMED HAMDY — V8 LEAN INTERACTIVE ENGINE
   Essential interactions only · Zero gimmicks · Sub-8KB
   ========================================================================== */
(function () {
  'use strict';

  const html = document.documentElement;
  const isAr = html.lang === 'ar' || html.dir === 'rtl';

  /* 1. Light-First Theme Toggle */
  const THEME_KEY = 'ah_v8_theme';
  const themeBtn = document.getElementById('theme-toggle');
  const SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function applyTheme(mode) {
    const t = mode === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (themeBtn) {
      themeBtn.innerHTML = t === 'dark' ? SUN : MOON;
      themeBtn.setAttribute('aria-label', t === 'dark'
        ? (isAr ? 'التبديل للوضع الفاتح' : 'Switch to light mode')
        : (isAr ? 'التبديل للوضع الداكن' : 'Switch to dark mode'));
    }
  }
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) {}
  applyTheme(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* 2. Mobile Navigation Drawer */
  const menuBtn = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. ScrollSpy for Top Nav */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    const map = {};
    navLinks.forEach(function (a) {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) map[target.id] = a;
    });
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          navLinks.forEach(function (l) { l.classList.remove('is-active'); });
          map[e.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* 4. Subtle Reveal on Scroll */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* 5. Hero Featured Showcase Switcher */
  const scTabs = document.querySelectorAll('[data-showcase-tab]');
  const scImg = document.getElementById('showcase-img');
  const scCaption = document.getElementById('showcase-caption');
  const scCase = document.getElementById('showcase-case');
  const scLive = document.getElementById('showcase-live');
  if (scTabs.length && scImg) {
    scTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (tab.classList.contains('is-active')) return;
        scTabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        scImg.classList.add('is-fading');
        const nextSrc = tab.getAttribute('data-img');
        const nextAlt = tab.getAttribute('data-alt') || '';
        setTimeout(function () {
          scImg.src = nextSrc;
          scImg.alt = nextAlt;
          scImg.classList.remove('is-fading');
        }, 160);

        if (scCaption) scCaption.textContent = tab.getAttribute('data-caption') || '';
        if (scCase) scCase.href = tab.getAttribute('data-case') || '#projects';
        if (scLive) scLive.href = tab.getAttribute('data-live') || '#';
      });
    });
  }

  /* 6. Instant Portfolio Category Filter */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const workCards = document.querySelectorAll('.work-card[data-category]');
  if (filterBtns.length && workCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        workCards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = cat === 'all' || cats.indexOf(cat) !== -1;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* 7. Clean Quick-Preview Lightbox Modal */
  const modal = document.getElementById('project-modal');
  const pmTitle = document.getElementById('pm-title');
  const pmMeta = document.getElementById('pm-meta');
  const pmImg = document.getElementById('pm-img');
  const pmTabs = document.getElementById('pm-tabs');
  const pmCh = document.getElementById('pm-ch');
  const pmSo = document.getElementById('pm-so');
  const pmRe = document.getElementById('pm-re');
  const pmLive = document.getElementById('pm-live');
  const pmCase = document.getElementById('pm-case');
  const pmSim = document.getElementById('pm-sim');
  const pmClose = document.getElementById('pm-close');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openPreview(pid) {
    const data = window.AH_PROJECTS_DATA && window.AH_PROJECTS_DATA[pid];
    if (!modal || !data) return;
    if (pmTitle) pmTitle.textContent = data.title;
    if (pmMeta) pmMeta.textContent = data.meta;
    if (pmCh) pmCh.textContent = data.challenge;
    if (pmSo) pmSo.textContent = data.solution;
    if (pmRe) pmRe.textContent = data.result;
    if (pmLive) pmLive.href = data.live;
    if (pmCase) pmCase.href = data.caseUrl;
    if (pmImg) { pmImg.src = data.cover; pmImg.alt = data.title; }
    if (pmSim) {
      pmSim.setAttribute('data-pick-note', (isAr ? 'أرغب في مشروع مشابه لـ: ' : 'Interested in a build similar to: ') + data.title);
    }
    if (pmTabs && Array.isArray(data.gallery)) {
      pmTabs.innerHTML = '';
      data.gallery.forEach(function (g, i) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice-pill' + (i === 0 ? ' is-selected' : '');
        b.textContent = g.label;
        b.addEventListener('click', function () {
          pmTabs.querySelectorAll('button').forEach(function (x) { x.classList.remove('is-selected'); });
          b.classList.add('is-selected');
          if (pmImg) pmImg.src = g.src;
        });
        pmTabs.appendChild(b);
      });
    }
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-preview-id]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openPreview(el.getAttribute('data-preview-id'));
    });
  });
  if (pmClose) pmClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      if (drawer) drawer.classList.remove('is-open');
    }
  });

  /* 8. Case Study Detail Page Gallery Switcher */
  const detailImg = document.getElementById('detail-stage-img');
  const detailBtns = document.querySelectorAll('[data-detail-src]');
  if (detailImg && detailBtns.length) {
    detailBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        detailBtns.forEach(function (x) { x.classList.remove('is-selected'); });
        b.classList.add('is-selected');
        detailImg.src = b.getAttribute('data-detail-src');
      });
    });
  }

  /* 9. Service Selection & Direct Brief Pre-fill */
  const servicePills = document.querySelectorAll('[data-service-pill]');
  const noteField = document.getElementById('brief-note');
  const nameField = document.getElementById('brief-name');
  const urlField = document.getElementById('brief-url');
  const statusEl = document.getElementById('brief-status');

  function selectService(key) {
    servicePills.forEach(function (p) {
      p.classList.toggle('is-selected', p.getAttribute('data-service-key') === key);
    });
  }
  servicePills.forEach(function (p) {
    p.addEventListener('click', function () {
      selectService(p.getAttribute('data-service-key'));
    });
  });

  document.querySelectorAll('[data-pick-track]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const tr = btn.getAttribute('data-pick-track');
      const note = btn.getAttribute('data-pick-note');
      if (tr) selectService(tr);
      if (note && noteField && !noteField.value.trim()) noteField.value = note;
      closeModal();
    });
  });

  if (pmSim) {
    pmSim.addEventListener('click', function () {
      const note = pmSim.getAttribute('data-pick-note');
      if (note && noteField) noteField.value = note;
      closeModal();
    });
  }

  /* 10. Direct WhatsApp & Email Brief Launcher */
  function buildBriefText() {
    const activePill = document.querySelector('[data-service-pill].is-selected');
    const service = activePill ? activePill.textContent.trim() : (isAr ? 'تطوير موقع ويب' : 'Web Development');
    const name = nameField ? nameField.value.trim() : '';
    const site = urlField ? urlField.value.trim() : '';
    const note = noteField ? noteField.value.trim() : '';
    if (isAr) {
      return [
        'مرحباً أحمد، أرغب في مناقشة مشروع جديد:',
        '• الخدمة المطلوبة: ' + service,
        name ? '• الاسم: ' + name : '',
        site ? '• رابط الموقع الحالي: ' + site : '',
        note ? '• تفاصيل المشروع: ' + note : ''
      ].filter(Boolean).join('\n');
    }
    return [
      'Hello Ahmed, I would like to discuss a new project:',
      '• Service: ' + service,
      name ? '• Name: ' + name : '',
      site ? '• Current Website: ' + site : '',
      note ? '• Project Details: ' + note : ''
    ].filter(Boolean).join('\n');
  }

  const waBtn = document.getElementById('dispatch-whatsapp');
  const emBtn = document.getElementById('dispatch-email');
  if (waBtn) {
    waBtn.addEventListener('click', function () {
      const msg = buildBriefText();
      window.open('https://wa.me/201553872075?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
      if (statusEl) statusEl.textContent = isAr ? 'تم تجهيز رسالتك وفتح واتساب مباشرة.' : 'Opening WhatsApp with your project brief.';
    });
  }
  if (emBtn) {
    emBtn.addEventListener('click', function () {
      const msg = buildBriefText();
      const subj = isAr ? 'طلب مشروع جديد — بورتفوليو أحمد حمدي' : 'New Project Inquiry — Ahmed Hamdy';
      window.location.href = 'mailto:contact@ahmedhamdy09.me?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(msg);
      if (statusEl) statusEl.textContent = isAr ? 'تم تجهيز البريد الإلكتروني بالملخص الكامل.' : 'Opening your email app with your project brief.';
    });
  }
})();
