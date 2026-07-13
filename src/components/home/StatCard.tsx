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
    <div
      ref={ref}
      className="flex h-full flex-col rounded-xl border border-[var(--color-grey-100)] bg-white p-6 sm:p-8 transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-1 hover:shadow-lg"
    >
      <p className="text-base font-sans font-semibold text-[var(--color-text-primary)]">
        {label}
      </p>
      <p className="mt-auto pt-8 text-right font-display text-5xl md:text-6xl font-bold leading-none text-[var(--color-ink)]">
        {prefix}
        {displayCount}
        {suffix}
      </p>
      <div className="mt-4 border-b border-[var(--color-grey-300)]" />
      <p className="mt-2 text-right text-sm text-[var(--color-text-muted)]">
        {unit}
      </p>
    </div>
  );
}
