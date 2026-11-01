'use client';

import { useEffect } from 'react';
import { SidebarNav } from '@/components/SiteNav';
import { HomeSection } from '@/components/sections/HomeSection';
import { DesignSection } from '@/components/sections/DesignSection';
import { ArtSection } from '@/components/sections/ArtSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SECTION_IDS, type SectionId } from '@/lib/sections';

function scrollToHashSection() {
  const hash = window.location.hash.replace('#', '') as SectionId;
  if (SECTION_IDS.includes(hash)) {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
  }
}

export default function Home() {
  useEffect(() => {
    scrollToHashSection();

    const onHashChange = () => scrollToHashSection();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <SidebarNav />
      <main
        className="relative isolate mt-[var(--site-header-height)] h-[calc(100dvh-var(--site-header-height))] overflow-y-auto snap-y snap-mandatory"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[300%]"
          style={{
            backgroundColor: '#faffdf',
            backgroundImage:
              'radial-gradient(ellipse 78% 34% at 95% 4%, rgba(104, 207, 194, 0.76) 0%, rgba(104, 207, 194, 0) 100%), radial-gradient(ellipse 63% 23% at 0% 42%, rgba(205, 235, 157, 0.62) 0%, rgba(205, 235, 157, 0) 100%), radial-gradient(ellipse 73% 39% at 105% 78%, rgba(220, 190, 219, 0.72) 0%, rgba(220, 190, 219, 0) 100%)',
          }}
        />
        <HomeSection />
        <DesignSection />
        <ArtSection />
        <ContactSection />
      </main>
    </>
  );
}
