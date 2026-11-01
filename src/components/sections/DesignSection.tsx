'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { projects } from '@/lib/projects';
import type { Project } from '@/types/project';

const GALLERY_GAP = 'clamp(8px, 1vw, 20px)';

function DesignGridTile({
  item,
  onSelect,
}: {
  item: Project;
  onSelect: (item: Project) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-[16px] border-0 p-0 text-left leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
      aria-label={`View ${item.title}`}
      style={{ aspectRatio: '757.57 / 653.71' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt=""
        draggable={false}
        className="block h-full w-full object-cover"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[41.25%] -translate-y-full bg-gradient-to-b from-white/85 via-white/40 to-transparent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />

      <div
        className="pointer-events-none absolute right-[5.3%] top-0 z-10 h-[27.5%] w-[51.2%] overflow-hidden rounded-b-[12px]"
        aria-hidden
      >
        <div
          className="flex h-full w-full -translate-y-full flex-col justify-end gap-2 rounded-t-none rounded-b-[12px] bg-white p-[3.5%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
        >
          <div className="flex items-start justify-between gap-4 font-inter text-[clamp(8px,0.75vw,14px)] uppercase tracking-wide text-black">
            <span>{item.type}</span>
            <span>{item.year}</span>
          </div>
          <p className="text-center font-inter text-[clamp(14px,2.1vw,40px)] font-bold uppercase leading-[1.05] text-black">
            {item.title}
          </p>
        </div>
      </div>
    </button>
  );
}

export function DesignSection() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const onWheel = (event: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 2;
      const atTop = scrollTop <= 2;

      if (event.deltaY > 0 && atBottom) {
        const art = document.getElementById('art');
        if (art) {
          event.preventDefault();
          art.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (event.deltaY < 0 && atTop) {
        const home = document.getElementById('home');
        if (home) {
          event.preventDefault();
          home.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', onWheel);
  }, []);

  const handleClick = (item: Project) => {
    router.push(`/design/${item.slug}`);
  };

  return (
    <section
      id="design"
      className="relative z-10 box-border flex h-full min-h-full snap-start snap-always flex-col pl-[clamp(24px,18vw,346px)] pr-[clamp(16px,2.1vw,40px)] pt-[clamp(24px,3.75vw,72px)]"
    >
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain"
        style={{ scrollbarWidth: 'thin' }}
      >
        <div
          className="grid grid-cols-2 items-start"
          style={{ columnGap: GALLERY_GAP, rowGap: GALLERY_GAP }}
        >
          {projects.map((item) => (
            <DesignGridTile key={item.id} item={item} onSelect={handleClick} />
          ))}
        </div>
      </div>
    </section>
  );
}
