'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export interface ProjectDetails {
  title: string;
  client: string;
  service: string;
  date: string;
  description: string;
  images: {
    src: string;
    alt: string;
    text?: string;
  }[];
}

export function ProjectDetailContent({ project }: { project: ProjectDetails }) {
  const imageScrollerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [displayedImage, setDisplayedImage] = useState(0);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    const scroller = imageScrollerRef.current;
    if (!scroller) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSlides = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            if (!a.rootBounds) return 0;
            const center = a.rootBounds.top + a.rootBounds.height / 2;
            return (
              Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - center) -
              Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - center)
            );
          });

        const current = visibleSlides[0]?.target;
        const index = current ? Number(current.getAttribute('data-image-index')) : NaN;
        if (Number.isInteger(index)) setActiveImage(index);
      },
      { root: scroller, rootMargin: '-35% 0px -35% 0px', threshold: 0 }
    );

    scroller.querySelectorAll('[data-image-index]').forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [project.images.length]);

  useEffect(() => {
    if (activeImage === displayedImage) return;

    setTextVisible(false);
    const timeout = window.setTimeout(() => {
      setDisplayedImage(activeImage);
      setTextVisible(true);
    }, 100);

    return () => window.clearTimeout(timeout);
  }, [activeImage, displayedImage]);

  const bodyText = project.images[displayedImage]?.text || project.description;

  return (
    <div className="flex flex-col md:h-[calc(100dvh_-_var(--site-header-height)_-_4.5rem)] md:flex-row">
      <aside className="flex w-full flex-col px-8 py-12 md:min-h-0 md:w-1/3">
        <div className="min-h-0 md:flex-1 md:overflow-y-auto">
          <h1
            className="mb-0 font-inter text-6xl font-bold"
            style={{ color: '#73168C', fontSize: 'clamp(2.1rem, 5.6vw, 4.2rem)' }}
          >
            {project.title}
          </h1>
          <p
            aria-live="polite"
            className={`mb-0 mt-8 font-inter text-lg leading-relaxed text-justify transition-opacity duration-150 ${textVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ color: '#73168C' }}
          >
            {bodyText}
          </p>
        </div>
        <div className="mt-8 shrink-0 space-y-1">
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
      </aside>

      <div ref={imageScrollerRef} className="w-full md:w-2/3 md:overflow-y-auto">
        <div className="space-y-8 p-8">
          {project.images.map((image, index) => (
            <div key={image.src} className="w-full" data-image-index={index}>
              <div className="overflow-hidden rounded-lg border-2 border-white bg-gray-200 shadow-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
