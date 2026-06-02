'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Project } from '@/types/project';
import projectsData from '@/data/projects.json';

const projects: Project[] = projectsData.projects;

export function DesignSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const router = useRouter();

  const handleProjectClick = (project: Project) => {
    const projectSlug = project.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-');
    router.push(`/design/${projectSlug}`);
  };

  return (
    <section
      id="design"
      className="min-h-dvh snap-start snap-always flex flex-col justify-center py-16 pl-8 md:pl-56 pr-8"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="space-y-16">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`transition-all duration-500 ease-in-out cursor-pointer ${
              hoveredProject === project.id ? 'p-12' : 'p-4'
            }`}
            style={{
              backgroundColor: hoveredProject === project.id ? '#73168C' : 'transparent',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
            onClick={() => handleProjectClick(project)}
          >
            <div className="flex justify-between items-center gap-4">
              <h2
                className="font-bold font-inter transition-all duration-500 ease-in-out"
                style={{
                  color: hoveredProject === project.id ? 'white' : '#73168C',
                  fontSize: 'clamp(3rem, 8vw, 6rem)',
                  transition: 'color 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {project.title}
              </h2>

              <div className="flex items-center space-x-2 flex-shrink-0">
                {hoveredProject === project.id ? (
                  <div className="flex space-x-2">
                    {project.previewImages.map((image, index) => (
                      <div
                        key={index}
                        className="w-16 h-16 border-2 border-white rounded-lg overflow-hidden shadow-lg"
                      >
                        <Image
                          src={image}
                          alt={`${project.title} preview ${index + 1}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xl font-inter" style={{ color: '#73168C' }}>
                    {project.category}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
