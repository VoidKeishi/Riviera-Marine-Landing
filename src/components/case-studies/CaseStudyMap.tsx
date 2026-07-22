'use client';

import dynamic from 'next/dynamic';
import type { CaseStudy } from './CaseStudyExplorer';

interface CaseStudyMapProps {
  studies: CaseStudy[];
  selected: CaseStudy | null;
  onSelect: (study: CaseStudy) => void;
}

const MapComponent = dynamic(() => import('./CaseStudyMapInner'), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

function MapSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#e8ecf0]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[rgba(50,35,214,0.15)] border-t-[var(--color-blue-royal)]" />
        <span className="text-sm font-sans text-[var(--color-text-muted)]">
          Loading map…
        </span>
      </div>
    </div>
  );
}

export function CaseStudyMap({ studies, selected, onSelect }: CaseStudyMapProps) {
  return (
    <div className="h-full w-full">
      <MapComponent studies={studies} selected={selected} onSelect={onSelect} />
    </div>
  );
}
