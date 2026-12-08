/* ==========================================================================
   AHMED HAMDY — V7 FLAGSHIP STUDIO INTERACTIVE ENGINE
   Morphing Device Studio · Draggable Before/After Comparator · ⌘K Palette
   Kinetic Process Rail · Spotlight & Magnetic Micro-Motion · Smart Brief
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // 1. Light-First Theme Switcher
  const root = document.documentElement;
  const saved = localStorage.getItem('ah_v7_theme') || 'light';
  root.setAttribute('data-theme', saved);

  const themeBtn = document.getElementById('theme-toggle');
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') !== 'dark';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeBtn.innerHTML = isLight
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  }
  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('ah_v7_theme', next);
    syncThemeIcon();
  }
  syncThemeIcon();
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // 2. Cursor Spotlight Glow on .spot cards
  document.querySelectorAll('.spot').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // 3. Scroll Progress + Sticky Dock + ScrollSpy
  const bar = document.querySelector('.scroll-bar');
  const dock = document.querySelector('.sticky-dock');
  const heroEl = document.getElementById('hero');
  const contactEl = document.getElementById('contact');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const spyTargets = navLinks.map(function (a) {
    return { a: a, el: document.querySelector(a.getAttribute('href')) };
  }).filter(function (x) { return x.el; });

  function onScroll() {
    const doc = document.documentElement;
    const maxS = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (bar) bar.style.width = Math.min(100, (window.scrollY / maxS) * 100).toFixed(1) + '%';
    if (dock && heroEl) {
      const heroDone = heroEl.getBoundingClientRect().bottom < 60;
      const cVis = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight - 60 : false;
      dock.classList.toggle('is-visible', heroDone && !cVis);
    }
    const pos = window.scrollY + 140;
    let cur = null;
    spyTargets.forEach(function (t) { if (t.el.offsetTop <= pos) cur = t.a; });
    navLinks.forEach(function (a) { a.classList.toggle('is-current', a === cur); });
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

  // 5. Hero Live Morphing Device Studio (Projects x Desktop/Tablet/Mobile!)
  const sFrame = document.getElementById('studio-frame');
  const sImg = document.getElementById('studio-img');
  const sAddr = document.getElementById('studio-addr');
  const sPill = document.getElementById('studio-pill');
  const sTitle = document.getElementById('studio-title');
  const sSub = document.getElementById('studio-sub');
  const sLive = document.getElementById('studio-live');
  const sPrev = document.getElementById('studio-preview-trigger');
  const sTabs = document.querySelectorAll('[data-studio-tab]');
  const devBtns = document.querySelectorAll('[data-device-btn]');

  let activeProjectBtn = sTabs[0] || null;
  let activeDevice = 'desktop';

  function renderStudio() {
    if (!activeProjectBtn || !sImg) return;
    const imgAttr = activeDevice === 'mobile'
      ? 'data-img-mobile'
      : activeDevice === 'tablet'
        ? 'data-img-tablet'
        : 'data-img-desktop';
    const nextSrc = activeProjectBtn.getAttribute(imgAttr) || activeProjectBtn.getAttribute('data-img-desktop');
    if (sFrame) sFrame.setAttribute('data-device', activeDevice);
    sImg.style.opacity = '0.2';
    setTimeout(function () {
      sImg.src = nextSrc;
      sImg.alt = activeProjectBtn.getAttribute('data-title') || '';
      if (sAddr) sAddr.textContent = activeProjectBtn.getAttribute('data-addr') || '';
      if (sPill) sPill.textContent = activeProjectBtn.getAttribute('data-pill') || '';
      if (sTitle) sTitle.textContent = activeProjectBtn.getAttribute('data-title') || '';
      if (sSub) sSub.textContent = activeProjectBtn.getAttribute('data-sub') || '';
      if (sLive) sLive.href = activeProjectBtn.getAttribute('data-live') || '#projects';
      if (sPrev) sPrev.setAttribute('data-preview-id', activeProjectBtn.getAttribute('data-pid') || 'one-shop');
      sImg.style.opacity = '1';
    }, 110);
  }

  sTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeProjectBtn = tab;
      sTabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
      renderStudio();
    });
  });

  devBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeDevice = btn.getAttribute('data-device-btn') || 'desktop';
      devBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderStudio();
    });
  });

  // 6. Interactive Draggable Before/After Speed Comparator (RTL-Safe!)
  const baWidget = document.getElementById('ba-widget');
  const baRange = document.getElementById('ba-range');
  if (baWidget && baRange) {
    function syncBA() {
      const val = isRTL ? (100 - Number(baRange.value)) : Number(baRange.value);
      baWidget.style.setProperty('--pos', val + '%');
    }
    baRange.addEventListener('input', syncBA);
    syncBA();
  }

  // 7. Interactive 4-Phase Kinetic Process Rail
  const railTabs = document.querySelectorAll('[data-rail-tab]');
  const railPanels = document.querySelectorAll('[data-rail-panel]');
  railTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const key = tab.getAttribute('data-rail-tab');
      railTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      railPanels.forEach(function (p) {
        p.hidden = p.getAttribute('data-rail-panel') !== key;
      });
    });
  });

  // 8. Real ⌘K / Ctrl+K Command Palette
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdClose = document.getElementById('cmd-close');

  const cmdItems = window.AH_CMD_ITEMS || [];

  function renderCmdList(query) {
    if (!cmdList) return;
    const q = (query || '').trim().toLowerCase();
    const filtered = cmdItems.filter(function (it) {
      return !q || it.label.toLowerCase().includes(q) || (it.tag || '').toLowerCase().includes(q);
    });
    cmdList.innerHTML = filtered.map(function (it, idx) {
      return `<button type="button" class="cmd-item" data-cmd-idx="${cmdItems.indexOf(it)}"><span>${it.label}</span><small>${it.tag}</small></button>`;
    }).join('') || `<div style="padding:18px;text-align:center;color:var(--muted);font-size:14px;">${isRTL ? 'لا توجد نتائج مطابقة' : 'No matching commands'}</div>`;

    cmdList.querySelectorAll('.cmd-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = cmdItems[Number(btn.getAttribute('data-cmd-idx'))];
        closeCmd();
        if (!item) return;
        if (item.action === 'theme') { toggleTheme(); }
        else if (item.action === 'external') { window.open(item.href, '_blank', 'noopener,noreferrer'); }
        else if (item.href) { location.href = item.href; }
      });
    });
  }

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.classList.add('is-open');
    document.body.classList.add('modal-open');
    if (cmdInput) { cmdInput.value = ''; renderCmdList(''); setTimeout(function () { cmdInput.focus(); }, 60); }
  }
  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
  if (cmdClose) cmdClose.addEventListener('click', closeCmd);
  if (cmdInput) cmdInput.addEventListener('input', function () { renderCmdList(cmdInput.value); });
  if (cmdModal) cmdModal.addEventListener('click', function (e) { if (e.target === cmdModal) closeCmd(); });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('is-open')) closeCmd(); else openCmd();
    } else if (e.key === 'Escape') {
      closeCmd();
      closeModal();
    }
  });

  // 9. Projects Category Filter
  const fBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  fBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-filter');
      fBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      cards.forEach(function (c) {
        const cats = (c.getAttribute('data-category') || '').split(' ');
        c.classList.toggle('is-hidden', !(cat === 'all' || cats.includes(cat)));
      });
    });
  });

  // 10. Multi-Device Quick-Preview Modal & Case Study Page Gallery Switcher
  const modal = document.getElementById('project-modal');
  const mTitle = document.getElementById('pm-title');
  const mBadge = document.getElementById('pm-badge');
  const mImg = document.getElementById('pm-img');
  const mTabs = document.getElementById('pm-tabs');
  const mCh = document.getElementById('pm-ch');
  const mSo = document.getElementById('pm-so');
  const mRe = document.getElementById('pm-re');
  const mLive = document.getElementById('pm-live');
  const mCase = document.getElementById('pm-case');
  const mSim = document.getElementById('pm-sim');
  const mClose = document.getElementById('pm-close');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }

  function openPreview(id) {
    if (!modal || !window.AH_PROJECTS_DATA) return;
    const p = window.AH_PROJECTS_DATA[id];
    if (!p) return;
    if (mTitle) mTitle.textContent = p.title;
    if (mBadge) mBadge.textContent = p.badge;
    if (mCh) mCh.textContent = p.challenge;
    if (mSo) mSo.textContent = p.solution;
    if (mRe) mRe.textContent = p.result;
    if (mLive) mLive.href = p.live;
    if (mCase) mCase.href = p.caseUrl;
    if (mSim) {
      mSim.onclick = function () {
        closeModal();
        const note = document.getElementById('brief-note');
        if (note) note.value = isRTL ? `أرغب في بناء موقع بمستوى مشابه لمشروع: ${p.title}` : `I would like to build a website similar to: ${p.title}`;
      };
    }
    const imgs = p.gallery || [{ label: 'Preview', src: p.cover }];
    if (mImg) mImg.src = imgs[0].src;
    if (mTabs) {
      mTabs.innerHTML = imgs.map(function (g, idx) {
        return `<button type="button" class="choice-pill${idx === 0 ? ' is-selected' : ''}" data-src="${g.src}">${g.label}</button>`;
      }).join('');
      mTabs.querySelectorAll('button').forEach(function (tb) {
        tb.addEventListener('click', function () {
          mTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-selected', x === tb); });
          if (mImg) mImg.src = tb.getAttribute('data-src');
        });
      });
    }
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-preview-id]');
    if (btn) {
      e.preventDefault();
      openPreview(btn.getAttribute('data-preview-id'));
    }
  });
  if (mClose) mClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  // Case study detail page interactive gallery tabs
  const detailImg = document.getElementById('detail-stage-img');
  document.querySelectorAll('[data-detail-src]').forEach(function (tb) {
    tb.addEventListener('click', function () {
      document.querySelectorAll('[data-detail-src]').forEach(function (x) { x.classList.toggle('is-active', x === tb); });
      if (detailImg) detailImg.src = tb.getAttribute('data-detail-src');
    });
  });

  // 11. Contact Service Pills + Package Pre-fill + WhatsApp/Email Dispatch
  const state = { service: isRTL ? 'موقع ووردبريس مخصص' : 'Business WordPress Website' };
  const sPills = document.querySelectorAll('[data-service-pill]');

  function pickService(key, noteTxt) {
    sPills.forEach(function (p) {
      if (p.getAttribute('data-service-key') === key) {
        sPills.forEach(function (x) { x.classList.remove('is-selected'); });
        p.classList.add('is-selected');
        state.service = p.textContent.trim();
      }
    });
    if (noteTxt) {
      const note = document.getElementById('brief-note');
      if (note) note.value = noteTxt;
    }
  }
  sPills.forEach(function (p) {
    p.addEventListener('click', function () {
      sPills.forEach(function (x) { x.classList.remove('is-selected'); });
      p.classList.add('is-selected');
      state.service = p.textContent.trim();
    });
  });
  document.querySelectorAll('[data-pick-track]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      pickService(btn.getAttribute('data-pick-track'), btn.getAttribute('data-pick-note'));
    });
  });

  function buildBrief() {
    const name = (document.getElementById('brief-name')?.value || '').trim();
    const url = (document.getElementById('brief-url')?.value || '').trim();
    const note = (document.getElementById('brief-note')?.value || '').trim();
    return (isRTL
      ? ['مرحباً أحمد، اطلعت على موقعك وأرغب في مناقشة مشروع جديد:', `• المسار المطلوب: ${state.service}`, name ? `• الاسم: ${name}` : null, url ? `• رابط الموقع الحالي: ${url}` : null, note ? `• التفاصيل: ${note}` : null]
      : ['Hello Ahmed, I reviewed your portfolio and would like to discuss a new project:', `• Track: ${state.service}`, name ? `• Name: ${name}` : null, url ? `• Current Website URL: ${url}` : null, note ? `• Details: ${note}` : null]
    ).filter(Boolean).join('\n');
  }

  const btnWa = document.getElementById('dispatch-whatsapp');
  const btnMail = document.getElementById('dispatch-email');
  const statusEl = document.getElementById('brief-status');
  if (btnWa) {
    btnWa.addEventListener('click', function () {
      const text = buildBrief();
      if (statusEl) statusEl.textContent = isRTL ? '✓ تم تجهيز ملخص مشروعك — جاري فتح واتساب...' : '✓ Brief ready — opening WhatsApp...';
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }
  if (btnMail) {
    btnMail.addEventListener('click', function () {
      const text = buildBrief();
      const subj = isRTL ? 'طلب مشروع تطوير موقع جديد' : 'New Website Project Inquiry';
      if (statusEl) statusEl.textContent = isRTL ? '✓ جاري فتح البريد الإلكتروني...' : '✓ Opening your email app...';
      window.location.href = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text);
    });
  }

  // 12. Reveal Observer + Lighthouse Rings
  const reveals = document.querySelectorAll('.reveal');
  const rings = document.querySelectorAll('.lh-ring');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.classList.contains('reveal')) e.target.classList.add('in-view');
        if (e.target.classList.contains('lh-ring')) e.target.classList.add('is-go');
        io.unobserve(e.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    rings.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
    rings.forEach(function (el) { el.classList.add('is-go'); });
  }
})();
