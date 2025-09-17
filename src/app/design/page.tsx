'use client';

import Image from 'next/image';
import { useState } from 'react';

// Sample project data - you can replace these with your actual projects
const projects = [
  {
    id: 1,
    title: "TOMÁS MATEUS",
    category: "website design",
    image: "/images/tomas-mateus-preview.jpg", // Replace with actual image
    description: "A modern website design for a creative professional"
  },
  {
    id: 2,
    title: "BLOOM HIVE",
    category: "brand identity",
    image: "/images/bloom-hive-preview.jpg", // Replace with actual image
    description: "Complete brand identity system for a creative agency"
  },
  {
    id: 3,
    title: "LJOYN",
    category: "brand identity",
    image: "/images/ljoyn-preview.jpg", // Replace with actual image
    description: "Brand identity and visual system for a lifestyle brand"
  },
  {
    id: 4,
    title: "PERIFERIAS",
    category: "editorial design",
    image: "/images/periferias-preview.jpg", // Replace with actual image
    description: "Editorial design and publication layout"
  }
];

export default function Design() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#f5f3ed' }}>
      {/* Header */}
      <div className="w-full bg-gray-900 px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="relative w-32 h-8">
          <Image
            src="/images/yeyelogo.svg"
            alt="Yé-Yé Logo"
            fill
            className="object-contain"
          />
        </div>

        {/* Navigation */}
        <div className="flex space-x-8">
          <a 
            href="/design" 
            className="font-inter text-lg font-medium"
            style={{ color: '#4dd0e1' }}
          >
            design
          </a>
          <a 
            href="/art" 
            className="font-inter text-lg font-medium"
            style={{ color: '#6a1b9a' }}
          >
            art
          </a>
          <a 
            href="/shop" 
            className="font-inter text-lg font-medium"
            style={{ color: '#6a1b9a' }}
          >
            shop
          </a>
          <a 
            href="/contact" 
            className="font-inter text-lg font-medium"
            style={{ color: '#6a1b9a' }}
          >
            contact
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-12">
        {/* Featured Project Banner */}
        <div 
          className="w-full mb-16 p-12 flex items-center justify-between"
          style={{ backgroundColor: '#6a1b9a' }}
        >
          <h1 
            className="text-8xl font-bold text-white font-inter"
            style={{ fontSize: 'clamp(4rem, 12vw, 8rem)' }}
          >
            PERIFERIAS
          </h1>
          
          {/* Image Previews */}
          <div className="flex space-x-4">
            <div className="w-32 h-32 border-2 border-white shadow-lg bg-white p-2">
              <div className="w-full h-full bg-pink-200 flex items-center justify-center text-gray-600 text-sm">
                Preview 1
              </div>
            </div>
            <div className="w-32 h-32 border-2 border-white shadow-lg bg-white p-2">
              <div className="w-full h-full bg-pink-200 flex items-center justify-center text-gray-600 text-sm">
                Preview 2
              </div>
            </div>
            <div className="w-32 h-32 border-2 border-white shadow-lg bg-white p-2">
              <div className="w-full h-full bg-pink-200 flex items-center justify-center text-gray-600 text-sm">
                Preview 3
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-16">
          {projects.map((project) => (
            <div key={project.id} className="relative group">
              <div className="flex justify-between items-center">
                <h2 
                  className="text-6xl font-bold font-inter"
                  style={{ 
                    color: '#6a1b9a',
                    fontSize: 'clamp(3rem, 8vw, 6rem)'
                  }}
                >
                  {project.title}
                </h2>
                <span 
                  className="text-xl font-inter"
                  style={{ color: '#6a1b9a' }}
                >
                  {project.category}
                </span>
              </div>

              {/* Hover Preview */}
              <div 
                className={`absolute top-0 left-0 w-full h-full transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                } pointer-events-none z-10`}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="bg-white p-8 shadow-2xl rounded-lg border-2 border-gray-200">
                  <div className="w-full h-64 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-500">Project Preview Image</span>
                  </div>
                  <p className="text-gray-700 text-lg">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
