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
        className="mt-[var(--site-header-height)] h-[calc(100dvh-var(--site-header-height))] overflow-y-auto snap-y snap-mandatory"
        style={{ backgroundColor: 'var(--background)' }}
      >
        <HomeSection />
        <DesignSection />
        <ArtSection />
        <ContactSection />
      </main>
    </>
  );
}
