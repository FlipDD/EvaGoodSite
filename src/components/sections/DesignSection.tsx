'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { projects } from '@/lib/projects';
import type { Project } from '@/types/project';
import { useLocale } from '@/lib/locale';
import { ScrollReveal } from '@/components/ScrollReveal';

const DESIGN_GRID_SCROLL_KEY = 'design-grid-scroll-top';

function DesignGridTile({
  item,
  locale,
  onSelect,
}: {
  item: Project;
  locale: 'en' | 'pt';
  onSelect: (item: Project) => void;
}) {
  const type = locale === 'pt'
    ? item.type.replace('BRAND CREATION', 'CRIAÇÃO DE MARCA').replace('VISUAL IDENTITY', 'IDENTIDADE VISUAL')
    : item.type;
  const isTwoLineTitle = item.slug === 'situacoes-delicadas';
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-[16px] border-0 p-0 text-left leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
      aria-label={locale === 'pt' ? `Ver ${item.title}` : `View ${item.title}`}
      style={{ aspectRatio: '757.57 / 653.71' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
      />

      <div
        aria-hidden
        className="design-tile-gradient pointer-events-none absolute inset-x-0 top-0 z-[5] h-[41.25%] -translate-y-full bg-gradient-to-b from-white/85 via-white/40 to-transparent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />

      <div
        className={`design-tile-meta-wrap pointer-events-none absolute right-[5.3%] top-0 z-10 w-[51.2%] overflow-hidden rounded-b-[12px] ${isTwoLineTitle ? 'design-tile-meta-wrap-two-line h-[40.25%] sm:h-[31.625%]' : 'h-[35%] sm:h-[27.5%]'}`}
        aria-hidden
      >
        <div
          className="design-tile-meta-panel flex h-full w-full -translate-y-full flex-col justify-end gap-1 rounded-t-none rounded-b-[12px] bg-[#FBFFE3] p-[3.5%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
        >
          <div className="flex items-start justify-between gap-4 font-inter text-[clamp(12px,0.75vw,14px)] lowercase tracking-wide text-black sm:text-[clamp(8px,0.75vw,14px)]">
            <span>{type}</span>
            <span>{item.year}</span>
          </div>
          <p className="text-left font-inter text-[28px] font-bold lowercase leading-[1.05] tracking-[-0.05em] text-black sm:text-[clamp(14px,2.1vw,40px)]">
            {item.title}
          </p>
        </div>
      </div>
    </button>
  );
}

export function DesignSection() {
  const router = useRouter();
  const { locale } = useLocale();

  const handleClick = (item: Project) => {
    const main = document.getElementById('design')?.closest('main');
    if (main) {
      window.sessionStorage.setItem(DESIGN_GRID_SCROLL_KEY, String(main.scrollTop));
    }

    router.push(`/design/${item.slug}`);
  };

  return (
    <section
      id="design"
      className="relative z-10 box-border min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always overflow-hidden pl-4 pr-4 pt-6 pb-24 sm:pl-[clamp(24px,18vw,346px)] sm:pr-[clamp(16px,2.1vw,40px)] sm:pt-[clamp(24px,3.75vw,72px)] sm:pb-8"
    >
      <div aria-hidden className="pointer-events-none absolute left-[-177.5%] top-1/2 h-[225%] w-[275%] -translate-y-1/2 sm:left-[-133.5%] sm:h-[287.5%] sm:w-[195%]">
        <Image
          src="/images/Ellipse_Green.svg"
          alt=""
          fill
          className="object-contain object-left"
        />
      </div>
      <div
        className="relative z-10 mx-auto grid w-full grid-cols-1 items-start gap-4 sm:ml-auto sm:mr-0 sm:w-3/4 sm:grid-cols-2 sm:gap-[clamp(9.6px,1.2vw,24px)]"
      >
        {projects.map((item) => (
          <ScrollReveal key={item.id} className="w-full" delay={Math.min((item.id % 4) * 70, 210)}>
            <DesignGridTile item={item} locale={locale} onSelect={handleClick} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
