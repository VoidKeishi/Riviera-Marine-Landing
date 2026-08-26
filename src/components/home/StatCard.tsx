'use client';

import { useRef, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

interface StatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  unit: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function StatCard({ label, value, prefix = '', suffix = '', unit }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [animatedCount, setAnimatedCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.unobserve(el);

          const duration = 1500;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);
            setAnimatedCount(Math.round(easedProgress * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, hasAnimated, prefersReducedMotion]);

  const displayCount = prefersReducedMotion ? value : animatedCount;

  return (
    <div ref={ref} className="flex h-full flex-col px-2 py-6 md:px-6">
      <span className="brass-rule w-6" aria-hidden="true" />
      <p className="stat-value mt-5 font-display text-4xl font-bold leading-none text-navy sm:text-5xl">
        {prefix}
        {displayCount}
        {suffix}
      </p>
      <p className="stat-unit mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-brass-deep">
        {unit}
      </p>
      <p className="stat-label mt-1 text-sm text-[var(--color-text-muted)]">
        {label}
      </p>
    </div>
  );
}
