import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyView } from '@/components/CaseStudyView';
import { PROJECTS } from '@/data/projects';
import { SITE } from '@/data/site';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.arSlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.arSlug === slug);
  if (!project) return {};
  return {
    title: `${project.ar.title} — أحمد حمدي`,
    description: project.ar.summary,
    openGraph: {
      title: `${project.ar.title} — أحمد حمدي`,
      description: project.ar.summary,
      images: [{ url: project.cover }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.ar.title} — أحمد حمدي`,
      description: project.ar.summary,
      images: [project.cover],
    },
    alternates: {
      canonical: `${SITE.url}/ar/project/${project.arSlug}/`,
      languages: {
        en: `${SITE.url}/project/${project.enSlug}/`,
        ar: `${SITE.url}/ar/project/${project.arSlug}/`,
      },
    },
  };
}

export default async function ArCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.arSlug === slug);
  if (!project) notFound();
  return <CaseStudyView project={project} locale="ar" />;
}
