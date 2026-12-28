'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale } from '@/lib/locale';
import { ScrollReveal } from '@/components/ScrollReveal';

export interface ProjectDetails {
  title: string;
  titleMobile?: string;
  titleDesktop?: string;
  client: string;
  service: string;
  date: string;
  sector?: string;
  credits?: string;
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

function getImageTextParagraphs(project: ProjectDetails, imageIndex: number) {
  const text = getImageText(project, imageIndex).replace(/\\n/g, '\n');
  const paragraphs: { text: string; blankLinesBefore: number }[] = [];
  const separator = /\r?\n+/g;
  let start = 0;
  let blankLinesBefore = 0;
  let match: RegExpExecArray | null;

  while ((match = separator.exec(text)) !== null) {
    const paragraph = text.slice(start, match.index).trim();
    if (paragraph) {
      paragraphs.push({ text: paragraph, blankLinesBefore });
    }
    blankLinesBefore = Math.max(0, match[0].match(/\r?\n/g)!.length - 1);
    start = match.index + match[0].length;
  }

  const finalParagraph = text.slice(start).trim();
  if (finalParagraph) {
    paragraphs.push({ text: finalParagraph, blankLinesBefore });
  }

  return paragraphs;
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
  const mobileTitle = localizedProject.titleMobile || localizedProject.title;
  const desktopTitle = localizedProject.titleDesktop || localizedProject.title;
  const metadataLabels = locale === 'pt'
    ? { date: 'Data', client: 'Cliente', service: 'Servi\u00e7o', sector: 'Setor', credits: 'Cr\u00e9ditos' }
    : { date: 'Date', client: 'Client', service: 'Service', sector: 'Sector', credits: 'Credits' };
  const metadataItems = [
    { label: metadataLabels.date, value: localizedProject.date },
    { label: metadataLabels.client, value: localizedProject.client },
    { label: metadataLabels.service, value: localizedProject.service },
    { label: metadataLabels.sector, value: localizedProject.sector },
    { label: metadataLabels.credits, value: localizedProject.credits },
  ].filter((item) => item.value?.trim());
  const imageScrollerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [displayedImage, setDisplayedImage] = useState(0);
  const [textPhase, setTextPhase] = useState<'visible' | 'exit'>('visible');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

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
      { root: null, rootMargin: '-35% 0px -35% 0px', threshold: 0 }
    );

    scroller.querySelectorAll('[data-image-index]').forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [localizedProject]);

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
  const bodyTextParagraphs = getImageTextParagraphs(localizedProject, displayedImage);

  return (
    <>
      <ScrollReveal className="px-4 pb-6 pt-6 sm:px-10 md:hidden">
        <h1
          className="font-inter text-4xl font-bold leading-[0.9] sm:text-5xl"
          style={{ color: '#180F2A' }}
        >
          {mobileTitle.split('\n').map((line, index) => (
            <span className="block" key={`${line}-${index}`}>{line}</span>
          ))}
        </h1>
      </ScrollReveal>

      <div className="space-y-8 px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:space-y-10 sm:px-10 sm:pb-[calc(6rem+env(safe-area-inset-bottom))] md:hidden">
        {localizedProject.images.map((image, index) => (
          <ScrollReveal key={image.src} className="space-y-6" delay={Math.min((index % 4) * 70, 210)}>
            {(image.text || typeof image.textIndex === 'number' || (index === 0 && localizedProject.description)) && (
              <div className="font-inter text-[0.85rem] leading-relaxed text-left sm:text-[0.95rem]" style={{ color: '#180F2A' }}>
                {getImageTextParagraphs(localizedProject, index).map((paragraph, paragraphIndex) => (
                  <p className="m-0" key={`${paragraphIndex}-${paragraph}`} style={{ marginTop: `${paragraph.blankLinesBefore * 0.75}rem` }}>{paragraph.text}</p>
                ))}
              </div>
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

        <div className="space-y-1 border-t border-[#180F2A]/15 pt-5 font-inter text-[0.8rem] sm:text-[0.9rem]" style={{ color: '#180F2A' }}>
          {metadataItems.map(({ label, value }) => <p key={label}><b>{label}:</b> {value}</p>)}
        </div>
      </div>

      <div className="hidden flex-col md:flex md:flex-row">
        <aside className="fixed left-0 right-auto top-[var(--site-header-height)] z-10 flex h-[calc(100dvh_-_var(--site-header-height))] w-1/3 flex-col bg-[#FBFFE3] px-5 py-8 sm:px-8 sm:py-12 md:pt-8 md:pr-12 md:pl-10">
          <div className="md:flex-1">
            <h1
              className="mb-0 font-inter text-6xl font-bold leading-[0.9]"
              style={{ color: '#180F2A', fontSize: 'clamp(2.1rem, 5.6vw, 4.2rem)' }}
            >
              {desktopTitle.split('\n').map((line, index) => (
                <span className="block" key={`${line}-${index}`}>{line}</span>
              ))}
            </h1>
            <div
              aria-live="polite"
              key={bodyText}
              className={`mt-5 font-inter text-[0.85rem] leading-relaxed text-left sm:mt-8 sm:text-[0.95rem] ${
                textPhase === 'exit'
                  ? 'opacity-0 transition-opacity duration-150'
                  : 'project-description-enter'
              }`}
              style={{ color: '#180F2A' }}
            >
              {bodyTextParagraphs.map((paragraph, paragraphIndex) => (
                <p className="m-0" key={`${paragraphIndex}-${paragraph}`} style={{ marginTop: `${paragraph.blankLinesBefore * 0.75}rem` }}>{paragraph.text}</p>
              ))}
            </div>
          </div>
          <div className="mt-8 shrink-0 space-y-1 md:mt-auto">
            {metadataItems.map(({ label, value }) => (
              <p key={label} className="font-inter text-[0.8rem] sm:text-[0.9rem]" style={{ color: '#180F2A' }}>
                <b>{label}:</b> {value}
              </p>
            ))}
          </div>
        </aside>

        <div ref={imageScrollerRef} className="w-full md:ml-[33.333333%] md:w-2/3">
          <div className="space-y-5 px-4 pt-4 pb-5 sm:space-y-8 sm:pl-8 sm:pr-10 sm:pt-8 sm:pb-8">
            {(localizedProject.imageRows ?? localizedProject.images.map((_, index) => [index])).map((row, rowIndex) => (
              <ScrollReveal
                key={`row-${rowIndex}`}
                className="w-full"
                delay={Math.min((rowIndex % 3) * 70, 140)}
              >
              <div
                className="grid gap-4 sm:gap-8"
                style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
              >
                {row.map((index) => {
                  const image = localizedProject.images[index];
                  if (!image) return null;
                  return (
                    <div key={image.src} className="w-full" data-image-index={index}>
                      <div className="overflow-hidden rounded-lg bg-gray-200">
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
                          className="h-auto w-full object-cover"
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
      </div>
    </>
  );
}
