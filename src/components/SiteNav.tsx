'use client';

import Image from 'next/image';
import Link from 'next/link';
import { scrollToSection, type SectionId } from '@/lib/sections';

const navItemStyle = {
  fontSize: 'clamp(40px, 8vw, 80px)',
  fontWeight: '350' as const,
};

function NavButton({
  section,
  children,
}: {
  section: SectionId;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => scrollToSection(section)}
      className="block font-inter nav-button text-left"
      style={navItemStyle}
    >
      {children}
    </button>
  );
}

export function SidebarNav() {
  return (
    <nav className="fixed left-8 top-8 z-50" aria-label="Main">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="relative block w-48 h-16"
          aria-label="Go to home"
        >
          <Image
            src="/images/yeyelogo.svg"
            alt="Yé-Yé Logo"
            fill
            className="object-contain object-left"
          />
        </button>
        <p
          className="font-inter mt-2"
          style={{ fontSize: '24px', color: '#afada0' }}
        >
          designer and visual artist
        </p>
      </div>

      <div className="space-y-0">
        <NavButton section="design">design</NavButton>
        <NavButton section="art">art</NavButton>
        <NavButton section="contact">contact</NavButton>
      </div>
    </nav>
  );
}

export function HeaderNav() {
  return (
    <header className="w-full px-4 py-4 flex justify-between items-center">
      <Link href="/#home" className="relative block w-40 h-16">
        <Image
          src="/images/yeyelogo.svg"
          alt="Yé-Yé Logo"
          fill
          className="object-contain"
        />
      </Link>

      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <Link href="/#design" className="font-inter text-3xl font-medium nav-button">
          design
        </Link>
        <Link href="/#art" className="font-inter text-3xl font-medium nav-button">
          art
        </Link>
        <Link href="/#contact" className="font-inter text-3xl font-medium nav-button">
          contact
        </Link>
      </div>
    </header>
  );
}
