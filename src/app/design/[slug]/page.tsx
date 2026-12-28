import { notFound } from 'next/navigation';
import projectContent from '@/data/project-content.json';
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
      data-project-page-scroll
      className="relative box-border h-dvh overflow-y-auto pt-[var(--site-header-height)] md:h-screen"
      style={{ backgroundColor: '#FBFFE3' }}
    >
      <ProjectDetailContent project={project} />
      <footer className="w-full bg-[#DDA2EC] px-4 py-2 text-center">
        <p className="font-manrope whitespace-nowrap text-xs leading-tight text-white">
          &copy; 2026 Y&eacute;-Y&eacute;. All rights reserved
        </p>
      </footer>
    </div>
  );
}
