'use client';

import { useEffect } from 'react';
import type { Locale } from '@/data/site';

export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  return null;
}
