/* ==========================================================================
   AH-CRO-V4 — NATIVE INTERACTIVE ENHANCEMENT LAYER FOR AHMEDHAMDY09.ME
   1. Client-Side Instant Elementor Loop Filter (Zero WP AJAX Needed)
   2. Static-Ready Contact Form -> Instant WhatsApp + Email Dispatch
   3. Interactive Scope & Timeline Estimator
   4. 1-Click "Request This Service" Enhancement on Existing 8 Service Cards
   5. Multi-Device Quick-Preview Modal on Existing 7 Project Cards
   6. Animated Lighthouse Rings + Scroll Progress + Floating Conversion Dock
   ========================================================================== */
(function () {
  'use strict';

  const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar' || location.pathname.startsWith('/ar');
  const WA_NUMBER = '201553872075';
  const EMAIL_TO = 'contact@ahmedhamdy09.me';

  // 1. Scroll Progress Bar + Smart Floating Conversion Dock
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

  // 2. Client-Side Instant Elementor Loop Grid Filter (Works 100% on Static Vercel!)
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
            const match = item.classList.contains('project-category-' + f);
            item.classList.toggle('ahv4-hidden', !match);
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
      setTimeout(function () { if (msgField) msgField.focus(); }, 550);
    }
  }

  // 3. Enhance Existing 8 Service Cards with 1-Click "Request This Service" Pill
  const servicesSec = document.getElementById('services');
  if (servicesSec) {
    const serviceH3s = servicesSec.querySelectorAll('h3');
    serviceH3s.forEach(function (h3) {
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
        const txt = isRTL
          ? `مرحباً أحمد، أرغب في الاستفسار عن خدمة: ${title}\n`
          : `Hello Ahmed, I would like to inquire about: ${title}\n`;
        prefillContact(txt);
      });
      card.appendChild(link);
    });
  }

  // 4. Static-Ready Contact Form Handler (Intercepts dead /wp-admin/admin-ajax.php on Vercel!)
  const contactForms = document.querySelectorAll('#contact form.elementor-form, form.elementor-form');
  contactForms.forEach(function (form) {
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

  // 5. Interactive Website Scope & Delivery Estimator Engine
  const estSlider = document.getElementById('ahv4-pages');
  const estPagesVal = document.getElementById('ahv4-pages-val');
  const estTypeBtns = document.querySelectorAll('[data-ahv4-type]');
  const estLangBtns = document.querySelectorAll('[data-ahv4-lang]');
  const estAddonBtns = document.querySelectorAll('[data-ahv4-addon]');

  const estState = {
    type: 'wordpress',
    pages: 7,
    bilingual: false,
    addons: new Set(['seo', 'speed']),
    summary: ''
  };

  const EST_CFG = {
    wordpress: { min: 4, max: 6, en: 'Custom WordPress Website', ar: 'موقع ووردبريس مخصص', sEn: 'WordPress + ACF Pro + Clean CSS', sAr: 'ووردبريس + ACF Pro + كود نظيف' },
    woocommerce: { min: 7, max: 10, en: 'WooCommerce Online Store', ar: 'متجر WooCommerce متكامل', sEn: 'WooCommerce + AJAX Cart + 95+ Speed', sAr: 'ووكومرس + سلة AJAX + سرعة +95' },
    redesign: { min: 3, max: 5, en: 'Redesign & 95+ Speed Rescue', ar: 'تحديث وتسريع موقع (+95)', sEn: 'Modern UI/UX + Core Web Vitals 95+', sAr: 'واجهة حديثة + تسريع +95' },
    figma: { min: 3, max: 6, en: 'Figma to WordPress / Frontend', ar: 'تحويل Figma إلى موقع حي', sEn: 'Pixel-Perfect Responsive Build', sAr: 'تحويل دقيق Pixel-Perfect' }
  };

  function updateEstimator() {
    if (!estSlider) return;
    const cfg = EST_CFG[estState.type] || EST_CFG.wordpress;
    const p = Number(estSlider.value);
    estState.pages = p;
    if (estPagesVal) estPagesVal.textContent = p + (p >= 20 ? '+' : '');

    let dMin = cfg.min + Math.floor((p - 3) / 4);
    let dMax = cfg.max + Math.ceil((p - 3) / 3);
    if (estState.bilingual) { dMin += 2; dMax += 3; }
    if (estState.addons.has('design')) { dMin += 2; dMax += 3; }
    if (estState.addons.has('payments')) { dMin += 1; dMax += 2; }

    const elDays = document.getElementById('ahv4-out-days');
    const elStack = document.getElementById('ahv4-out-stack');
    const elLang = document.getElementById('ahv4-out-lang');
    const elList = document.getElementById('ahv4-out-list');

    if (elDays) elDays.textContent = isRTL ? `${dMin} – ${dMax} أيام` : `${dMin}–${dMax} Days`;
    if (elStack) elStack.textContent = isRTL ? cfg.sAr : cfg.sEn;
    if (elLang) elLang.textContent = estState.bilingual ? (isRTL ? 'عربي + إنجليزي' : 'Bilingual EN + AR') : (isRTL ? 'لغة واحدة' : 'Single Language');

    const checks = [isRTL ? `${cfg.ar} (${p} صفحات/قوالب)` : `${cfg.en} (${p} pages/templates)`];
    if (estState.bilingual) checks.push(isRTL ? 'دعم كامل للعربية RTL والإنجليزية LTR' : 'Full Bilingual EN/AR (RTL & LTR)');
    if (estState.addons.has('design')) checks.push(isRTL ? 'تصميم واجهات Figma مخصص قبل البرمجة' : 'Custom Figma UI/UX prototype before build');
    if (estState.addons.has('payments')) checks.push(isRTL ? 'ربط بوابات الدفع والشحن وتأكيد الطلبات' : 'Payment gateway & shipping setup');
    if (estState.addons.has('seo')) checks.push(isRTL ? 'تهيئة Technical SEO وبيانات Schema.org' : 'Technical SEO, Schema.org & semantic HTML');
    if (estState.addons.has('speed')) checks.push(isRTL ? 'ضبط Core Web Vitals لسرعة +95' : 'Core Web Vitals tuning for 95+ PageSpeed');
    checks.push(isRTL ? 'فيديو تدريبي مسجّل لإدارة الموقع بسهولة' : 'Recorded video walkthrough at handover');

    const chkSvg = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (elList) elList.innerHTML = checks.map(function (c) { return `<li>${chkSvg}<span>${c}</span></li>`; }).join('');

    estState.summary = isRTL
      ? `مرحباً أحمد، قمت بتحديد نطاق مشروعي عبر حاسبة الموقع:\n• النوع: ${cfg.ar}\n• عدد الصفحات التقريبي: ${p}\n• اللغات: ${estState.bilingual ? 'عربي + إنجليزي' : 'لغة واحدة'}\n• المدة التقديرية: ${dMin}-${dMax} أيام\n• المزايا المختارة: ${Array.from(estState.addons).join(', ')}`
      : `Hello Ahmed, I configured my project scope via your website estimator:\n• Type: ${cfg.en}\n• Approx. Pages: ${p}\n• Languages: ${estState.bilingual ? 'Bilingual EN + AR' : 'Single Language'}\n• Est. Delivery: ${dMin}-${dMax} days\n• Options: ${Array.from(estState.addons).join(', ')}`;

    const waDirect = document.getElementById('ahv4-est-wa');
    if (waDirect) waDirect.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(estState.summary);
  }

  estTypeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      estState.type = b.getAttribute('data-ahv4-type');
      estTypeBtns.forEach(function (x) { x.classList.toggle('is-active', x === b); });
      updateEstimator();
    });
  });
  if (estSlider) estSlider.addEventListener('input', updateEstimator);
  estLangBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      estState.bilingual = b.getAttribute('data-ahv4-lang') === 'bilingual';
      estLangBtns.forEach(function (x) { x.classList.toggle('is-active', x === b); });
      updateEstimator();
    });
  });
  estAddonBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      const k = b.getAttribute('data-ahv4-addon');
      if (estState.addons.has(k)) { estState.addons.delete(k); b.classList.remove('is-on'); }
      else { estState.addons.add(k); b.classList.add('is-on'); }
      updateEstimator();
    });
  });
  updateEstimator();

  const estPrefillBtn = document.getElementById('ahv4-est-prefill');
  if (estPrefillBtn) {
    estPrefillBtn.addEventListener('click', function (e) {
      e.preventDefault();
      prefillContact(estState.summary);
    });
  }

  // 6. Attach Multi-Device Quick-Preview Button to All 7 Existing Project Cards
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

  function closeModal() {
    if (modal) modal.classList.remove('is-open');
  }
  const mClose = document.getElementById('ahv4-m-close');
  if (mClose) mClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // 7. Animate Lighthouse Rings on Scroll
  const rings = document.querySelectorAll('.ahv4-ring');
  if (rings.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-go');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    rings.forEach(function (r) { io.observe(r); });
  } else {
    rings.forEach(function (r) { r.classList.add('is-go'); });
  }
})();
