import type { Locale } from './site';

export interface ProjectGalleryItem {
  labelEn: string;
  labelAr: string;
  src: string;
}

export interface ProjectCopy {
  shortName: string;
  categoryLabel: string;
  title: string;
  summary: string;
  outcome: string;
  challenge: string;
  solution: string;
  result: string;
  highlights: string[];
}

export interface Project {
  id: string;
  enSlug: string;
  arSlug: string;
  categories: ('woocommerce' | 'wordpress' | 'real-estate' | 'frontend')[];
  stack: string[];
  year: string;
  liveUrl: string;
  embeddable: boolean;
  cover: string;
  gallery: ProjectGalleryItem[];
  en: ProjectCopy;
  ar: ProjectCopy;
}

export const PROJECTS: Project[] = [
  {
    id: 'one-shop',
    enSlug: 'one-shop-omnichannel-woocommerce-fashion-tech-fragrance-store',
    arSlug: 'one-shop-ar',
    categories: ['woocommerce', 'wordpress', 'frontend'],
    stack: ['WooCommerce', 'WordPress', 'AJAX Cart', 'Custom CSS/JS', 'Core Web Vitals'],
    year: '2026',
    liveUrl: 'https://ecommercer-site.wasmer.app/',
    embeddable: true,
    cover: '/assets/images/one-shop-multi-device-cover.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/one-shop-multi-device-cover.webp' },
      { labelEn: 'Hero', labelAr: 'الواجهة الرئيسية', src: '/assets/images/one-shop-hero-section.webp' },
      { labelEn: 'Catalog', labelAr: 'الأقسام والمنتجات', src: '/assets/images/one-shop-products-section.webp' },
      { labelEn: 'Full Desktop', labelAr: 'سطح المكتب', src: '/assets/images/one-shop-desktop-full-showcase.webp' },
    ],
    en: {
      shortName: 'One-Shop',
      categoryLabel: 'WooCommerce · Flagship Store',
      title: 'One-Shop — Omnichannel WooCommerce Store',
      summary: 'Multi-category WooCommerce storefront spanning fashion, electronics, and fragrances with an instant AJAX side-cart, smart filtering, and verified 99/100 performance.',
      outcome: '99/100 PageSpeed · 0.9s Mobile Load · Zero-Reload AJAX Cart',
      challenge: 'Multi-category WooCommerce stores routinely degrade past 4 seconds on mobile and lose buyers during heavy full-page cart reloads.',
      solution: 'Architected a hierarchical catalog with curated collections, an instant slide-out AJAX cart, selective asset dequeuing, and WebP pipelines.',
      result: '99/100 Google PageSpeed, 0.9s mobile first paint, and a smooth two-tap checkout journey built for high conversion.',
      highlights: ['99/100 Lighthouse Performance', 'Instant AJAX Slide-Out Cart', 'Hierarchical Multi-Department Catalog', 'Live Order Tracking Flow'],
    },
    ar: {
      shortName: 'ون شوب',
      categoryLabel: 'ووكومرس · متجر متكامل',
      title: 'ون شوب — متجر ووكومرس متعدد الأقسام',
      summary: 'متجر إلكتروني متكامل للأزياء والإلكترونيات والعطور بقائمة أقسام هرمية، سلة جانبية فورية بدون إعادة تحميل، وسرعة موثقة 99/100.',
      outcome: 'أداء 99/100 · تحميل 0.9 ثانية · سلة جانبية فورية',
      challenge: 'المتاجر متعددة الأقسام على ووكومرس غالباً ما تعاني من بطء الجوال وثقل تحديث السلة مما يؤدي لفقدان الطلبات.',
      solution: 'هندسة كتالوج هرمي منظم مع سلة جانبية AJAX فورية وإلغاء تحميل الأصول غير الضرورية وضغط الصور بصيغة WebP.',
      result: 'تقييم سرعة 99/100 وزمن تحميل 0.9 ثانية وتجربة شراء سريعة وسلسة على الجوال وسطح المكتب.',
      highlights: ['تقييم أداء 99/100 على Lighthouse', 'سلة جانبية فورية بدون إعادة تحميل', 'هيكل أقسام هرمي متعدد الفئات', 'نظام تتبع مباشر للطلبات'],
    },
  },
  {
    id: 'aurelia-estates',
    enSlug: 'aurelia-estates-luxury-uae-real-estate-curated-residences-portal',
    arSlug: 'aurelia-estates-ar',
    categories: ['real-estate', 'wordpress'],
    stack: ['WordPress', 'ACF Pro', 'Multi-Currency JS', 'ROI Calculator', 'Custom Post Types'],
    year: '2026',
    liveUrl: 'https://real-estate2.wasmer.app/',
    embeddable: false,
    cover: '/assets/images/aurelia-estates-multi-device-showcase.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/aurelia-estates-multi-device-showcase.webp' },
      { labelEn: '3-Device', labelAr: 'عرض ثلاثي', src: '/assets/images/aurelia-estates-3devices-showcase.webp' },
      { labelEn: 'Catalog Search', labelAr: 'محرك البحث', src: '/assets/images/aurelia-estates-catalog-archive.webp' },
      { labelEn: 'Property Details', labelAr: 'تفاصيل العقار', src: '/assets/images/aurelia-estates-property-details.webp' },
    ],
    en: {
      shortName: 'Aurelia Estates',
      categoryLabel: 'Real Estate · Custom WordPress',
      title: 'Aurelia Estates — Luxury UAE Real Estate Portal',
      summary: 'Bespoke real estate portal showcasing 34 curated residences across Dubai and Abu Dhabi with live 4-currency pricing, district filtering, and an interactive financing calculator.',
      outcome: '34 Luxury Residences · Live 4-Currency Switcher · Interactive ROI Tool',
      challenge: 'International luxury property buyers expect instant currency clarity and financing projections before initiating a broker inquiry.',
      solution: 'Built a custom WordPress + ACF Pro architecture with structured Custom Post Types, live USD/AED/EUR/GBP conversion, and an ROI calculator.',
      result: 'Sub-second browsing across 34 curated residences with executive visual authority built to attract serious investor inquiries.',
      highlights: ['34 Curated UAE Residences', 'Live 4-Currency Switcher (USD/AED/EUR/GBP)', 'Interactive Financing & ROI Calculator', 'Emirate & District Search Filtering'],
    },
    ar: {
      shortName: 'أوريليا إستيتس',
      categoryLabel: 'عقارات · ووردبريس مخصص',
      title: 'أوريليا إستيتس — منصة العقارات الفاخرة بالإمارات',
      summary: 'منصة عقارية مخصصة تعرض 34 وحدة فاخرة في دبي وأبوظبي مع محول 4 عملات لحظي، بحث متقدم بالإمارة والحي، وحاسبة تمويل وعائد.',
      outcome: '34 وحدة فاخرة · محول 4 عملات فوري · حاسبة تمويل وعائد',
      challenge: 'يحتاج مشترو العقارات الفاخرة لمعرفة السعر بعملتهم وحساب التمويل والعائد بدقة قبل التواصل.',
      solution: 'تطوير بوابة ووردبريس مخصصة بحقول ACF Pro وأنواع محتوى مخصصة ومحول عملات لحظي وحاسبة تمويل تفاعلية.',
      result: 'تصفح فائق السرعة لـ 34 وحدة فاخرة بهوية راقية تعزز ثقة المستثمرين وترفع جودة الاستفسارات.',
      highlights: ['34 وحدة عقارية مختارة بالإمارات', 'محول عملات فوري (دولار/درهم/يورو/جنيه)', 'حاسبة تمويل وعائد استثماري تفاعلية', 'فلترة متقدمة حسب الإمارة والمنطقة'],
    },
  },
  {
    id: 'kronos-labs',
    enSlug: 'kronos-labs',
    arSlug: 'kronos-labs-ar',
    categories: ['woocommerce', 'wordpress'],
    stack: ['WooCommerce', 'WordPress', 'Dark Flagship UI', 'Spec Architecture'],
    year: '2026',
    liveUrl: 'https://ahmed-store.duckdns.org',
    embeddable: false,
    cover: '/assets/images/kronos-labs-multi-device-showcase.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/kronos-labs-multi-device-showcase.webp' },
      { labelEn: 'Full Desktop', labelAr: 'سطح المكتب', src: '/assets/images/kronos-labs-full-showcase.webp' },
      { labelEn: 'iPad Pro', labelAr: 'آيباد', src: '/assets/images/kronos-labs-ipad-pro-showcase.webp' },
      { labelEn: 'iPhone', labelAr: 'الجوال', src: '/assets/images/kronos-labs-iphone-12-pro-showcase.webp' },
    ],
    en: {
      shortName: 'Kronos Labs',
      categoryLabel: 'WooCommerce · Hardware Flagship',
      title: 'Kronos Labs — Pro Studio Audio Hardware Store',
      summary: 'High-contrast flagship WooCommerce storefront engineered for studio audio hardware, pairing scannable technical specifications with disciplined cart ergonomics.',
      outcome: 'Flagship Hardware UI · Scannable Spec Architecture · Fast Checkout',
      challenge: 'Pro audio buyers evaluate technical specs rigorously and immediately judge hardware quality by storefront precision.',
      solution: 'Engineered a dark-accented WooCommerce storefront featuring crisp specification grids, focused product staging, and frictionless checkout.',
      result: 'Authoritative hardware brand presence structured to convert high-ticket equipment orders.',
      highlights: ['High-Contrast Hardware UI', 'Structured Technical Spec Sheets', 'Responsive Across Desktop, iPad & Mobile', 'Streamlined WooCommerce Cart'],
    },
    ar: {
      shortName: 'كرونوس لابس',
      categoryLabel: 'ووكومرس · متجر أجهزة احترافية',
      title: 'كرونوس لابس — متجر عتاد الصوتيات الاحترافي',
      summary: 'متجر ووكومرس احترافي لمعدات الاستوديوهات والصوتيات يجمع بين الهوية عالية التباين وعرض المواصفات التقنية بوضوح تام.',
      outcome: 'واجهة فلاجشيب عالية الثقة · هيكلة دقيقة للمواصفات التقنية',
      challenge: 'مشترو الأجهزة الاحترافية يدققون في المواصفات ويتوقعون واجهة متجر تليق بقيمة المنتج.',
      solution: 'تطوير متجر ووكومرس عالي التباين يعرض المواصفات الفنية بجداول واضحة وتجربة تصفح وشراء سريعة.',
      result: 'حضور رقمي قوي يعزز ثقة العملاء في إتمام الطلبات عالية القيمة.',
      highlights: ['واجهة فلاجشيب عالية التباين', 'عرض منظم للمواصفات الهندسية', 'تجاوب دقيق على الكمبيوتر والآيباد والجوال', 'مسار سلة ودفع مبسّط وسريع'],
    },
  },
  {
    id: 'elysium-villas',
    enSlug: 'elysium-villas-off-market-luxury-real-estate-architectural-estates-showcase',
    arSlug: 'elysium-villas-ar',
    categories: ['real-estate', 'wordpress'],
    stack: ['WordPress', 'Editorial UI', 'Zero CLS', 'WebP Optimization'],
    year: '2026',
    liveUrl: 'https://elysium-villas.duckdns.org',
    embeddable: false,
    cover: '/assets/images/elysium-villas-multi-device-showcase.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/elysium-villas-multi-device-showcase.webp' },
      { labelEn: 'Full Showcase', labelAr: 'عرض كامل', src: '/assets/images/346362_6b11595c28977_1796299100.webp' },
      { labelEn: 'Estates Grid', labelAr: 'معرض الفيلات', src: '/assets/images/346362_6b11595eaad47_1796299102.webp' },
      { labelEn: 'Mobile View', labelAr: 'الجوال', src: '/assets/images/346362_6b1159609cb78_1796299104.webp' },
    ],
    en: {
      shortName: 'Elysium Villas',
      categoryLabel: 'Real Estate · Editorial',
      title: 'Elysium Villas — Off-Market Architectural Estates',
      summary: 'Quiet editorial WordPress showcase for off-market architectural villas, crafted for instant loading, zero layout shift, and private viewing requests.',
      outcome: 'Private Viewing Funnel · 0.00 CLS · Editorial Authority',
      challenge: 'Off-market luxury properties lose perceived exclusivity inside crowded directory templates.',
      solution: 'Crafted an uncluttered editorial experience letting high-resolution architectural imagery flow directly into private viewing CTAs.',
      result: 'Instant loading and refined visual positioning tailored for high-net-worth buyers.',
      highlights: ['Quiet Editorial Layout', 'Zero Cumulative Layout Shift (0.00 CLS)', 'Optimized Architectural Photography', 'Direct Private Viewing Flow'],
    },
    ar: {
      shortName: 'إليزيوم فيلاز',
      categoryLabel: 'عقارات · عرض تحريري فاخر',
      title: 'إليزيوم فيلاز — معرض الفيلات المعمارية الخاصة',
      summary: 'منصة عقارية فاخرة لعرض الفيلات المعمارية الخاصة بتصميم تحريري هادئ، سرعة تحميل لحظية، ومسار مباشر لحجز المعاينة الخاصة.',
      outcome: 'مسار حجز معاينة خاصة · استقرار بصري تام · هوية حصرية',
      challenge: 'الفيلات الخاصة تفقد قيمتها المدركة داخل قوالب القوائم العقارية المزدحمة.',
      solution: 'تصميم واجهة تحريرية هادئة تبرز الصور المعمارية وتقود الزائر بسلاسة لطلب المعاينة الخاصة.',
      result: 'أداء لحظي وحضور بصري فاخر يعزز ثقة العملاء الجادين.',
      highlights: ['تصميم تحريري هادئ وراقٍ', 'استقرار بصري كامل بدون قفز عناصر', 'تحسين متقدم للصور المعمارية عالية الدقة', 'مسار مباشر لحجز المعاينات'],
    },
  },
  {
    id: 'aglow-shop',
    enSlug: 'aglow-shop',
    arSlug: 'aglow-shop-ar',
    categories: ['woocommerce', 'frontend'],
    stack: ['WooCommerce', 'Mobile-First CSS', 'Frontend UX', 'Performance'],
    year: '2025',
    liveUrl: 'https://aglow-shop.wasmer.app/',
    embeddable: false,
    cover: '/assets/images/aglow-shop-multi-device-scaled.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/aglow-shop-multi-device-scaled.webp' },
      { labelEn: 'Desktop HD', labelAr: 'سطح المكتب', src: '/assets/images/aglow-shop-showcase-hd.webp' },
      { labelEn: 'iPad Pro', labelAr: 'آيباد', src: '/assets/images/aglow-shop-ipad-pro-showcase-scaled.webp' },
      { labelEn: 'iPhone', labelAr: 'الجوال', src: '/assets/images/aglow-shop-iphone-12-pro-showcase.webp' },
    ],
    en: {
      shortName: 'Aglow Shop',
      categoryLabel: 'WooCommerce · Fashion UX',
      title: 'Aglow Shop — Mobile-First Fashion Store',
      summary: 'Clean mobile-first WooCommerce fashion storefront designed for rapid category discovery, crisp product pages, and streamlined checkout.',
      outcome: 'Mobile-First UX · Fast Product Discovery · Clean Checkout',
      challenge: 'Mobile fashion shoppers bounce quickly when grids feel slow or checkout fields pile up.',
      solution: 'Built a lightweight responsive storefront prioritizing thumb-zone ergonomics, clear product hierarchy, and simplified checkout.',
      result: 'Crisp, fast mobile shopping experience engineered to increase completed orders.',
      highlights: ['Thumb-Zone Mobile Ergonomics', 'Clean Product Grid Architecture', 'Fast Category Switching', 'Simplified WooCommerce Checkout'],
    },
    ar: {
      shortName: 'متجر أجلو',
      categoryLabel: 'ووكومرس · أزياء',
      title: 'متجر أجلو — متجر أزياء ووكومرس للجوال أولاً',
      summary: 'متجر أزياء عصري مصمم لتجربة تسوق سريعة ومريحة على الجوال مع عرض واضح للمنتجات وخطوات دفع مبسطة.',
      outcome: 'تجربة جوال سريعة ومريحة · سلة ودفع مبسّط',
      challenge: 'متسوقو الأزياء على الجوال يغادرون فوراً عند وجود بطء أو ازدحام في صفحة المنتج.',
      solution: 'تطوير واجهة خفيفة متجاوبة تبرز الصور وتختصر خطوات الإضافة للسلة وإتمام الطلب.',
      result: 'تجربة تسوق سلسة وموثوقة ترفع معدل إتمام الطلبات.',
      highlights: ['تصميم مريح لاستخدام اليد الواحدة على الجوال', 'شبكة منتجات واضحة وسريعة', 'تصفح مرن للأقسام', 'خطوات دفع مختصرة وواضحة'],
    },
  },
  {
    id: 'realtor-portal',
    enSlug: 'real-estates',
    arSlug: 'real-estates-ar',
    categories: ['real-estate', 'wordpress'],
    stack: ['WordPress', 'Search & Filtering', 'SEO Architecture', 'Responsive UI'],
    year: '2025',
    liveUrl: 'https://real-estates.wasmer.app/',
    embeddable: true,
    cover: '/assets/images/realtor-portal-multi-device-scaled.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/realtor-portal-multi-device-scaled.webp' },
      { labelEn: 'Desktop HD', labelAr: 'سطح المكتب', src: '/assets/images/realtor-portal-showcase-hd.webp' },
      { labelEn: 'iPad Pro', labelAr: 'آيباد', src: '/assets/images/realtor-portal-ipad-pro-showcase-scaled.webp' },
      { labelEn: 'iPhone', labelAr: 'الجوال', src: '/assets/images/realtor-portal-iphone-12-pro-showcase.webp' },
    ],
    en: {
      shortName: 'Realtor Portal',
      categoryLabel: 'Real Estate · Discovery Directory',
      title: 'Realtor — Smart Property Discovery Portal',
      summary: 'Fast WordPress property directory for villas, apartments, and resorts with multi-criteria search filtering, structured listing cards, and direct agent inquiries.',
      outcome: 'Instant Multi-Filter Search · SEO-Structured Listings',
      challenge: 'Sluggish property directories frustrate buyers before they find a relevant unit.',
      solution: 'Engineered a fast WordPress search architecture with scannable property metadata and direct inquiry pathways.',
      result: 'Effortless property discovery optimized for mobile visitors and organic search.',
      highlights: ['Multi-Criteria Property Search', 'SEO-Structured Listing Schema', 'Clean Mobile Listing Cards', 'Direct Agent Contact Actions'],
    },
    ar: {
      shortName: 'ريلتور',
      categoryLabel: 'عقارات · محرك بحث عقاري',
      title: 'ريلتور — بوابة البحث العقاري الذكية',
      summary: 'منصة بحث وتصفية عقارية سريعة للفلل والشقق والمنتجعات مع بطاقات منظمة ومسار تواصل مباشر مع المستشار العقاري.',
      outcome: 'فلاتر بحث فورية · بنية عقارية مهيأة للـ SEO',
      challenge: 'المواقع العقارية البطيئة تجعل الباحث يغلق الصفحة قبل الوصول للعقار المناسب.',
      solution: 'تطوير واجهة بحث وفلترة سريعة على ووردبريس مع أزرار استفسار واضحة في كل عقار.',
      result: 'رحلة بحث سلسة تنقل الزائر بسرعة من التصفح إلى الاستفسار.',
      highlights: ['فلاتر بحث متعددة المعايير', 'بنية عقارية مهيأة لمحركات البحث', 'بطاقات عقارات واضحة على الجوال', 'تواصل مباشر مع المستشار العقاري'],
    },
  },
  {
    id: 'velvet-aurelia',
    enSlug: 'al-mathaq',
    arSlug: 'al-mathaq-ar',
    categories: ['frontend', 'wordpress'],
    stack: ['WordPress', 'Interactive Menu', 'Booking Flow', 'Frontend UI'],
    year: '2025',
    liveUrl: 'https://project-aiahmed001122.wasmer.app',
    embeddable: false,
    cover: '/assets/images/velvet-aurelia-multi-device-showcase.webp',
    gallery: [
      { labelEn: 'Overview', labelAr: 'نظرة عامة', src: '/assets/images/velvet-aurelia-multi-device-showcase.webp' },
      { labelEn: 'Full Desktop', labelAr: 'سطح المكتب', src: '/assets/images/velvet-aurelia-full-showcase.webp' },
      { labelEn: 'iPad Pro', labelAr: 'آيباد', src: '/assets/images/velvet-aurelia-ipad-pro-showcase.webp' },
      { labelEn: 'iPhone', labelAr: 'الجوال', src: '/assets/images/velvet-aurelia-iphone-12-pro-showcase.webp' },
    ],
    en: {
      shortName: 'Velvet Aurelia',
      categoryLabel: 'Hospitality · Interactive Web',
      title: 'Velvet Aurelia — Fine Dining & Roastery Platform',
      summary: 'Refined hospitality platform replacing static PDF menus with an interactive categorized menu and direct online table reservation experience.',
      outcome: 'Interactive Digital Menu · Direct Online Table Booking',
      challenge: 'Static PDF menus create friction on mobile and reduce spontaneous restaurant bookings.',
      solution: 'Built a responsive WordPress experience combining an interactive categorized menu with a clear direct reservation flow.',
      result: 'Elevated dining brand presence converting mobile visitors into confirmed table reservations.',
      highlights: ['Categorized Interactive Digital Menu', 'Direct Online Table Booking', 'Sensory Brand Typography', 'Fast Mobile Loading'],
    },
    ar: {
      shortName: 'فيلفيت أوريليا',
      categoryLabel: 'ضيافة · موقع تفاعلي',
      title: 'فيلفيت أوريليا — منصة مطعم ومقهى فاخر',
      summary: 'منصة ضيافة راقية تستبدل ملفات المنيو التقليدية بقائمة رقمية تفاعلية وحجز طاولات مباشر وسلس من الجوال.',
      outcome: 'منيو رقمي تفاعلي · حجز طاولات فوري من الجوال',
      challenge: 'ملفات المنيو التقليدية تصعّب التصفح وتقلل الحجوزات الفورية من الجوال.',
      solution: 'بناء منيو رقمي تفاعلي منظم مع مسار حجز طاولات متجاوب مع كل الشاشات.',
      result: 'تجربة ضيافة راقية تحوّل زوار الموقع إلى حجوزات مؤكدة.',
      highlights: ['قائمة طعام رقمية مصنفة وتفاعلية', 'نظام حجز طاولات مباشر أونلاين', 'هوية بصرية راقية للضيافة', 'تصفح سريع وسلس على الجوال'],
    },
  },
];

export function getProjectPath(p: Project, locale: Locale): string {
  return locale === 'ar' ? `/ar/project/${p.arSlug}/` : `/project/${p.enSlug}/`;
}
