'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Project, ProjectsData } from '@/types/project';
import projectsData from '@/data/projects.json';

const projects: Project[] = projectsData.projects;

export default function Design() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const router = useRouter();

  const handleProjectClick = (project: Project) => {
    const projectSlug = project.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/\s+/g, '-');
    router.push(`/design/${projectSlug}`);
  };

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--background)' }}>
      {/* Header */}
      <div className="w-full px-4 py-4 flex justify-between items-center" style={{ backgroundColor: 'var(--background)' }}>
        {/* Logo */}
        <a href="/" className="block">
          <div className="relative w-40 h-16">
            <Image
              src="/images/yeyelogo.svg"
              alt="Yé-Yé Logo"
              fill
              className="object-contain"
            />
          </div>
        </a>

        {/* Navigation */}
        <div className="flex space-x-8">
          <a 
            href="/design" 
            className="font-inter text-3xl font-medium nav-button"
          >
            design
          </a>
          <a 
            href="/art" 
            className="font-inter text-3xl font-medium nav-button"
          >
            art
          </a>
          <a 
            href="/shop" 
            className="font-inter text-3xl font-medium nav-button"
          >
            shop
          </a>
          <a 
            href="/contact" 
            className="font-inter text-3xl font-medium nav-button"
          >
            contact
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12">
        {/* Projects Grid */}
        <div className="space-y-16">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`transition-all duration-500 ease-in-out cursor-pointer ${
                hoveredProject === project.id ? 'p-12' : 'p-4'
              }`}
              style={{
                backgroundColor: hoveredProject === project.id ? '#73168C' : 'transparent',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project)}
            >
              <div className="flex justify-between items-center">
                <h2 
                  className="text-6xl font-bold font-inter transition-all duration-500 ease-in-out"
                  style={{ 
                    color: hoveredProject === project.id ? 'white' : '#73168C',
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    transition: 'color 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {project.title}
                </h2>
                
                {/* Category or Preview Images */}
                <div className="flex items-center space-x-2">
                  {hoveredProject === project.id ? (
                    <div className="flex space-x-2 transition-all duration-500 ease-in-out">
                      {project.previewImages.map((image, index) => (
                        <div 
                          key={index} 
                          className="w-16 h-16 border-2 border-white rounded-lg overflow-hidden shadow-lg transition-all duration-500 ease-in-out"
                          style={{
                            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                            animationDelay: `${index * 0.1}s`
                          }}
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
                    <span 
                      className="text-xl font-inter transition-all duration-500 ease-in-out"
                      style={{ 
                        color: '#73168C',
                        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    >
                      {project.category}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
