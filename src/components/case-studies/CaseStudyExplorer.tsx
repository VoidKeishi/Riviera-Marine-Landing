'use client';

import { useState, useCallback, useSyncExternalStore } from 'react';
import { CaseStudyMap } from './CaseStudyMap';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

// Mirrors use-reduced-motion.ts — md+ gate so Leaflet never mounts in a
// hidden / zero-size container.
function useIsDesktop(): boolean {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia('(min-width: 768px)');
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    () => window.matchMedia('(min-width: 768px)').matches,
    () => false
  );
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  coordinates: [number, number]; // [lat, lng]
  mapZoom: number; // flyTo zoom — the two Singapore pins only separate at ~10
  client: string;
  equipment: string;
  problem: string;
  solution: string;
  valueAdd: string;
}

function LocationPill({ location }: { location: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-off-white)] px-3 py-1 text-xs font-semibold text-[var(--color-blue)]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3 w-3"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      {location}
    </span>
  );
}

/** Problem / Solution / Value-Add blocks — shared by the detail card and mobile cards. */
function StudyOutcome({ study, dense }: { study: CaseStudy; dense?: boolean }) {
  const blocks = [
    { label: 'Problem', text: study.problem },
    { label: 'Solution', text: study.solution },
    { label: 'Value-Add', text: study.valueAdd },
  ];
  return (
    <div className={dense ? 'space-y-2.5' : 'space-y-3'}>
      {blocks.map((block) => (
        <div key={block.label}>
          <p className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[var(--color-blue-royal)]">
            {block.label}
          </p>
          <p
            className={`mt-0.5 leading-relaxed text-[var(--color-text-body)] ${
              dense ? 'text-xs' : 'text-sm'
            }`}
          >
            {block.text}
          </p>
        </div>
      ))}
    </div>
  );
}

interface CaseStudyExplorerProps {
  studies: CaseStudy[];
}

export function CaseStudyExplorer({ studies }: CaseStudyExplorerProps) {
  const hasStudies = studies.length > 0;
  const [selected, setSelected] = useState<CaseStudy | null>(
    hasStudies ? studies[0] : null
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();

  const handleSelect = useCallback((study: CaseStudy) => {
    setSelected(study);
  }, []);

  if (!hasStudies) {
    return null;
  }

  return (
    <>
      {/* Mobile: stacked cards */}
      <div className="space-y-4 md:hidden">
        {studies.map((study) => (
          <div
            key={study.id}
            className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6 shadow-[0_1px_3px_rgba(11,7,51,0.06)]"
          >
            <LocationPill location={study.location} />
            <h3 className="mt-3 font-display text-lg font-bold leading-snug">
              {study.title}
            </h3>
            <dl className="mt-3 space-y-2 text-sm text-[var(--color-text-body)]">
              <div>
                <dt className="font-semibold text-[var(--color-text-primary)]">Client</dt>
                <dd>{study.client}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--color-text-primary)]">
                  Equipment
                </dt>
                <dd>{study.equipment}</dd>
              </div>
            </dl>
            <div className="mt-4 border-t border-[var(--color-grey-100)] pt-4">
              <StudyOutcome study={study} />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: interactive map — only mount at md+ so Leaflet never
          initialises inside a hidden / zero-size container */}
      {isDesktop && (
        <div
          className="relative h-[560px] overflow-hidden rounded-xl border border-[var(--color-grey-100)] bg-[#e8ecf0] shadow-[0_4px_24px_-4px_rgba(11,7,51,0.08)] lg:h-[620px]"
          role="application"
          aria-label="Interactive map of case study locations — use the legend to view each study's details"
        >
          {/* Full map background */}
          <div className="absolute inset-0">
            <CaseStudyMap
              studies={studies}
              selected={selected}
              onSelect={handleSelect}
            />
          </div>

          {/* Overlaid UI */}
          <div className="pointer-events-none absolute inset-0 z-[1000]">
            {/* Bottom-left: study detail card */}
            {selected && (
              <div className="pointer-events-auto absolute bottom-4 left-4 max-h-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg">
                <div
                  key={selected.id}
                  className="rounded-lg border border-[var(--color-grey-100)] bg-white/92 p-5 shadow-lg backdrop-blur-md"
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          animation:
                            'rm-cs-detail-slide-up 350ms cubic-bezier(0.22, 1, 0.36, 1) both',
                        }
                  }
                >
                  <LocationPill location={selected.location} />
                  <h3 className="mt-2.5 font-display text-lg font-bold leading-tight text-[var(--color-text-primary)]">
                    {selected.title}
                  </h3>
                  <dl className="mt-2.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-[var(--color-text-body)]">
                    <dt className="font-semibold text-[var(--color-text-primary)]">
                      Client
                    </dt>
                    <dd>{selected.client}</dd>
                    <dt className="font-semibold text-[var(--color-text-primary)]">
                      Equipment
                    </dt>
                    <dd>{selected.equipment}</dd>
                  </dl>
                  <div className="mt-3 border-t border-[var(--color-grey-100)] pt-3">
                    <StudyOutcome study={selected} dense />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom-right: legend selector */}
            <div className="pointer-events-auto absolute bottom-4 right-4">
              <div className="overflow-hidden rounded-lg border border-[var(--color-grey-100)] bg-white/90 shadow-lg backdrop-blur-md">
                <div className="border-b border-[var(--color-grey-100)] bg-[var(--color-off-white)]/60 px-3 py-1.5">
                  <span className="text-[9px] font-sans font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Case Studies
                  </span>
                </div>
                <div className="py-1">
                  {studies.map((study) => {
                    const isSelected = selected?.id === study.id;
                    return (
                      <button
                        key={study.id}
                        onClick={() => handleSelect(study)}
                        className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-sans transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:bg-[var(--color-blue-royal)]/5 ${
                          isSelected
                            ? 'bg-[var(--color-blue-royal)]/8 font-semibold text-[var(--color-blue-royal)]'
                            : 'text-[var(--color-text-body)] hover:bg-[var(--color-off-white)] hover:text-[var(--color-text-primary)]'
                        }`}
                        aria-pressed={isSelected}
                      >
                        <span
                          className={`h-2 w-2 flex-shrink-0 rounded-full transition-all duration-300 ${
                            isSelected
                              ? 'bg-[var(--color-blue-royal)] shadow-[0_0_0_2px_rgba(50,35,214,0.2)]'
                              : 'bg-[var(--color-periwinkle)]/60'
                          }`}
                        />
                        <span className="max-w-[200px] truncate">{study.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Detail-card entrance animation */}
          <style>{`
            @keyframes rm-cs-detail-slide-up {
              from { opacity: 0; transform: translateY(12px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
