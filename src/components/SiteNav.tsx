'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToSection, type SectionId } from '@/lib/sections';
import { useLocale } from '@/lib/locale';

export const SITE_HEADER_HEIGHT = 'var(--site-header-height)';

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

const NAV_ICONS = [<HomeIcon key="home" />, <DesignIcon key="design" />, <ArtIcon key="art" />, <ContactIcon key="contact" />];

function NavSquareButton({
  label,
  icon,
  isActive,
  rotateLeft,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  rotateLeft: boolean;
  onClick: () => void;
}) {
  const rotationClass = rotateLeft
    ? 'group-hover:-rotate-[10deg] group-focus-visible:-rotate-[10deg]'
    : 'group-hover:rotate-[10deg] group-focus-visible:rotate-[10deg]';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className={`nav-square-btn group relative flex h-11 w-11 items-center justify-center rounded-2xl transition-[color,background-color,transform,box-shadow] duration-300 ease-out hover:z-20 hover:scale-110 hover:shadow-lg focus-visible:z-20 focus-visible:scale-110 focus-visible:shadow-lg motion-reduce:transform-none sm:h-[60px] sm:w-[60px] sm:rounded-[20px] ${
        isActive ? 'nav-square-btn-active' : 'nav-square-btn-inactive'
      }`}
    >
      <span className={`scale-125 transition-transform duration-300 ease-out ${rotationClass} group-hover:scale-[1.40625] group-focus-visible:scale-[1.40625] motion-reduce:transition-none`}>
        {icon}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 scale-95 whitespace-nowrap rounded-lg bg-[#1B102B] px-3 py-2 font-inter text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none sm:bottom-auto sm:left-full sm:top-[calc(50%_-_1rem)] sm:mb-0 sm:ml-3 sm:translate-x-0 sm:translate-y-1 sm:group-hover:translate-y-0 sm:group-focus-visible:translate-y-0"
      >
        {label}
      </span>
    </button>
  );
}

function NavSquareLink({
  section,
  label,
  icon,
  isActive,
  rotateLeft,
}: {
  section: SectionId;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  rotateLeft: boolean;
}) {
  const rotationClass = rotateLeft
    ? 'group-hover:-rotate-[10deg] group-focus-visible:-rotate-[10deg]'
    : 'group-hover:rotate-[10deg] group-focus-visible:rotate-[10deg]';
  return (
    <Link
      href={`/#${section}`}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className={`nav-square-btn group flex h-12 w-12 items-center justify-center rounded-2xl transition-[color,background-color,transform,box-shadow] duration-300 ease-out hover:scale-110 hover:shadow-lg focus-visible:scale-110 focus-visible:shadow-lg motion-reduce:transform-none ${
        isActive ? 'nav-square-btn-active' : 'nav-square-btn-inactive'
      }`}
    >
      <span className={`transition-transform duration-300 ease-out ${rotationClass} group-hover:scale-[1.125] group-focus-visible:scale-[1.125] motion-reduce:transition-none`}>
        {icon}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const { locale, setLocale } = useLocale();
  return (
    <header
      className="fixed inset-x-0 top-0 z-[100] flex h-[var(--site-header-height)] items-center justify-between px-4 sm:px-10"
      style={{
        backgroundColor: '#ffffff',
      }}
    >
      <Link href="/#home" className="relative block h-9 w-28 shrink-0 sm:h-[43.5px] sm:w-[147.75px]">
        <Image
          src="/images/yeyelogo.svg"
          alt="Yé-Yé Logo"
          fill
          className="object-contain object-left"
          priority
        />
      </Link>

      <div className="flex shrink-0 items-center gap-3 sm:gap-8">
        <button
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'pt' : 'en')}
          aria-label={locale === 'en' ? 'Mudar idioma para português' : 'Change language to English'}
          className="rounded-full border border-[#73168C]/20 px-3 py-2 font-inter text-xs font-bold tracking-wide text-[#73168C] transition-colors hover:bg-[#73168C]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73168C]"
        >
          {locale === 'en' ? 'PT' : 'EN'}
        </button>
        <a
          href="https://www.instagram.com/yeye.ohno/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Yé-Yé on Instagram"
          className="flex h-7 w-7 items-center justify-center text-[#e8e6dc] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#73168C] sm:h-[33px] sm:w-[33px]"
        >
          <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="1.5" y="1.5" width="21" height="21" rx="6" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18" cy="6" r="1.15" fill="currentColor" />
          </svg>
        </a>
      </div>
    </header>
  );
}

export function SidebarNav() {
  const activeSection = useActiveSection();
  const { locale } = useLocale();
  const labels = locale === 'pt' ? ['Início', 'Design', 'Arte', 'Contacto'] : ['Home', 'Design', 'Art', 'Contact'];
  const items = (['home', 'design', 'art', 'contact'] as SectionId[]).map((section, index) => ({ section, label: labels[index], icon: NAV_ICONS[index], rotateLeft: index % 2 === 0 }));

  return (
    <nav
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex flex-row justify-around gap-1 rounded-2xl border border-black/5 bg-[#EEEDE4]/90 p-2 shadow-lg backdrop-blur-md sm:inset-x-auto sm:bottom-auto sm:left-8 sm:top-[calc(var(--site-header-height)_+_1.5rem)] sm:flex-col sm:justify-start sm:gap-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none"
      aria-label={locale === 'pt' ? 'Navegação principal' : 'Main navigation'}
    >
      {items.map(({ section, label, icon, rotateLeft }) => (
        <NavSquareButton
          key={section}
          label={label}
          icon={icon}
          isActive={activeSection === section}
          rotateLeft={rotateLeft}
          onClick={() => scrollToSection(section)}
        />
      ))}
    </nav>
  );
}

export function HeaderNav() {
  const activeSection = useActiveSection();
  const { locale } = useLocale();
  const labels = locale === 'pt' ? ['Início', 'Design', 'Arte', 'Contacto'] : ['Home', 'Design', 'Art', 'Contact'];
  const items = (['design', 'art', 'contact'] as SectionId[]).map((section, index) => ({ section, label: labels[index + 1], icon: NAV_ICONS[index + 1], rotateLeft: index % 2 === 0 }));

  return (
    <div className="flex justify-end gap-2 px-4 pb-4 pt-2">
      {items.map(
        ({ section, label, icon, rotateLeft }) => (
          <NavSquareLink
            key={section}
            section={section}
            label={label}
            icon={icon}
            isActive={activeSection === section}
            rotateLeft={rotateLeft}
          />
        )
      )}
    </div>
  );
}
