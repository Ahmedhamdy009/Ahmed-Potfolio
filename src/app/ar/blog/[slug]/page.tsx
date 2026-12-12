import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogArticleView } from '@/components/BlogArticleView';
import { BLOGS } from '@/data/blogs';
import { SITE } from '@/data/site';

export function generateStaticParams() {
  return BLOGS.ar.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOGS.ar.find((b) => b.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — أحمد حمدي`,
    description: article.desc,
    openGraph: {
      type: 'article',
      title: `${article.title} — أحمد حمدي`,
      description: article.desc,
      images: [{ url: article.img }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} — أحمد حمدي`,
      description: article.desc,
      images: [article.img],
    },
    alternates: {
      canonical: `${SITE.url}/ar/blog/${article.slug}/`,
      languages: {
        en: `${SITE.url}/blog/${article.altSlug}/`,
        ar: `${SITE.url}/ar/blog/${article.slug}/`,
      },
    },
  };
}

export default async function ArBlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = BLOGS.ar.find((b) => b.slug === slug);
  if (!article) notFound();
  return <BlogArticleView article={article} locale="ar" />;
}
