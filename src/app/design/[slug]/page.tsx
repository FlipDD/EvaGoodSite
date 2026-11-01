import { notFound } from 'next/navigation';
import projectContent from '@/data/project-content.json';
import { HeaderNav } from '@/components/SiteNav';
import { ProjectDetailContent } from '@/components/ProjectDetailContent';
import type { ProjectDetails } from '@/components/ProjectDetailContent';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  // Get project content from the JSON file
  const project = projectContent.projects[slug as keyof typeof projectContent.projects] as
    | ProjectDetails
    | undefined;

  if (!project) {
    notFound();
  }

  return (
    <div
      className="relative h-screen overflow-y-auto pt-[var(--site-header-height)] md:overflow-hidden"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <HeaderNav />
      <ProjectDetailContent project={project} />
    </div>
  );
}
