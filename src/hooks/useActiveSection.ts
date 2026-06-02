'use client';

import { useEffect, useState } from 'react';
import { SECTION_IDS, type SectionId } from '@/lib/sections';

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const root = document.querySelector('main');
    if (!root) return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section != null
    );

    if (sections.length === 0) return;

    const ratios = new Map<string, number>();

    const updateActiveSection = () => {
      let bestSection: SectionId = 'home';
      let bestRatio = 0;

      for (const id of SECTION_IDS) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestSection = id;
        }
      }

      if (bestRatio > 0) {
        setActiveSection(bestSection);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });
        updateActiveSection();
      },
      {
        root,
        threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
