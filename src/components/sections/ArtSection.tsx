'use client';

import { useRef, useEffect, useCallback } from 'react';
import { ArtPiece } from '@/types/art';
import artData from '@/data/art.json';

const artPieces: ArtPiece[] = artData.pieces;

export function ArtSection() {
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
      isAutoScrollingRef.current
    ) {
      return;
    }

    isAutoScrollingRef.current = true;
    let scrollPosition = scrollContainerRef.current?.scrollLeft || 0;
    const maxScroll = scrollContainerRef.current?.scrollWidth
      ? scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth
      : 0;

    const autoScroll = () => {
      if (
        !scrollContainerRef.current ||
        !isVisibleRef.current ||
        isDraggingRef.current
      ) {
        isAutoScrollingRef.current = false;
        return;
      }

      scrollPosition += 0.5;

      if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
      }

      scrollContainerRef.current.scrollLeft = scrollPosition;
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
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!scrollContainerRef.current || !isDraggingRef.current) return;
      moveEvent.preventDefault();

      const x = moveEvent.pageX - scrollContainerRef.current.offsetLeft;
      const walk = x - startXRef.current;
      scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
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

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    stopAutoScroll();
    startXRef.current = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    startYRef.current = e.touches[0].pageY;
    touchDirectionRef.current = null;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    const deltaX = e.touches[0].pageX - startXRef.current - scrollContainerRef.current.offsetLeft;
    const deltaY = e.touches[0].pageY - startYRef.current;

    if (!touchDirectionRef.current && Math.max(Math.abs(deltaX), Math.abs(deltaY)) > 8) {
      touchDirectionRef.current = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical';
      isDraggingRef.current = touchDirectionRef.current === 'horizontal';
    }

    if (touchDirectionRef.current !== 'horizontal' || !isDraggingRef.current) return;
    e.preventDefault();
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - deltaX;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    touchDirectionRef.current = null;
    if (isVisibleRef.current) {
      resetAutoScrollTimer();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="art"
      className="relative z-10 box-border flex h-[calc(100dvh_-_var(--site-header-height))] min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always flex-col py-4 pb-24 pl-4 pr-4 md:pb-4 md:pl-56 md:pr-8"
    >
      <div
        ref={scrollContainerRef}
        className="flex min-h-0 flex-1 items-stretch gap-8 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none w-full"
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
        {artPieces.map((piece) => (
          <div
            key={piece.id}
            className="flex h-full min-h-0 w-fit flex-shrink-0 flex-col"
          >
            <div className="flex min-h-0 flex-1 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={piece.image}
                alt={piece.title}
                draggable={false}
                className="block max-h-full w-auto max-w-none rounded-lg object-contain"
              />
            </div>

            <div className="mt-2 shrink-0 space-y-1">
              <h3 className="text-lg font-bold font-inter" style={{ color: '#73168C' }}>
                {piece.title}
              </h3>
              <p className="text-sm font-inter" style={{ color: '#73168C' }}>
                {piece.medium}, {piece.dimensions}, {piece.year}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
