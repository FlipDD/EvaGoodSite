'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToSection, type SectionId } from '@/lib/sections';

export const SITE_HEADER_HEIGHT = 'var(--site-header-height)';

type NavItem = {
  section: SectionId;
  label: string;
  icon: React.ReactNode;
};

function HomeIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z"
      />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function ArtIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path strokeLinecap="round" d="M8 15l3-3 2 2 3-4 2 3" />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  { section: 'home', label: 'Home', icon: <HomeIcon /> },
  { section: 'design', label: 'Design', icon: <DesignIcon /> },
  { section: 'art', label: 'Art', icon: <ArtIcon /> },
  { section: 'contact', label: 'Contact', icon: <ContactIcon /> },
];

function NavSquareButton({
  label,
  icon,
  isActive,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className={`nav-square-btn flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-200 ${
        isActive ? 'nav-square-btn-active' : 'nav-square-btn-inactive'
      }`}
    >
      {icon}
    </button>
  );
}

function NavSquareLink({
  section,
  label,
  icon,
  isActive,
}: {
  section: SectionId;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <Link
      href={`/#${section}`}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className={`nav-square-btn flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-200 ${
        isActive ? 'nav-square-btn-active' : 'nav-square-btn-inactive'
      }`}
    >
      {icon}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-[100] flex h-[var(--site-header-height)] items-center justify-between px-8"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <Link href="/#home" className="relative block h-12 w-40 shrink-0">
        <Image
          src="/images/yeyelogo.svg"
          alt="Yé-Yé Logo"
          fill
          className="object-contain object-left"
          priority
        />
      </Link>

      <button
        type="button"
        id="site-header-action"
        aria-label="Open menu"
        className="nav-square-btn nav-square-btn-inactive flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-200"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <circle cx="6" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="18" cy="12" r="1.5" />
        </svg>
      </button>
    </header>
  );
}

export function SidebarNav() {
  const activeSection = useActiveSection();

  return (
    <nav
      className="fixed left-8 z-50 flex flex-col gap-2"
      style={{ top: 'calc(var(--site-header-height) + 1.5rem)' }}
      aria-label="Main"
    >
      {NAV_ITEMS.map(({ section, label, icon }) => (
        <NavSquareButton
          key={section}
          label={label}
          icon={icon}
          isActive={activeSection === section}
          onClick={() => scrollToSection(section)}
        />
      ))}
    </nav>
  );
}

export function HeaderNav() {
  const activeSection = useActiveSection();

  return (
    <div className="flex justify-end gap-2 px-4 pb-4 pt-2">
      {NAV_ITEMS.filter(({ section }) => section !== 'home').map(
        ({ section, label, icon }) => (
          <NavSquareLink
            key={section}
            section={section}
            label={label}
            icon={icon}
            isActive={activeSection === section}
          />
        )
      )}
    </div>
  );
}
