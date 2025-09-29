import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import projectContent from '@/data/project-content.json';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  // Get project content from the JSON file
  const project = projectContent.projects[slug as keyof typeof projectContent.projects];

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--background)' }}>
      {/* Header */}
      <div className="w-full px-4 py-4 flex justify-between items-center" style={{ backgroundColor: 'var(--background)' }}>
        {/* Logo */}
        <div className="relative w-40 h-16">
          <Image
            src="/images/yeyelogo.svg"
            alt="Yé-Yé Logo"
            fill
            className="object-contain"
          />
        </div>

        {/* Navigation */}
        <div className="flex space-x-8">
          <Link 
            href="/design" 
            className="font-inter text-3xl font-medium nav-button"
          >
            design
          </Link>
          <Link 
            href="/art" 
            className="font-inter text-3xl font-medium nav-button"
          >
            art
          </Link>
          <Link 
            href="/shop" 
            className="font-inter text-3xl font-medium nav-button"
          >
            shop
          </Link>
          <Link 
            href="/contact" 
            className="font-inter text-3xl font-medium nav-button"
          >
            contact
          </Link>
        </div>
      </div>

      {/* Project Content */}
      <div className="flex flex-col md:flex-row md:h-screen">
        {/* Left Column - Text Content (1/3 width) */}
        <div className="w-full md:w-1/3 px-8 py-12 flex flex-col">
          {/* Project Header */}
          <div className="mb-8">
            <h1 
              className="text-6xl font-bold font-inter mb-0"
              style={{ 
                color: '#73168C',
                fontSize: 'clamp(2.1rem, 5.6vw, 4.2rem)'
              }}
            >
              {project.title}
            </h1>
            <p className="font-inter text-lg leading-relaxed mt-4 mb-0 text-justify" style={{ color: '#73168C' }}>
              {project.description}
            </p>
            <div className="space-y-1 mt-4">
              {project.client && (
                <p className="font-inter text-lg" style={{ color: '#73168C' }}>
                  Client: {project.client}
                </p>
              )}
              {project.service && (
                <p className="font-inter text-lg" style={{ color: '#73168C' }}>
                  Service: {project.service}
                </p>
              )}
              {project.date && (
                <p className="font-inter text-lg" style={{ color: '#73168C' }}>
                  Date: {project.date}
                </p>
              )}
            </div>
          </div>

          {/* Spacer to push content if needed */}
          <div className="flex-1" />
        </div>

        {/* Right Column - Scrollable Images (2/3 width) */}
        <div className="w-full md:w-2/3 md:overflow-y-auto">
          <div className="p-8 space-y-8">
            {project.images.map((image: { src: string; alt: string; caption?: string }, index: number) => (
              <div key={index} className="w-full">
                <div className="bg-gray-200 rounded-lg overflow-hidden border-2 border-white shadow-lg">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                {image.caption && (
                  <p className="text-sm text-gray-600 mt-2 text-center">{image.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
