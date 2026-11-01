'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { projects } from '@/lib/projects';
import type { Project } from '@/types/project';
import {
  DESIGN_COLUMN_COUNT,
  DESIGN_GRID_GAP_PX,
  DESIGN_ROW_VIEWPORT_RATIO,
  chunkIntoRows,
  loadImageAspectRatio,
  maxImageHeightForRow,
} from '@/lib/design-grid';

function DesignGridTile({
  item,
  imageHeight,
  onSelect,
}: {
  item: Project;
  imageHeight: number;
  onSelect: (item: Project) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group relative shrink-0 cursor-pointer overflow-visible border-0 p-0 leading-none"
      aria-label={`View ${item.title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt=""
        draggable={false}
        className="block w-auto max-w-none"
        style={{ height: imageHeight > 0 ? imageHeight : undefined }}
      />

      <div
        className="absolute top-3 right-3 z-10 w-[min(220px,78%)] overflow-hidden pointer-events-none"
        aria-hidden
      >
        <div
          className="border border-black px-4 py-3 -translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          style={{ backgroundColor: 'var(--background)' }}
        >
          <div className="flex items-start justify-between gap-4 font-inter text-[11px] uppercase tracking-wide text-black">
            <span>{item.type}</span>
            <span>{item.year}</span>
          </div>
          <p className="mt-8 text-center font-inter text-xl font-bold uppercase leading-tight text-black md:text-2xl">
            {item.title}
          </p>
        </div>
      </div>
    </button>
  );
}

export function DesignSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => chunkIntoRows(projects, DESIGN_COLUMN_COUNT), []);
  const [aspects, setAspects] = useState<Record<string, number>>({});
  const [rowHeights, setRowHeights] = useState<number[]>([]);

  useLayoutEffect(() => {
    let cancelled = false;

    Promise.all(
      projects.map(async (item) => {
        const aspect = await loadImageAspectRatio(item.image);
        return [item.image, aspect] as const;
      })
    ).then((entries) => {
      if (cancelled) return;
      setAspects(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const updateLayout = useCallback(() => {
    const section = sectionRef.current;
    const scroller = scrollRef.current;
    if (!section || !scroller || rows.length === 0) return;

    const aspectsReady = rows.every((row) =>
      row.every((item) => aspects[item.image] != null)
    );
    if (!aspectsReady) return;

    const { width } = section.getBoundingClientRect();
    const targetRowHeight = Math.floor(
      scroller.clientHeight * DESIGN_ROW_VIEWPORT_RATIO
    );

    const heights = rows.map((row) => {
      const rowAspects = row.map((item) => aspects[item.image]);
      return maxImageHeightForRow(
        rowAspects,
        targetRowHeight,
        width,
        DESIGN_GRID_GAP_PX
      );
    });

    setRowHeights(heights);
  }, [aspects, rows]);

  useLayoutEffect(() => {
    updateLayout();

    const section = sectionRef.current;
    const scroller = scrollRef.current;
    if (!section || !scroller) return;

    const observer = new ResizeObserver(updateLayout);
    observer.observe(section);
    observer.observe(scroller);
    window.addEventListener('resize', updateLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
    };
  }, [updateLayout]);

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
      ref={sectionRef}
      id="design"
      className="box-border flex h-full min-h-full snap-start snap-always flex-col pl-8 md:pl-56 pr-2 py-0"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain"
        style={{ scrollbarWidth: 'thin' }}
      >
        <div
          className="flex flex-col items-center py-2"
          style={{ gap: DESIGN_GRID_GAP_PX }}
        >
          {rows.map((row, rowIndex) => {
            const rowHeight = rowHeights[rowIndex] ?? 0;

            return (
              <div
                key={row.map((item) => item.image).join('-')}
                className="flex w-full items-center justify-center"
                style={{
                  gap: DESIGN_GRID_GAP_PX,
                  minHeight: rowHeight > 0 ? rowHeight : undefined,
                }}
              >
                {row.map((item) => (
                  <DesignGridTile
                    key={item.image}
                    item={item}
                    imageHeight={rowHeight}
                    onSelect={handleClick}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
