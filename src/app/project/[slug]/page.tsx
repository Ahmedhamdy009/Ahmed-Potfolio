import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyView } from '@/components/CaseStudyView';
import { PROJECTS } from '@/data/projects';
import { SITE } from '@/data/site';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.enSlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.enSlug === slug);
  if (!project) return {};
  return {
    title: `${project.en.title} — Ahmed Hamdy`,
    description: project.en.summary,
    openGraph: {
      title: `${project.en.title} — Ahmed Hamdy`,
      description: project.en.summary,
      images: [{ url: project.cover }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.en.title} — Ahmed Hamdy`,
      description: project.en.summary,
      images: [project.cover],
    },
    alternates: {
      canonical: `${SITE.url}/project/${project.enSlug}/`,
      languages: {
        en: `${SITE.url}/project/${project.enSlug}/`,
        ar: `${SITE.url}/ar/project/${project.arSlug}/`,
      },
    },
  };
}

export default async function EnCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.enSlug === slug);
  if (!project) notFound();
  return <CaseStudyView project={project} locale="en" />;
}
