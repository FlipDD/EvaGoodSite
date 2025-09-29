'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useEffect, useCallback } from 'react';

export default function Art() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const lastMoveXRef = useRef(0);
  const velocityRef = useRef(0);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const autoScrollTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const isAutoScrollingRef = useRef(false);
  const lastInteractionTimeRef = useRef(Date.now());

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
    lastInteractionTimeRef.current = Date.now();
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
    lastMoveTimeRef.current = Date.now();
    lastMoveXRef.current = e.pageX;
    velocityRef.current = 0;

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

  // Removed unused momentum function to satisfy lint rule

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

  // Sample art data - you can replace this with your actual art data
  const artPieces = [
    {
      id: 1,
      title: "The Softest Flame",
      medium: "Digital",
      dimensions: "24×12",
      year: "2025",
      image: "/images/art1.jpg"
    },
    {
      id: 2,
      title: "The Softest Flame",
      medium: "Digital", 
      dimensions: "24×12",
      year: "2025",
      image: "/images/art2.jpg"
    },
    {
      id: 3,
      title: "Mystic Waters",
      medium: "Digital",
      dimensions: "18×24", 
      year: "2024",
      image: "/images/art3.jpg"
    },
    {
      id: 4,
      title: "Dragon's Breath",
      medium: "Digital",
      dimensions: "30×20",
      year: "2024", 
      image: "/images/art4.jpg"
    },
    {
      id: 5,
      title: "Cosmic Dreams",
      medium: "Digital",
      dimensions: "36×24",
      year: "2024",
      image: "/images/art5.jpg"
    },
    {
      id: 6,
      title: "Forest Whispers",
      medium: "Digital",
      dimensions: "20×30",
      year: "2024",
      image: "/images/art6.jpg"
    },
    {
      id: 7,
      title: "Ocean Depths",
      medium: "Digital",
      dimensions: "24×18",
      year: "2023",
      image: "/images/art7.jpg"
    },
    {
      id: 8,
      title: "Urban Legends",
      medium: "Digital",
      dimensions: "32×20",
      year: "2023",
      image: "/images/art8.jpg"
    },
    {
      id: 9,
      title: "Celestial Bodies",
      medium: "Digital",
      dimensions: "28×22",
      year: "2023",
      image: "/images/art9.jpg"
    },
    {
      id: 10,
      title: "Digital Garden",
      medium: "Digital",
      dimensions: "26×16",
      year: "2023",
      image: "/images/art10.jpg"
    },
    {
      id: 11,
      title: "Neon Nights",
      medium: "Digital",
      dimensions: "30×18",
      year: "2022",
      image: "/images/art11.jpg"
    },
    {
      id: 12,
      title: "Abstract Realms",
      medium: "Digital",
      dimensions: "22×28",
      year: "2022",
      image: "/images/art12.jpg"
    },
    {
      id: 13,
      title: "Virtual Landscapes",
      medium: "Digital",
      dimensions: "34×20",
      year: "2022",
      image: "/images/art13.jpg"
    },
    {
      id: 14,
      title: "Color Symphony",
      medium: "Digital",
      dimensions: "24×32",
      year: "2021",
      image: "/images/art14.jpg"
    }
  ];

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
          className="flex space-x-8 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none"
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
            <div key={piece.id} className="flex-shrink-0 w-[90vw] sm:w-[80vw] md:w-[70vw] lg:w-[60vw] xl:w-[1280px] max-w-[1280px]">
              <div className="relative w-full h-[60vh] md:h-[70vh] bg-gray-200 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <Image
                  src={piece.image}
                  alt={piece.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, (max-width: 1024px) 70vw, (max-width: 1280px) 60vw, 1280px"
                />
              </div>
              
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
