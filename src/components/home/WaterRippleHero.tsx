'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';
import { RippleEngine } from '@/components/home/water-ripple-engine';

/* Full-bleed water hero. Layering (bottom → top):
   1. Static <Image priority> — the LCP element, never unmounted.
   2. WebGL canvas rendering the same photo with an interactive ripple
      simulation; fades in over the image once the texture is ready.
   3. Navy scrim — above the canvas so ripples distort the photo only and
      text contrast stays constant.
   4. Server-rendered hero copy passed as children. */

const HERO_IMAGE = '/images/hero-offshore.jpg';

export function WaterRippleHero({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let engine: RippleEngine;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let ambientTimer: ReturnType<typeof setTimeout> | null = null;
    let userInteracted = false;
    let visible = true;

    // Gentle automatic drops so the effect is discoverable without
    // interaction; stops permanently on the first pointer event.
    const ambientDrop = () => {
      if (userInteracted || document.hidden || !visible) return;
      const rect = section.getBoundingClientRect();
      // Bias to the right two-thirds, where the photo is least covered by text.
      const x = rect.width * (0.35 + Math.random() * 0.6);
      const y = rect.height * (0.2 + Math.random() * 0.6);
      engine.drop(x, y, 16, 0.02);
    };
    const scheduleAmbient = () => {
      if (userInteracted) return;
      ambientTimer = setTimeout(() => {
        ambientDrop();
        scheduleAmbient();
      }, 7000 + Math.random() * 4000);
    };

    try {
      engine = new RippleEngine({
        canvas,
        imageUrl: HERO_IMAGE,
        onReady: () => {
          setCanvasReady(true);
          [600, 1400, 2400].forEach((delay) => {
            timers.push(setTimeout(ambientDrop, delay));
          });
          scheduleAmbient();
        },
      });
    } catch {
      return; // no WebGL / no float FBO — static image stays
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) engine.start();
        else engine.stop();
      },
      { threshold: 0.05 },
    );
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) engine.stop();
      else if (visible) engine.start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(section);

    // Distance-throttled pointer trail: pointermove fires at 120+ Hz; only
    // drop after >5px of travel. Listeners live on the section so ripples
    // also appear when the pointer is over the copy/CTAs.
    let last: { x: number; y: number } | null = null;
    const localPoint = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = localPoint(e);
      if (last && Math.hypot(p.x - last.x, p.y - last.y) < 5) return;
      last = p;
      userInteracted = true;
      engine.drop(p.x, p.y, 10, 0.014);
    };
    const onDown = (e: PointerEvent) => {
      const p = localPoint(e);
      userInteracted = true;
      engine.drop(p.x, p.y, 18, 0.035);
    };
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerdown', onDown, { passive: true });

    return () => {
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerdown', onDown);
      timers.forEach(clearTimeout);
      if (ambientTimer) clearTimeout(ambientTimer);
      engine.destroy();
      setCanvasReady(false);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[88svh] max-h-[920px] min-h-[560px] w-full overflow-hidden bg-navy"
    >
      <Image
        src={HERO_IMAGE}
        alt="Offshore wind farm installation with heavy-lift crane vessel at sea"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 z-10 h-full w-full transition-opacity duration-[var(--duration-smooth)] ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'linear-gradient(to right, rgba(7,26,43,0.78) 0%, rgba(7,26,43,0.45) 55%, rgba(7,26,43,0.20) 100%), linear-gradient(to top, rgba(7,26,43,0.55) 0%, transparent 40%)',
        }}
      />

      <div className="relative z-30 flex h-full items-center pt-18">
        {children}
      </div>
    </section>
  );
}
