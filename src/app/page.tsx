'use client';

import { useEffect, useRef } from 'react';
import { SidebarNav } from '@/components/SiteNav';
import { HomeSection } from '@/components/sections/HomeSection';
import { DesignSection } from '@/components/sections/DesignSection';
import { ArtSection } from '@/components/sections/ArtSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SECTION_IDS, type SectionId } from '@/lib/sections';

const DESIGN_GRID_SCROLL_KEY = 'design-grid-scroll-top';

function scrollToHashSection() {
  const hash = window.location.hash.replace('#', '') as SectionId;
  if (SECTION_IDS.includes(hash)) {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
  }
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    scrollToHashSection();

    const onHashChange = () => scrollToHashSection();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const savedScrollTop = window.sessionStorage.getItem(DESIGN_GRID_SCROLL_KEY);
    if (savedScrollTop === null) return;

    const scrollTop = Number(savedScrollTop);
    if (!Number.isFinite(scrollTop)) {
      window.sessionStorage.removeItem(DESIGN_GRID_SCROLL_KEY);
      return;
    }

    // Wait for the grid to mount before restoring its internal scroll position.
    const frame = window.requestAnimationFrame(() => {
      main.scrollTop = scrollTop;
      window.sessionStorage.removeItem(DESIGN_GRID_SCROLL_KEY);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const routeWheelFromFixedUi = (event: WheelEvent) => {
      if (event.deltaY === 0 || (event.target instanceof Node && main.contains(event.target))) {
        return;
      }

      event.preventDefault();
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? main.clientHeight : 1;
      main.scrollBy({ top: event.deltaY * multiplier, behavior: 'auto' });
    };

    window.addEventListener('wheel', routeWheelFromFixedUi, { capture: true, passive: false });
    return () => window.removeEventListener('wheel', routeWheelFromFixedUi, true);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: '#FBFFE3',
        }}
      />
      <SidebarNav />
      <main
        ref={mainRef}
        className="relative z-10 isolate mt-[var(--site-header-height)] h-[calc(100dvh_-_var(--site-header-height))] touch-pan-y snap-y snap-mandatory overflow-x-hidden overflow-y-auto"
      >
        <div className="relative">
          <HomeSection />
          <DesignSection />
          <ArtSection />
        </div>
        <ContactSection />
      </main>
    </>
  );
}
