export type Locale = 'en' | 'ar';

export const SITE = {
  url: 'https://www.ahmedhamdy09.me',
  email: 'contact@ahmedhamdy09.me',
  phoneDisplay: '+20 155 387 2075',
  whatsappBase: 'https://wa.me/201553872075',
  portrait: '/assets/images/about-portrait-1-1.webp',
  ogImage: '/assets/images/og-ahmed-hamdy-hero-v2.jpg',
  favicon: '/assets/images/favicon-150x150.webp',
  socials: [
    { name: 'GitHub', href: 'https://github.com/Ahmedhamdy009', handle: '@Ahmedhamdy009' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed-hamdy-b1620a392', handle: 'ahmed-hamdy' },
    { name: 'X', href: 'https://x.com/AhmedHa16224863', handle: '@AhmedHa16224863' },
    { name: 'Instagram', href: 'https://www.instagram.com/ahmed_hamdy_09', handle: '@ahmed_hamdy_09' },
    { name: 'Facebook', href: 'https://www.facebook.com/61565314121039', handle: 'Facebook' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@ahmed00118834', handle: '@ahmed00118834' },
  ],
} as const;

export const TECH_STACK = {
  en: [
    {
      group: 'WordPress & Commerce',
      items: ['Custom WordPress Themes', 'WooCommerce', 'Elementor Pro', 'ACF Pro & CPT', 'AJAX Cart & Checkout', 'Multi-Currency Systems'],
    },
    {
      group: 'Modern Frontend',
      items: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3 Grid', 'JavaScript (ES2024)', 'Figma to Pixel-Perfect'],
    },
    {
      group: 'Performance & SEO',
      items: ['Core Web Vitals 95+', 'Technical SEO & Schema', 'Bilingual EN / AR RTL', 'WebP & Asset Pipelines', 'Caching & Security', 'Clean Accessible DOM'],
    },
  ],
  ar: [
    {
      group: 'ووردبريس والتجارة الإلكترونية',
      items: ['قوالب ووردبريس مخصصة', 'ووكومرس WooCommerce', 'Elementor Pro', 'ACF Pro & CPT', 'سلة جانبية AJAX', 'أنظمة تعدد العملات'],
    },
    {
      group: 'هندسة الواجهات الحديثة',
      items: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3 Grid', 'JavaScript ES2024', 'تحويل Figma بدقة عالية'],
    },
    {
      group: 'الأداء والسيو التقني',
      items: ['Core Web Vitals 95+', 'Technical SEO & Schema', 'ثنائي اللغة EN / AR RTL', 'تحسين WebP والأصول', 'التخزين المؤقت والأمان', 'بنية نظيفة وسريعة'],
    },
  ],
} as const;

export const SERVICES = {
  en: [
    {
      key: 'wordpress',
      tag: 'Business & Portals',
      title: 'Custom WordPress Engineering',
      summary: 'Scalable company sites, real estate portals, and custom architectures engineered for speed and effortless admin control.',
      bullets: [
        'Bespoke WordPress architecture (EN, AR RTL, or Bilingual)',
        'Structured ACF Pro fields so your team edits safely',
        'Technical SEO, Schema.org JSON-LD & 95+ PageSpeed',
        'Clean semantic frontend with zero bloated dependencies',
      ],
      cta: 'Discuss a WordPress Build',
      featured: false,
    },
    {
      key: 'woocommerce',
      tag: 'Most Requested · E-Commerce',
      title: 'High-Converting WooCommerce Stores',
      summary: 'Sub-second online stores built to convert mobile shoppers cleanly with custom AJAX carts and zero plugin lag.',
      bullets: [
        'Verified 95–99/100 Google PageSpeed & sub-second loads',
        'Instant AJAX side-cart, smart filters & express checkout',
        'Payment gateways, shipping zones & live order tracking',
        'Mobile-first UX + 14-day post-launch technical support',
      ],
      cta: 'Build a WooCommerce Store',
      featured: true,
    },
    {
      key: 'redesign',
      tag: 'Modernization & Speed',
      title: 'Frontend Upgrade & Core Web Vitals',
      summary: 'Transform slow, dated WordPress sites into modern high-speed experiences while preserving 100% of existing SEO rankings.',
      bullets: [
        'Modern UI/UX refresh elevating immediate brand trust',
        'Core Web Vitals 95+ engineering & plugin bloat cleanup',
        'Figma-to-code conversion with pixel-level fidelity',
        'Full preservation of URLs, redirects & Google indexing',
      ],
      cta: 'Upgrade an Existing Site',
      featured: false,
    },
  ],
  ar: [
    {
      key: 'wordpress',
      tag: 'مواقع الشركات والمنصات',
      title: 'هندسة مواقع ووردبريس مخصصة',
      summary: 'مواقع شركات ومنصات عقارية وأعمال مبنية بهندسة نظيفة، سرعة عالية، وتحكم إداري سلس بدون تعقيد.',
      bullets: [
        'تطوير ووردبريس مخصص بالعربية أو الإنجليزية أو ثنائي اللغة',
        'هيكلة ACF Pro تتيح لفريقك تعديل المحتوى بأمان تام',
        'سيو تقني وبيانات Schema وسرعة تتجاوز 95 على PageSpeed',
        'كود واجهات أمامية نظيف وخالٍ من الإضافات الثقيلة',
      ],
      cta: 'ناقش مشروع ووردبريس',
      featured: false,
    },
    {
      key: 'woocommerce',
      tag: 'الأكثر طلباً · التجارة الإلكترونية',
      title: 'متاجر ووكومرس عالية التحويل',
      summary: 'متاجر إلكترونية فائقة السرعة مصممة لتحويل متسوقي الجوال إلى طلبات فعلية مع سلة جانبية فورية وتجربة دفع سلسة.',
      bullets: [
        'أداء موثق بين 95 و99 على PageSpeed وزمن تحميل تحت ثانية',
        'سلة جانبية AJAX فورية وفلاتر سريعة وإتمام طلب مبسّط',
        'ربط بوابات الدفع ومناطق الشحن وتتبع الطلبات',
        'تجربة جوال متقنة مع دعم تقني مجاني 14 يوماً بعد الإطلاق',
      ],
      cta: 'ابدأ متجر ووكومرس',
      featured: true,
    },
    {
      key: 'redesign',
      tag: 'تحديث وتسريع',
      title: 'تحديث الواجهات ومعالجة الأداء',
      summary: 'تحويل المواقع البطيئة أو القديمة إلى واجهات حديثة فائقة السرعة مع الحفاظ الكامل على ترتيبك وروابطك في جوجل.',
      bullets: [
        'إعادة تصميم حديثة ترفع الثقة والوضوح من أول نظرة',
        'رفع Core Web Vitals فوق 95 وإزالة الإضافات المسببة للبطء',
        'تحويل تصميمات Figma إلى كود حي بدقة متناهية',
        'الحفاظ الكامل على الروابط والأرشفة ونتائج البحث الحالية',
      ],
      cta: 'طوّر موقعك الحالي',
      featured: false,
    },
  ],
} as const;

export const PROCESS = {
  en: [
    { num: '01', title: 'Architecture & Scope', desc: 'Define goals, sitemap, data structure, and clear milestones before writing code.' },
    { num: '02', title: 'Interface & System', desc: 'Establish clean visual hierarchy, typography, and responsive breakpoints or convert Figma directly.' },
    { num: '03', title: 'Clean Engineering', desc: 'Develop lean WordPress, WooCommerce, or React/Next.js code with technical SEO built in.' },
    { num: '04', title: 'Verified Launch', desc: 'Deliver live PageSpeed proof, a recorded admin walkthrough, and 14 days of launch support.' },
  ],
  ar: [
    { num: '01', title: 'الهندسة وتحديد النطاق', desc: 'تحديد أهداف المشروع وهيكل الصفحات ونظام البيانات وخطة التسليم بوضوح قبل بدء البرمجة.' },
    { num: '02', title: 'الواجهة ونظام التصميم', desc: 'بناء تسلسل بصري واضح وتجاوب كامل لكل الشاشات أو تحويل ملف Figma بدقة عالية.' },
    { num: '03', title: 'التطوير النظيف', desc: 'كتابة كود ووردبريس أو ووكومرس أو React/Next.js خفيف وسريع مع تهيئة السيو التقني.' },
    { num: '04', title: 'الإطلاق الموثق', desc: 'فحص سرعة فعلي، فيديو شرح مخصص للوحة التحكم، ودعم تقني مباشر لمدة 14 يوماً.' },
  ],
} as const;

export const FAQS = {
  en: [
    {
      q: 'Are you available for full-time engineering roles as well as freelance projects?',
      a: 'Yes. I work with product companies and digital agencies on full-time or remote contracts, and take on select fixed-scope WordPress, WooCommerce, and Frontend builds.',
    },
    {
      q: 'Can clients edit text, images, and products easily after handover?',
      a: 'Completely. Every WordPress and WooCommerce project is structured with clean ACF Pro fields or disciplined Elementor Pro controls, accompanied by a personalized walkthrough video.',
    },
    {
      q: 'How do you consistently achieve 90–99/100 on Google PageSpeed?',
      a: 'Performance is engineered from line one — lean DOM structure, WebP media pipelines, selective script loading, clean caching, and zero bloated multi-purpose themes.',
    },
    {
      q: 'Can you convert existing Figma designs or upgrade a live site without losing SEO?',
      a: 'Yes to both. I translate Figma systems pixel-for-pixel and modernize existing sites while keeping all URLs, redirects, metadata, and Schema markup intact.',
    },
  ],
  ar: [
    {
      q: 'هل أنت متاح للانضمام للشركات بدوام كامل أو عن بُعد بجانب مشاريع العمل الحر؟',
      a: 'نعم. أنا متاح للعمل مع الشركات التقنية والوكالات بدوام كامل أو عن بُعد، بالإضافة إلى تنفيذ مشاريع مختارة في ووردبريس وووكومرس وتطوير الواجهات الأمامية.',
    },
    {
      q: 'هل يمكنني تعديل النصوص والصور والمنتجات بنفسي بسهولة بعد التسليم؟',
      a: 'نعم بالكامل. أعتمد على هيكلة ACF Pro المنظمة أو إعدادات Elementor Pro النظيفة لتعديل أي محتوى بسهولة دون التأثير على التصميم، مع فيديو شرح مسجل لموقعك.',
    },
    {
      q: 'كيف تحقق نتائج 90–99 على Google PageSpeed بشكل ثابت؟',
      a: 'السرعة تُبنى في الكود منذ البداية عبر تقليل تعقيد الـ DOM، تحويل الصور إلى WebP، تحميل السكربتات عند الحاجة فقط، وتجنب القوالب والإضافات الثقيلة.',
    },
    {
      q: 'هل يمكنك تحويل تصميم Figma جاهز أو تحديث موقع قائم دون التأثير على السيو؟',
      a: 'بالتأكيد. أحوّل تصميمات Figma بدقة متناهية، وعند تطوير موقع قائم أحافظ على كل الروابط والتحويلات والبيانات الوصفية وSchema دون أي فقدان في الترتيب.',
    },
  ],
} as const;
