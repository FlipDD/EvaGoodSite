'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { ArtPiece } from '@/types/art';
import artData from '@/data/art.json';
import { useLocale } from '@/lib/locale';
import { ScrollReveal } from '@/components/ScrollReveal';

const artPieces: ArtPiece[] = artData.pieces;

function getArtLoopWidth(container: HTMLElement) {
  const loopStart = container.querySelector<HTMLElement>('[data-loop-start]');
  if (!loopStart) return 0;
  return loopStart.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft;
}

function normalizeArtLoopPosition(position: number, loopWidth: number) {
  if (loopWidth <= 0) return position;
  return ((position % loopWidth) + loopWidth) % loopWidth;
}

export function ArtSection() {
  const { locale } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const touchDirectionRef = useRef<'horizontal' | 'vertical' | null>(null);
  const scrollLeftRef = useRef(0);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const autoScrollTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const isAutoScrollingRef = useRef(false);
  const isSliderOpenRef = useRef(false);
  const [activeSlide, setActiveSlide] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOffset, setZoomOffset] = useState({ x: 0, y: 0 });
  const zoomScaleRef = useRef(1);
  const isPinchingRef = useRef(false);
  const pinchStartDistanceRef = useRef(0);
  const pinchStartScaleRef = useRef(1);
  const lastTapTimeRef = useRef(0);
  const panStartRef = useRef<{ x: number; y: number; offsetX: number; offsetY: number } | null>(null);
  const sliderImageRef = useRef<HTMLImageElement>(null);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    isAutoScrollingRef.current = false;
  }, []);

  const startAutoScroll = useCallback(() => {
    if (
      !isVisibleRef.current ||
      isDraggingRef.current ||
      isSliderOpenRef.current ||
      isAutoScrollingRef.current
    ) {
      return;
    }

    isAutoScrollingRef.current = true;
    const autoScroll = () => {
      if (
        !scrollContainerRef.current ||
        !isVisibleRef.current ||
        isDraggingRef.current
      ) {
        isAutoScrollingRef.current = false;
        return;
      }

      const container = scrollContainerRef.current;
      const loopWidth = getArtLoopWidth(container);
      container.scrollLeft = normalizeArtLoopPosition(container.scrollLeft + 0.5, loopWidth);
      animationFrameRef.current = requestAnimationFrame(autoScroll);
    };

    animationFrameRef.current = requestAnimationFrame(autoScroll);
  }, []);

  const resetAutoScrollTimer = useCallback(() => {
    stopAutoScroll();
    if (!isVisibleRef.current) return;

    autoScrollTimeoutRef.current = setTimeout(() => {
      if (!isDraggingRef.current && isVisibleRef.current) {
        startAutoScroll();
      }
    }, 3000);
  }, [startAutoScroll, stopAutoScroll]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;

    e.preventDefault();
    stopAutoScroll();
    isDraggingRef.current = true;
    let lastX = e.pageX - scrollContainerRef.current.offsetLeft;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!scrollContainerRef.current || !isDraggingRef.current) return;
      moveEvent.preventDefault();

      const x = moveEvent.pageX - scrollContainerRef.current.offsetLeft;
      const walk = x - lastX;
      lastX = x;
      const loopWidth = getArtLoopWidth(scrollContainerRef.current);
      scrollContainerRef.current.scrollLeft = normalizeArtLoopPosition(
        scrollContainerRef.current.scrollLeft - walk,
        loopWidth
      );
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
      resetAutoScrollTimer();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'grabbing';
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          resetAutoScrollTimer();
        } else {
          stopAutoScroll();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      isVisibleRef.current = false;
      stopAutoScroll();
    };
  }, [resetAutoScrollTimer, stopAutoScroll]);

  const handleLoopScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const loopWidth = getArtLoopWidth(container);
    const nextPosition = normalizeArtLoopPosition(container.scrollLeft, loopWidth);
    if (Math.abs(nextPosition - container.scrollLeft) > 1) container.scrollLeft = nextPosition;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    stopAutoScroll();
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    touchDirectionRef.current = null;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - startXRef.current;
    const deltaY = touch.clientY - startYRef.current;

    if (!touchDirectionRef.current && Math.max(Math.abs(deltaX), Math.abs(deltaY)) > 8) {
      touchDirectionRef.current = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical';
      isDraggingRef.current = touchDirectionRef.current === 'horizontal';
    }

    if (touchDirectionRef.current !== 'horizontal' || !isDraggingRef.current) return;
    e.preventDefault();
    const loopWidth = getArtLoopWidth(scrollContainerRef.current);
    const nextPosition = normalizeArtLoopPosition(scrollLeftRef.current - deltaX, loopWidth);
    scrollContainerRef.current.scrollLeft = nextPosition;
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
    scrollLeftRef.current = nextPosition;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    touchDirectionRef.current = null;
    if (isVisibleRef.current) {
      resetAutoScrollTimer();
    }
  };

  const openSlider = (index: number) => {
    stopAutoScroll();
    isSliderOpenRef.current = true;
    setActiveSlide(index);
  };

  const closeSlider = useCallback(() => {
    isSliderOpenRef.current = false;
    setActiveSlide(null);
    if (isVisibleRef.current) resetAutoScrollTimer();
  }, [resetAutoScrollTimer]);

  const moveSlide = useCallback((direction: -1 | 1) => {
    setActiveSlide((current) => {
      if (current === null) return current;
      return (current + direction + artPieces.length) % artPieces.length;
    });
  }, []);

  const setZoom = useCallback((scale: number) => {
    const boundedScale = Math.min(4, Math.max(1, scale));
    zoomScaleRef.current = boundedScale;
    setZoomScale(boundedScale);
    if (boundedScale === 1) setZoomOffset({ x: 0, y: 0 });
  }, []);

  const handleSliderImageTouchStart = (event: React.TouchEvent<HTMLImageElement>) => {
    if (event.touches.length > 1) {
      const [first, second] = Array.from(event.touches);
      pinchStartDistanceRef.current = Math.hypot(
        second.clientX - first.clientX,
        second.clientY - first.clientY
      );
      pinchStartScaleRef.current = zoomScaleRef.current;
      isPinchingRef.current = true;
      return;
    }

    const touch = event.touches[0];
    panStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      offsetX: zoomOffset.x,
      offsetY: zoomOffset.y,
    };
  };

  const handleSliderImageTouchMove = (event: React.TouchEvent<HTMLImageElement>) => {
    if (event.touches.length > 1 && pinchStartDistanceRef.current > 0) {
      event.preventDefault();
      const [first, second] = Array.from(event.touches);
      const distance = Math.hypot(
        second.clientX - first.clientX,
        second.clientY - first.clientY
      );
      setZoom(pinchStartScaleRef.current * (distance / pinchStartDistanceRef.current));
      return;
    }

    if (zoomScaleRef.current <= 1 || !panStartRef.current || !sliderImageRef.current) return;
    const touch = event.touches[0];
    const bounds = sliderImageRef.current.getBoundingClientRect();
    const maxX = Math.max(0, (bounds.width - window.innerWidth * 0.82) / 2);
    const maxY = Math.max(0, (bounds.height - window.innerHeight * 0.82) / 2);
    const offsetX = panStartRef.current.offsetX + touch.clientX - panStartRef.current.x;
    const offsetY = panStartRef.current.offsetY + touch.clientY - panStartRef.current.y;
    setZoomOffset({
      x: Math.min(maxX, Math.max(-maxX, offsetX)),
      y: Math.min(maxY, Math.max(-maxY, offsetY)),
    });
  };

  const handleSliderImageTouchEnd = () => {
    if (isPinchingRef.current) return;
    if (zoomScaleRef.current > 1) return;

    const now = Date.now();
    if (now - lastTapTimeRef.current < 320) {
      lastTapTimeRef.current = 0;
      setZoom(2.5);
    } else {
      lastTapTimeRef.current = now;
    }
  };

  useEffect(() => {
    if (activeSlide === null) return;

    zoomScaleRef.current = 1;
    setZoomScale(1);
    setZoomOffset({ x: 0, y: 0 });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSlider();
      if (event.key === 'ArrowLeft') moveSlide(-1);
      if (event.key === 'ArrowRight') moveSlide(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSlide, closeSlider, moveSlide]);

  return (
    <section
      ref={sectionRef}
      id="art"
      className="relative z-10 box-border flex h-[calc(100dvh_-_var(--site-header-height))] min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always flex-col bg-[#cbed8e] py-[clamp(8px,1.78vh,16px)] pb-[clamp(8px,2.67vh,24px)] md:pb-[clamp(8px,1.78vh,16px)]"
    >
      <div
        ref={scrollContainerRef}
        className="flex min-h-0 flex-1 items-center gap-[clamp(8px,2.22vh,16px)] overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none w-full"
        onScroll={handleLoopScroll}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
        }}
      >
        {[0, 1].flatMap((cycle) => artPieces.map((piece, index) => {
          const isClone = cycle > 0;
          return (
            <div
              key={`${piece.id}-${cycle}`}
              data-loop-start={cycle === 1 && index === 0 ? '' : undefined}
              aria-hidden={isClone || undefined}
              className="flex h-auto w-fit flex-shrink-0"
            >
              <ScrollReveal
                className="flex h-auto w-fit flex-shrink-0 flex-col"
                delay={isClone ? 0 : Math.min(index * 75, 300)}
              >
                <div className="flex h-[calc(100dvh_-_var(--site-header-height)_-_10rem)] min-h-0 shrink-0 items-center justify-center md:h-[calc(100dvh_-_var(--site-header-height)_-_6.5rem)]">
                  <button
                    type="button"
                    onClick={() => openSlider(index)}
                    tabIndex={isClone ? -1 : undefined}
                    aria-label={locale === 'pt' ? `Abrir ${piece.title} na galeria` : `Open ${piece.title} in the image slider`}
                    className="block h-full max-w-full cursor-zoom-in md:hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={piece.image}
                      alt={piece.title}
                      width={piece.imageWidth}
                      height={piece.imageHeight}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-auto max-w-none rounded-lg object-contain"
                    />
                  </button>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={piece.image}
                    alt={piece.title}
                    width={piece.imageWidth}
                    height={piece.imageHeight}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="hidden h-full w-auto max-w-none rounded-lg object-contain md:block"
                  />
                </div>

                <div className="mt-[clamp(4px,0.9vh,8px)] shrink-0 space-y-[clamp(2px,0.45vh,4px)]">
                  <h3 className="text-[clamp(12px,2vh,18px)] font-bold font-inter" style={{ color: '#73168C' }}>
                    {piece.title}
                  </h3>
                  <p className="text-[clamp(10px,1.56vh,14px)] font-inter" style={{ color: '#73168C' }}>
                    {piece.medium}, {piece.dimensions}, {piece.year}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          );
        }))}
      </div>

      {activeSlide !== null && (
        <div
          className="gallery-dialog-enter fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-md md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'pt' ? `Galeria de ${artPieces[activeSlide].title}` : `${artPieces[activeSlide].title} image slider`}
          onClick={closeSlider}
          onTouchStart={(event) => {
            startXRef.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (isPinchingRef.current) {
              isPinchingRef.current = false;
              pinchStartDistanceRef.current = 0;
              return;
            }
            if (zoomScaleRef.current > 1) return;
            const deltaX = event.changedTouches[0].clientX - startXRef.current;
            if (Math.abs(deltaX) > 48) moveSlide(deltaX < 0 ? 1 : -1);
          }}
          style={{ touchAction: 'pan-y' }}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              closeSlider();
            }}
            aria-label={locale === 'pt' ? 'Fechar galeria' : 'Close image slider'}
            className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-black/70 text-3xl font-light leading-none text-white shadow-lg"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              moveSlide(-1);
            }}
            aria-label={locale === 'pt' ? 'Obra anterior' : 'Previous artwork'}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white"
          >
            ‹
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={artPieces[activeSlide].image}
            alt={artPieces[activeSlide].title}
            ref={sliderImageRef}
            className="max-h-[82dvh] max-w-[82vw] select-none object-contain"
            draggable={false}
            onTouchStart={handleSliderImageTouchStart}
            onTouchMove={handleSliderImageTouchMove}
            onTouchEnd={handleSliderImageTouchEnd}
            onClick={(event) => event.stopPropagation()}
            onDoubleClick={() => setZoom(zoomScaleRef.current > 1 ? 1 : 2.5)}
            style={{
              transform: `translate(${zoomOffset.x}px, ${zoomOffset.y}px) scale(${zoomScale})`,
              transformOrigin: 'center',
              transition: isPinchingRef.current ? 'none' : 'transform 120ms ease-out',
              touchAction: 'none',
            }}
          />

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              moveSlide(1);
            }}
            aria-label={locale === 'pt' ? 'Obra seguinte' : 'Next artwork'}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white"
          >
            ›
          </button>

          <p className="absolute bottom-5 left-0 right-0 text-center font-inter text-sm text-white">
            {artPieces[activeSlide].title} · {activeSlide + 1} / {artPieces.length}
            <span className="ml-2 text-white/70">{locale === 'pt'
              ? zoomScale > 1 ? 'Belisque para ampliar · arraste para mover' : 'Belisque ou toque duas vezes para ampliar'
              : zoomScale > 1 ? 'Pinch to zoom · drag to move' : 'Pinch or double-tap to zoom'}</span>
          </p>
        </div>
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
