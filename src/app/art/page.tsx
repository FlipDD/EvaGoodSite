'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useEffect, useCallback } from 'react';
import { ArtPiece } from '@/types/art';
import artData from '@/data/art.json';

const artPieces: ArtPiece[] = artData.pieces;

export default function Art() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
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
    if (isDraggingRef.current || isAutoScrollingRef.current) return;
    
    isAutoScrollingRef.current = true;
    let scrollPosition = scrollContainerRef.current?.scrollLeft || 0;
    const maxScroll = scrollContainerRef.current?.scrollWidth ? 
      scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth : 0;
    
    const autoScroll = () => {
      if (!scrollContainerRef.current || isDraggingRef.current) {
        isAutoScrollingRef.current = false;
        return;
      }
      
      scrollPosition += 0.5; // Slow auto-scroll speed
      
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0; // Loop back to start
      }
      
      scrollContainerRef.current.scrollLeft = scrollPosition;
      animationFrameRef.current = requestAnimationFrame(autoScroll);
    };
    
    animationFrameRef.current = requestAnimationFrame(autoScroll);
  }, []);

  const resetAutoScrollTimer = useCallback(() => {
    stopAutoScroll();
    
    autoScrollTimeoutRef.current = setTimeout(() => {
      if (!isDraggingRef.current) {
        startAutoScroll();
      }
    }, 3000); // 3 seconds delay
  }, [startAutoScroll, stopAutoScroll]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    
    e.preventDefault();
    stopAutoScroll();
    isDraggingRef.current = true;
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;

    const handleMouseMove = (e: MouseEvent) => {
      if (!scrollContainerRef.current || !isDraggingRef.current) return;
      e.preventDefault();
      
      // Move content exactly with the cursor (no velocity multiplier)
      const x = e.pageX - scrollContainerRef.current.offsetLeft;
      const walk = x - startXRef.current;
      scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
      
      // No momentum: stop immediately and start auto-scroll timer
      resetAutoScrollTimer();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'grabbing';
  };

  // Initialize auto-scroll timer on component mount
  useEffect(() => {
    resetAutoScrollTimer();
    
    return () => {
      stopAutoScroll();
    };
  }, [resetAutoScrollTimer, stopAutoScroll]);

  const handleMouseEnter = () => {
    stopAutoScroll();
  };

  const handleMouseLeave = () => {
    resetAutoScrollTimer();
  };

  // Touch support (mobile): drag without momentum, 1:1 with finger
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    stopAutoScroll();
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current || !isDraggingRef.current) return;
    e.preventDefault();
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = x - startXRef.current;
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    resetAutoScrollTimer();
  };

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
            className="font-inter text-3xl font-medium"
            style={{ color: '#3DC4A7' }}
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

      {/* Horizontal Scrollable Art Gallery */}
      <div className="flex items-center justify-center h-[calc(100vh-120px)] px-8 py-8">
        <div 
          ref={scrollContainerRef}
          className="flex items-center gap-8 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'none'
          }}
        >
          {artPieces.map((piece) => (
            <div key={piece.id} className="flex-shrink-0 flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={piece.image}
                alt={piece.title}
                draggable={false}
                className="mb-4 block h-[calc(100vh-180px)] w-auto rounded-lg"
              />
              
              <div className="space-y-1">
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
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
