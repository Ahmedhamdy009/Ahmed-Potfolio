/* ==========================================================================
   AH-CRO-V5 — NATIVE INTERACTIVE ENHANCEMENT LAYER FOR AHMEDHAMDY09.ME
   1. Bulletproof Elementor Hero Counter Animator (Never Stuck at 0!)
   2. Client-Side Instant Elementor Loop Grid Category Filter
   3. Static-Ready Contact Form -> Instant WhatsApp + Email Brief
   4. 1-Click Package & Service Pre-Fill Wiring to #contact
   5. Multi-Device Quick-Preview Modal on All 7 Real Project Cards
   6. Animated Lighthouse Rings + Scroll Progress + Floating Consultation Dock
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar' || location.pathname.startsWith('/ar');
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // 1. Bulletproof Elementor Counter Animator (fixes 0+ stuck counter on static hosting)
  function animateElementorCounters() {
    document.querySelectorAll('.elementor-counter-number[data-to-value]').forEach(function (el) {
      const target = Number(el.getAttribute('data-to-value'));
      if (isNaN(target) || target <= 0) return;
      const cur = Number((el.textContent || '').replace(/[^\d.]/g, ''));
      if (cur >= target) return;
      const dur = 1100;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  setTimeout(animateElementorCounters, 350);

  // 2. Scroll Progress Bar + Smart Floating Consultation Dock
  const progressBar = document.querySelector('.ahv4-progress');
  const dock = document.querySelector('.ahv4-dock');
  const heroEl = document.getElementById('hero');
  const contactEl = document.getElementById('contact');

  function onScroll() {
    const doc = document.documentElement;
    const maxS = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = Math.min(100, Math.max(0, (window.scrollY / maxS) * 100)).toFixed(1) + '%';
    }
    if (dock && heroEl) {
      const heroPassed = heroEl.getBoundingClientRect().bottom < 60;
      const contactVisible = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight - 80 : false;
      dock.classList.toggle('is-visible', heroPassed && !contactVisible);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Client-Side Instant Elementor Loop Grid Filter
  const filterBtns = document.querySelectorAll('#projects .e-filter-item, .e-filter .e-filter-item');
  const loopItems = document.querySelectorAll('.e-loop-item');
  if (filterBtns.length && loopItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const f = btn.getAttribute('data-filter') || '__all';
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        loopItems.forEach(function (item) {
          if (f === '__all') {
            item.classList.remove('ahv4-hidden');
          } else {
            item.classList.toggle('ahv4-hidden', !item.classList.contains('project-category-' + f));
          }
        });
      }, true);
    });
  }

  // Helper: pre-fill existing Elementor #contact form message and scroll cleanly
  function prefillContact(messageText) {
    const msgField = document.querySelector('#contact textarea, #form-field-message');
    if (msgField) {
      msgField.value = messageText;
      msgField.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { if (msgField) msgField.focus(); }, 520);
    }
  }

  // 4. Wire 1-Click Package & Free Audit Buttons to #contact
  document.querySelectorAll('[data-ahv5-prefill]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      prefillContact(btn.getAttribute('data-ahv5-prefill') || '');
    });
  });

  // 5. Enhance Existing 8 Service Cards with 1-Click "Request This Service" Pill
  const servicesSec = document.getElementById('services');
  if (servicesSec) {
    servicesSec.querySelectorAll('h3').forEach(function (h3) {
      const title = (h3.textContent || '').trim();
      if (!title || title.length < 4) return;
      const card = h3.closest('.e-con-full, .e-con');
      if (!card || card.querySelector('.ahv4-svc-cta')) return;
      const link = document.createElement('a');
      link.href = '#contact';
      link.className = 'ahv4-svc-cta';
      link.innerHTML = isRTL ? 'اطلب هذه الخدمة ←' : 'Request This Service →';
      link.addEventListener('click', function (ev) {
        ev.preventDefault();
        prefillContact(isRTL
          ? `مرحباً أحمد، أرغب في الاستفسار عن خدمة: ${title}\n`
          : `Hello Ahmed, I would like to inquire about: ${title}\n`);
      });
      card.appendChild(link);
    });
  }

  // 6. Static-Ready Contact Form Handler -> Instant WhatsApp + Email Dispatch
  document.querySelectorAll('#contact form.elementor-form, form.elementor-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      const name = (form.querySelector('input[type="text"], #form-field-name')?.value || '').trim();
      const email = (form.querySelector('input[type="email"], #form-field-email')?.value || '').trim();
      const phone = (form.querySelector('input[type="tel"], #form-field-phone, input[name*="phone"], input[name*="tel"]')?.value || '').trim();
      const msg = (form.querySelector('textarea')?.value || '').trim();

      const lines = isRTL
        ? [
            'مرحباً أحمد، أرسلت لك تفاصيل مشروعي من خلال موقعك الشخصي:',
            name ? `• الاسم: ${name}` : null,
            email ? `• البريد: ${email}` : null,
            phone ? `• الهاتف / واتساب: ${phone}` : null,
            msg ? `• تفاصيل المشروع:\n${msg}` : null
          ].filter(Boolean)
        : [
            'Hello Ahmed, I submitted a project inquiry from your portfolio:',
            name ? `• Name: ${name}` : null,
            email ? `• Email: ${email}` : null,
            phone ? `• Phone / WhatsApp: ${phone}` : null,
            msg ? `• Project Details:\n${msg}` : null
          ].filter(Boolean);

      const fullText = lines.join('\n');
      const waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(fullText);
      const mailHref = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(isRTL ? 'طلب مشروع جديد من الموقع' : 'New Project Inquiry') + '&body=' + encodeURIComponent(fullText);

      let toast = form.parentElement.querySelector('.ahv4-form-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'ahv4-form-toast';
        form.parentElement.appendChild(toast);
      }
      toast.innerHTML = isRTL
        ? `<span>✓ تم تجهيز ملخص مشروعك بنجاح!</span><div style="display:flex;gap:8px;flex-wrap:wrap;"><a class="ahv4-btn ahv4-btn--wa ahv4-btn--sm" target="_blank" rel="noopener" href="${waHref}">فتح واتساب الآن ↗</a><a class="ahv4-btn ahv4-btn--ghost ahv4-btn--sm" href="${mailHref}">إرسال بالبريد</a></div>`
        : `<span>✓ Your project brief is ready!</span><div style="display:flex;gap:8px;flex-wrap:wrap;"><a class="ahv4-btn ahv4-btn--wa ahv4-btn--sm" target="_blank" rel="noopener" href="${waHref}">Open WhatsApp Now ↗</a><a class="ahv4-btn ahv4-btn--ghost ahv4-btn--sm" href="${mailHref}">Send via Email</a></div>`;

      window.open(waHref, '_blank', 'noopener,noreferrer');
    }, true);
  });

  // 7. Attach Multi-Device Quick-Preview Modal to All 7 Existing Project Cards
  const PROJECTS_META = window.AHV4_PROJECTS || [];
  const modal = document.getElementById('ahv4-modal');
  if (modal && PROJECTS_META.length && loopItems.length) {
    loopItems.forEach(function (item) {
      const text = (item.textContent || '').toLowerCase();
      const matched = PROJECTS_META.find(function (pm) {
        return pm.matchKeys.some(function (k) { return text.includes(k.toLowerCase()); });
      });
      if (!matched || item.querySelector('.ahv4-quick-btn')) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ahv4-quick-btn';
      btn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> ' + (isRTL ? 'معاينة الشاشات' : 'Quick Preview');
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openProjectModal(matched);
      });
      item.appendChild(btn);
    });
  }

  function openProjectModal(p) {
    const mTitle = document.getElementById('ahv4-m-title');
    const mBadge = document.getElementById('ahv4-m-badge');
    const mTabs = document.getElementById('ahv4-m-tabs');
    const mImg = document.getElementById('ahv4-m-img');
    const mCh = document.getElementById('ahv4-m-ch');
    const mSo = document.getElementById('ahv4-m-so');
    const mRe = document.getElementById('ahv4-m-re');
    const mLive = document.getElementById('ahv4-m-live');
    const mSim = document.getElementById('ahv4-m-sim');

    if (mTitle) mTitle.textContent = p.title;
    if (mBadge) mBadge.textContent = p.badge;
    if (mCh) mCh.textContent = p.challenge;
    if (mSo) mSo.textContent = p.solution;
    if (mRe) mRe.textContent = p.result;
    if (mLive) mLive.href = p.live;
    if (mSim) {
      mSim.onclick = function (ev) {
        ev.preventDefault();
        closeModal();
        prefillContact(isRTL ? `مرحباً أحمد، أرغب في بناء مشروع بمستوى مشابه لمشروع: ${p.title}` : `Hello Ahmed, I would like to build a website similar to: ${p.title}`);
      };
    }

    if (mImg && p.gallery.length) mImg.src = p.gallery[0].src;
    if (mTabs) {
      mTabs.innerHTML = p.gallery.map(function (g, idx) {
        return `<button type="button" class="ahv4-chip${idx === 0 ? ' is-active' : ''}" data-src="${g.src}">${g.label}</button>`;
      }).join('');
      mTabs.querySelectorAll('button').forEach(function (tb) {
        tb.addEventListener('click', function () {
          mTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-active', x === tb); });
          if (mImg) mImg.src = tb.getAttribute('data-src');
        });
      });
    }
    modal.classList.add('is-open');
  }

  function closeModal() { if (modal) modal.classList.remove('is-open'); }
  const mClose = document.getElementById('ahv4-m-close');
  if (mClose) mClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // 8. Animate Lighthouse Rings on Scroll
  const rings = document.querySelectorAll('.ahv4-ring');
  if (rings.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-go'); io.unobserve(e.target); }
      });
    }, { threshold: 0.25 });
    rings.forEach(function (r) { io.observe(r); });
  } else {
    rings.forEach(function (r) { r.classList.add('is-go'); });
  }
})();
