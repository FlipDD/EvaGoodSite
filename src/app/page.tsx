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
      <SidebarNav />
      <main
        ref={mainRef}
        className="relative isolate mt-[var(--site-header-height)] h-[calc(100dvh_-_var(--site-header-height))] overflow-y-auto snap-y snap-mandatory"
      >
        <div className="relative">
          <div
            aria-hidden
            className="alive-gradient landing-gradient pointer-events-none absolute inset-0 z-0"
            style={{
              backgroundColor: '#ffffff',
              backgroundImage:
                'radial-gradient(ellipse 70% 34% at 100% 8%, rgba(104, 207, 194, 0.38) 0%, rgba(104, 207, 194, 0) 100%), radial-gradient(ellipse 54% 32% at 92% 52%, rgba(205, 235, 157, 0.22) 0%, rgba(205, 235, 157, 0) 100%), radial-gradient(ellipse 66% 40% at 100% 88%, rgba(226, 181, 224, 0.38) 0%, rgba(226, 181, 224, 0) 100%)',
            }}
          />
          <HomeSection />
          <DesignSection />
          <ArtSection />
        </div>
        <ContactSection />
      </main>
    </>
  );
}
