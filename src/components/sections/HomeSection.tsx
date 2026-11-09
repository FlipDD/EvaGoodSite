'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

export function HomeSection() {
  const pupilRef = useRef<SVGPathElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);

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

  useEffect(() => {
    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const colors = ['#DDA2EC', '#CBED8E', '#97E4BF'];
    let colorIndex = 0;
    let drawing = false;
    let erasing = false;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      const previous = document.createElement('canvas');
      previous.width = canvas.width;
      previous.height = canvas.height;
      previous.getContext('2d')?.drawImage(canvas, 0, 0);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (previous.width && previous.height) {
        context.drawImage(previous, 0, 0, previous.width / ratio, previous.height / ratio);
      }
    };

    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const startStroke = (event: PointerEvent) => {
      if (event.button !== 0 && event.button !== 2) return;
      event.preventDefault();
      drawing = event.button === 0;
      erasing = event.button === 2;
      if (drawing) {
        context.globalCompositeOperation = 'source-over';
        context.strokeStyle = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
      } else {
        context.globalCompositeOperation = 'destination-out';
      }
      context.lineWidth = erasing ? 30 : 7;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      const { x, y } = point(event);
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 0.01, y + 0.01);
      context.stroke();
      canvas.setPointerCapture(event.pointerId);
    };

    const continueStroke = (event: PointerEvent) => {
      if (!drawing && !erasing) return;
      const { x, y } = point(event);
      context.lineTo(x, y);
      context.stroke();
    };

    const endStroke = () => {
      drawing = false;
      erasing = false;
      context.closePath();
      context.globalCompositeOperation = 'source-over';
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('pointerdown', startStroke);
    canvas.addEventListener('pointermove', continueStroke);
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    canvas.addEventListener('contextmenu', (event) => event.preventDefault());
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('pointerdown', startStroke);
      canvas.removeEventListener('pointermove', continueStroke);
      canvas.removeEventListener('pointerup', endStroke);
      canvas.removeEventListener('pointercancel', endStroke);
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
      <canvas
        ref={drawingCanvasRef}
        aria-label="Draw on the landing page with the left mouse button; erase with the right mouse button"
        className="absolute inset-0 z-20 h-full w-full touch-none"
      />
    </section>
  );
}
