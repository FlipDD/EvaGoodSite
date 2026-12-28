'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToSection, type SectionId } from '@/lib/sections';
import { useLocale } from '@/lib/locale';

export const SITE_HEADER_HEIGHT = 'var(--site-header-height)';

const NAV_ICONS = [
  <Image key="design" src="/images/icons/nav-icon-1.png" alt="" width={40} height={40} unoptimized className="h-12 w-12 sm:h-9 sm:w-9" />,
  <Image key="art" src="/images/icons/nav-icon-2.png" alt="" width={40} height={40} unoptimized className="h-12 w-12 sm:h-9 sm:w-9" />,
  <Image key="contact" src="/images/icons/nav-icon-3.png" alt="" width={40} height={40} unoptimized className="h-12 w-12 sm:h-9 sm:w-9" />,
];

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
      className={`nav-square-btn group relative flex h-16 w-16 items-center justify-center rounded-2xl transition-[color,background-color,transform] duration-300 ease-out hover:z-20 hover:scale-110 focus-visible:z-20 focus-visible:scale-110 motion-reduce:transform-none sm:h-[60px] sm:w-[60px] sm:rounded-[20px] ${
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
      className={`nav-square-btn group flex h-12 w-12 items-center justify-center rounded-2xl transition-[color,background-color,transform] duration-300 ease-out hover:scale-110 focus-visible:scale-110 motion-reduce:transform-none ${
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
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const isProjectPage = pathname.startsWith('/design/');
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] flex h-[var(--site-header-height)] items-center justify-between px-4 sm:px-10 ${isProjectPage ? 'bg-[#EEEDE4]/70 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none' : 'bg-transparent'}`}
    >
      <Link href="/#home" className="relative z-10 block h-9 w-24 shrink-0 sm:h-[43.5px] sm:w-[147.75px]">
        <Image
          src="/images/icons/logo.svg"
          alt="Yé-Yé Logo"
          fill
          className="object-contain object-left"
          priority
        />
      </Link>

      <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-8">
        <button
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'pt' : 'en')}
          aria-label={locale === 'en' ? 'Mudar idioma para português' : 'Change language to English'}
          className="rounded-full border border-[#73168C]/20 px-3 py-2 font-inter text-xs font-bold tracking-wide text-[#73168C] transition-colors hover:bg-[#73168C]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73168C]"
        >
          {locale === 'en' ? 'PT' : 'EN'}
        </button>
        <a
          href="mailto:yeyeohno@gmail.com"
          className="rounded-full bg-[#73168c] px-2.5 py-2 font-inter text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#5f1174] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73168c] sm:px-4"
        >
          {locale === 'en' ? "let's talk" : 'agendar conversa'}
        </a>
        <a
          href="https://yeyeohno.myshopify.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Shop"
          className="flex h-8 w-8 items-center justify-center text-[#73168C] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#73168C] sm:h-[33px] sm:w-[33px]"
        >
          <Image
            src="/images/icons/shop%20icon.svg"
            alt=""
            width={23}
            height={30}
            className="h-7 w-auto object-contain sm:h-[30px]"
          />
        </a>
        <a
          href="https://www.instagram.com/yeye.ohno/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Yé-Yé on Instagram"
          className="flex h-7 w-7 items-center justify-center text-[#e8e6dc] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#73168C] sm:h-[33px] sm:w-[33px]"
        >
          <Image src="/images/icons/Instagram_Icon.svg" alt="" width={33} height={33} className="h-full w-full object-contain" />
        </a>
      </div>
    </header>
  );
}

export function SidebarNav() {
  const activeSection = useActiveSection();
  const { locale } = useLocale();
  const labels = locale === 'pt' ? ['Design', 'Arte', 'Contacto'] : ['Design', 'Art', 'Contact'];
  const items = (['design', 'art', 'contact'] as SectionId[]).map((section, index) => ({ section, label: labels[index], icon: NAV_ICONS[index], rotateLeft: index % 2 === 0 }));

  return (
    <nav
      className="site-sidebar-nav fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex flex-row justify-center gap-6 bg-transparent p-2 sm:inset-x-auto sm:bottom-auto sm:left-10 sm:top-[calc(var(--site-header-height)_+_clamp(24px,3.75vw,72px))] sm:flex-col sm:justify-start sm:gap-2.5 sm:p-0"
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
  const labels = locale === 'pt' ? ['Design', 'Arte', 'Contacto'] : ['Design', 'Art', 'Contact'];
  const items = (['design', 'art', 'contact'] as SectionId[]).map((section, index) => ({ section, label: labels[index], icon: NAV_ICONS[index], rotateLeft: index % 2 === 0 }));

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
