'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useLocale } from '@/lib/locale';

export function HomeSection() {
  const { locale } = useLocale();
  const pupilRef = useRef<SVGPathElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingStartAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrame: number | undefined;

    const lookAtPointer = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;

      const x = ((event.clientX / window.innerWidth) - 0.5) * 48;
      const y = ((event.clientY / window.innerHeight) - 0.5) * 36;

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
    const drawingStartArea = drawingStartAreaRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const colors = ['#DDA2EC', '#CBED8E', '#97E4BF'];
    type StrokeLayer = { canvas: HTMLCanvasElement; releasedAt?: number };
    const layers: StrokeLayer[] = [];
    let colorIndex = 0;
    let activeLayer: StrokeLayer | undefined;
    let activeContext: CanvasRenderingContext2D | undefined;
    let activePointerId: number | undefined;
    let erasing = false;
    let erasePoint: { x: number; y: number } | undefined;
    let renderFrame: number | undefined;

    const createLayer = () => {
      const layerCanvas = document.createElement('canvas');
      layerCanvas.width = canvas.width;
      layerCanvas.height = canvas.height;
      return { canvas: layerCanvas };
    };

    const render = (time: number) => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (let index = layers.length - 1; index >= 0; index -= 1) {
        const layer = layers[index];
        let opacity = 1;
        if (layer.releasedAt !== undefined) {
          const elapsed = time - layer.releasedAt;
          opacity = elapsed <= 4000 ? 1 : Math.max(0, 1 - (elapsed - 4000) / 1000);
          if (opacity === 0) {
            layers.splice(index, 1);
            continue;
          }
        }
        context.globalAlpha = opacity;
        context.drawImage(layer.canvas, 0, 0);
      }
      context.globalAlpha = 1;
      renderFrame = layers.some((layer) => layer.releasedAt !== undefined)
        ? requestAnimationFrame(render)
        : undefined;
    };

    const requestRender = () => {
      if (renderFrame === undefined) renderFrame = requestAnimationFrame(render);
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      const oldWidth = canvas.width;
      const oldHeight = canvas.height;
      const oldRatio = window.devicePixelRatio || 1;
      const snapshots = layers.map((layer) => {
        const snapshot = document.createElement('canvas');
        snapshot.width = layer.canvas.width;
        snapshot.height = layer.canvas.height;
        snapshot.getContext('2d')?.drawImage(layer.canvas, 0, 0);
        return snapshot;
      });
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      context.setTransform(1, 0, 0, 1, 0, 0);
      layers.forEach((layer, index) => {
        layer.canvas.width = canvas.width;
        layer.canvas.height = canvas.height;
        const layerContext = layer.canvas.getContext('2d');
        layerContext?.setTransform(ratio, 0, 0, ratio, 0, 0);
        if (oldWidth && oldHeight) layerContext?.drawImage(snapshots[index], 0, 0, oldWidth / oldRatio, oldHeight / oldRatio);
      });
      if (activeLayer) activeContext = activeLayer.canvas.getContext('2d') ?? undefined;
      requestRender();
    };

    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const startStroke = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.currentTarget === canvas) return;
      if (activePointerId !== undefined) return;
      if (event.button !== 0 && event.button !== 2) return;
      if (event.pointerType !== 'touch') event.preventDefault();
      activePointerId = event.pointerId;
      activeLayer = undefined;
      activeContext = undefined;
      erasing = event.button === 2;
      if (!erasing) {
        activeLayer = createLayer();
        layers.unshift(activeLayer);
        activeContext = activeLayer.canvas.getContext('2d') ?? undefined;
        if (!activeContext) return;
        activeContext.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
        activeContext.globalCompositeOperation = 'source-over';
        activeContext.strokeStyle = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
      }
      const { x, y } = point(event);
      erasePoint = { x, y };
      if (erasing) eraseAt(x, y);
      else if (activeContext) {
        activeContext.lineWidth = 7;
        activeContext.lineCap = 'round';
        activeContext.lineJoin = 'round';
        activeContext.beginPath();
        activeContext.moveTo(x, y);
        activeContext.lineTo(x + 0.01, y + 0.01);
        activeContext.stroke();
        requestRender();
      }
      canvas.setPointerCapture(event.pointerId);
    };

    const eraseAt = (x: number, y: number) => {
      for (const layer of layers) {
        const layerContext = layer.canvas.getContext('2d');
        if (!layerContext) continue;
        layerContext.globalCompositeOperation = 'destination-out';
        layerContext.lineWidth = 30;
        layerContext.lineCap = 'round';
        layerContext.beginPath();
        if (erasePoint) layerContext.moveTo(erasePoint.x, erasePoint.y);
        else layerContext.moveTo(x, y);
        layerContext.lineTo(x, y);
        layerContext.stroke();
        layerContext.globalCompositeOperation = 'source-over';
      }
      erasePoint = { x, y };
      requestRender();
    };

    const continueStroke = (event: PointerEvent) => {
      if (event.pointerId !== activePointerId) return;
      if (!activeLayer && !erasing) return;
      const { x, y } = point(event);
      if (erasing) eraseAt(x, y);
      else if (activeContext) {
        activeContext.lineTo(x, y);
        activeContext.stroke();
        requestRender();
      }
    };

    const endStroke = (event: PointerEvent) => {
      if (event.pointerId !== activePointerId) return;
      if (activeLayer) activeLayer.releasedAt = performance.now();
      activeLayer = undefined;
      activeContext = undefined;
      activePointerId = undefined;
      erasing = false;
      erasePoint = undefined;
      requestRender();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('pointerdown', startStroke);
    drawingStartArea?.addEventListener('pointerdown', startStroke);
    canvas.addEventListener('pointermove', continueStroke);
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    canvas.addEventListener('lostpointercapture', endStroke);
    canvas.addEventListener('contextmenu', (event) => event.preventDefault());
    return () => {
      if (renderFrame !== undefined) cancelAnimationFrame(renderFrame);
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('pointerdown', startStroke);
      drawingStartArea?.removeEventListener('pointerdown', startStroke);
      canvas.removeEventListener('pointermove', continueStroke);
      canvas.removeEventListener('pointerup', endStroke);
      canvas.removeEventListener('pointercancel', endStroke);
      canvas.removeEventListener('lostpointercapture', endStroke);
    };
  }, []);

  return (
    <section
      id="home"
      className="home-section relative z-10 h-[calc(100dvh_-_var(--site-header-height))] min-h-[calc(100dvh_-_var(--site-header-height))] snap-start snap-always"
    >
      <div aria-hidden className="pointer-events-none absolute right-[-167.9%] top-[-255.1%] h-[340.2%] w-[415.8%] sm:right-[-107.42%] sm:top-[-302.35%] sm:h-[434.7%] sm:w-[294.84%]">
        <Image
          src="/images/Ellipse_Blue.svg"
          alt=""
          fill
          priority
          className="object-contain object-right"
        />
      </div>
      <h1 className="home-title absolute bottom-[calc(8rem+env(safe-area-inset-bottom))] right-[4%] z-10 text-right font-satoshi text-[0.8925rem] font-normal leading-[1.25] tracking-normal text-[#1B102B] sm:bottom-[5%] sm:text-[clamp(1.05rem,1.575vw,1.425rem)]">
        {locale === 'pt' ? 'designer gráfica' : 'graphic designer'}<br />
        {locale === 'pt' ? 'artista visual' : 'visual artist'}
      </h1>
      <div className="home-eye absolute bottom-[calc(8rem+env(safe-area-inset-bottom))] right-[5%] h-[49.3%] w-[74.8%] sm:bottom-[5%] sm:right-[4%] sm:h-[59.5%] sm:w-[59.5%]">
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
        className="absolute inset-0 z-20 h-full w-full touch-pan-y"
      />
      <div
        ref={drawingStartAreaRef}
        aria-hidden
        className="home-drawing-start-area absolute left-0 top-0 z-30 h-[max(0px,calc(100%_-_8rem_-_env(safe-area-inset-bottom)_-_min(49.3%,45.83vw)))] w-full touch-none sm:hidden"
      />
    </section>
  );
}
