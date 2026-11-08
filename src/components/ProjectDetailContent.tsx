'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale } from '@/lib/locale';
import { ScrollReveal } from '@/components/ScrollReveal';

export interface ProjectDetails {
  title: string;
  client: string;
  service: string;
  date: string;
  description: string;
  texts?: string[];
  imageRows?: number[][];
  translations?: Record<'en' | 'pt', { description: string; texts: string[] }>;
  images: {
    src: string;
    alt: string;
    text?: string;
    textIndex?: number;
  }[];
}

function getImageText(project: ProjectDetails, imageIndex: number) {
  const image = project.images[imageIndex];
  if (typeof image?.textIndex === 'number') {
    return project.texts?.[image.textIndex] || image.text || project.description;
  }

  return image?.text || project.description;
}

export function ProjectDetailContent({ project }: { project: ProjectDetails }) {
  const { locale } = useLocale();
  const translation = project.translations?.[locale];
  const localizedProject = useMemo(
    () => translation
      ? { ...project, description: translation.description, texts: translation.texts }
      : project,
    [project, translation]
  );
  const labels = locale === 'pt' ? { client: 'Cliente', service: 'Serviço', date: 'Data' } : { client: 'Client', service: 'Service', date: 'Date' };
  const imageScrollerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [displayedImage, setDisplayedImage] = useState(0);
  const [textPhase, setTextPhase] = useState<'visible' | 'exit'>('visible');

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
  }, [localizedProject]);

  useEffect(() => {
    const routeWheelToProjectImages = (event: WheelEvent) => {
      if (!window.matchMedia('(min-width: 768px)').matches || !imageScrollerRef.current) return;
      if (event.target instanceof Node && imageScrollerRef.current.contains(event.target)) return;
      if (event.deltaY === 0) return;

      event.preventDefault();
      const scroller = imageScrollerRef.current;
      if (!scroller) return;
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
      scroller.scrollBy({ top: event.deltaY * multiplier, behavior: 'auto' });
    };

    window.addEventListener('wheel', routeWheelToProjectImages, { capture: true, passive: false });
    return () => window.removeEventListener('wheel', routeWheelToProjectImages, true);
  }, []);

  useEffect(() => {
    if (activeImage === displayedImage) return;

    const currentText = getImageText(localizedProject, displayedImage);
    const nextText = getImageText(localizedProject, activeImage);

    if (currentText === nextText) {
      setDisplayedImage(activeImage);
      setTextPhase('visible');
      return;
    }

    setTextPhase('exit');
    const timeout = window.setTimeout(() => {
      setDisplayedImage(activeImage);
      setTextPhase('visible');
    }, 150);

    return () => window.clearTimeout(timeout);
  }, [activeImage, displayedImage, localizedProject]);

  const bodyText = getImageText(localizedProject, displayedImage);

  return (
    <>
      <ScrollReveal className="px-5 pb-6 pt-6 sm:px-8 md:hidden">
        <h1
          className="font-inter text-4xl font-bold leading-tight sm:text-5xl"
          style={{ color: '#180F2A' }}
        >
          {localizedProject.title.split('\n').map((line, index) => (
            <span className="block" key={`${line}-${index}`}>{line}</span>
          ))}
        </h1>
      </ScrollReveal>

      <div className="space-y-8 px-4 pb-8 sm:space-y-10 sm:px-8 md:hidden">
        {localizedProject.images.map((image, index) => (
          <ScrollReveal key={image.src} className="space-y-4" delay={Math.min((index % 4) * 70, 210)}>
            {(image.text || typeof image.textIndex === 'number' || (index === 0 && localizedProject.description)) && (
              <p className="font-inter text-base leading-relaxed text-left sm:text-lg" style={{ color: '#180F2A' }}>
                {getImageText(localizedProject, index)}
              </p>
            )}
            <div className="overflow-hidden rounded-lg bg-gray-200">
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={600}
                sizes="(min-width: 768px) 66vw, 100vw"
                quality={85}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>
        ))}

        <div className="space-y-1 border-t border-[#180F2A]/15 pt-5 font-inter text-base sm:text-lg" style={{ color: '#180F2A' }}>
          {localizedProject.client && <p><b>{labels.client}:</b> {localizedProject.client}</p>}
          {localizedProject.service && <p><b>{labels.service}:</b> {localizedProject.service}</p>}
          {localizedProject.date && <p><b>{labels.date}:</b> {localizedProject.date}</p>}
        </div>
      </div>

      <ScrollReveal className="hidden flex-col md:flex md:h-[calc(100dvh_-_var(--site-header-height)_-_4.5rem)] md:flex-row">
        <aside className="flex w-full flex-col px-5 py-8 sm:px-8 sm:py-12 md:min-h-0 md:w-1/3 md:pb-4">
          <div className="min-h-0 md:flex-1 md:overflow-y-auto">
            <h1
              className="mb-0 font-inter text-6xl font-bold"
              style={{ color: '#180F2A', fontSize: 'clamp(2.1rem, 5.6vw, 4.2rem)' }}
            >
              {localizedProject.title.split('\n').map((line, index) => (
                <span className="block" key={`${line}-${index}`}>{line}</span>
              ))}
            </h1>
            <p
              aria-live="polite"
              key={bodyText}
              className={`mb-0 mt-5 font-inter text-base leading-relaxed text-left sm:mt-8 sm:text-lg ${
                textPhase === 'exit'
                  ? 'opacity-0 transition-opacity duration-150'
                  : 'project-description-enter'
              }`}
              style={{ color: '#180F2A' }}
            >
              {bodyText}
            </p>
          </div>
          <div className="mt-8 shrink-0 space-y-1 md:mt-auto">
            {localizedProject.client && (
              <p className="font-inter text-base sm:text-lg" style={{ color: '#180F2A' }}>
                <b>{labels.client}:</b> {localizedProject.client}
              </p>
            )}
            {localizedProject.service && (
              <p className="font-inter text-base sm:text-lg" style={{ color: '#180F2A' }}>
                <b>{labels.service}:</b> {localizedProject.service}
              </p>
            )}
            {localizedProject.date && (
              <p className="font-inter text-base sm:text-lg" style={{ color: '#180F2A' }}>
                <b>{labels.date}:</b> {localizedProject.date}
              </p>
            )}
          </div>
        </aside>

        <div ref={imageScrollerRef} className="w-full md:w-2/3 md:overflow-y-auto">
          <div className="space-y-5 p-4 sm:space-y-8 sm:p-8">
            {(localizedProject.imageRows ?? localizedProject.images.map((_, index) => [index])).map((row, rowIndex) => (
              <ScrollReveal
                key={`row-${rowIndex}`}
                className="w-full"
                delay={Math.min((rowIndex % 3) * 70, 140)}
              >
              <div
                className="grid gap-3 sm:gap-5"
                style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
              >
                {row.map((index) => {
                  const image = localizedProject.images[index];
                  if (!image) return null;
                  return (
                    <div key={image.src} className="w-full" data-image-index={index}>
                      <div className="group overflow-hidden rounded-lg bg-gray-200">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={800}
                          height={600}
                          sizes={row.length === 1
                            ? '(min-width: 768px) 66vw, 100vw'
                            : row.length === 2
                              ? '(min-width: 768px) 33vw, 50vw'
                              : '(min-width: 768px) 22vw, 33vw'}
                          quality={85}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] motion-reduce:transform-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
