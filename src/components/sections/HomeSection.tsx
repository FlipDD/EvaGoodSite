'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

export function HomeSection() {
  const pupilRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    let animationFrame: number | undefined;

    const lookAtPointer = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;

      const x = ((event.clientX / window.innerWidth) - 0.5) * 24;
      const y = ((event.clientY / window.innerHeight) - 0.5) * 18;

      if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        pupilRef.current?.setAttribute('transform', `translate(${x} ${y})`);
      });
    };

    window.addEventListener('pointermove', lookAtPointer);
    return () => {
      window.removeEventListener('pointermove', lookAtPointer);
      if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative z-10 h-[calc(100dvh_-_var(--site-header-height))] min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always"
    >
      <div className="absolute bottom-[calc(5rem+env(safe-area-inset-bottom))] right-0 h-[60%] w-[88%] sm:bottom-0 sm:h-[70%] sm:w-[70%]">
        <ScrollReveal className="h-full w-full">
        <div className="relative w-full h-full">
          <Image
            src="/images/yeyeolho-base.svg"
            alt="Yé-Yé eye logo"
            fill
            className="object-contain"
            style={{ objectPosition: 'right bottom' }}
            priority
          />
          <svg
            viewBox="0 0 1118 685"
            preserveAspectRatio="xMaxYMax meet"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden
          >
            <defs>
              <clipPath id="home-eye-aperture" clipPathUnits="userSpaceOnUse">
                <path d="M10.4658 656.702C66.521 519.117 534.476 821.787 760.914 250.422L540.596 261.244L256.151 362.548L79.4705 515.568L10.4658 656.702Z" />
              </clipPath>
            </defs>
            <path
              ref={pupilRef}
              d="M409.065 504.171C488.078 504.171 552.13 440.109 552.13 361.085C552.13 282.061 488.078 218 409.065 218C330.052 218 266 282.061 266 361.085C266 440.109 330.052 504.171 409.065 504.171Z"
              fill="#1B102B"
              clipPath="url(#home-eye-aperture)"
              transform="translate(0 0)"
            />
          </svg>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
