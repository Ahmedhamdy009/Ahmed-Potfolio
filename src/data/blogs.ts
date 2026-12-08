import blogContent from './blog-content.json';
import type { Locale } from './site';

export interface BlogArticle {
  slug: string;
  altSlug: string;
  img: string;
  tag: string;
  readTime: string;
  title: string;
  desc: string;
  bodyHtml: string;
}

export const BLOGS: Record<Locale, BlogArticle[]> = blogContent as Record<Locale, BlogArticle[]>;

export function getBlogPath(article: BlogArticle, locale: Locale): string {
  return locale === 'ar' ? `/ar/blog/${article.slug}/` : `/blog/${article.slug}/`;
}
