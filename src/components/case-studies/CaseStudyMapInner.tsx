'use client';

import { MapContainer, TileLayer, Marker, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useCallback, useRef } from 'react';
import type { CaseStudy } from './CaseStudyExplorer';

interface CaseStudyMapInnerProps {
  studies: CaseStudy[];
  selected: CaseStudy | null;
  onSelect: (study: CaseStudy) => void;
}

function createStudyIcon(isSelected: boolean): L.DivIcon {
  const cls = isSelected ? 'rm-cs-marker rm-cs-marker--selected' : 'rm-cs-marker';
  return L.divIcon({
    className: `leaflet-marker-cs${isSelected ? '-selected' : ''}`,
    html: `
      <div class="${cls}">
        ${isSelected ? '<span class="rm-cs-marker__ring"></span>' : '<span class="rm-cs-marker__glow"></span>'}
        <span class="rm-cs-marker__dot${isSelected ? ' rm-cs-marker__dot--selected' : ''}"></span>
      </div>
    `,
    iconSize: isSelected ? [44, 44] : [32, 32],
    iconAnchor: isSelected ? [22, 22] : [16, 16],
  });
}

interface MapControllerProps {
  studies: CaseStudy[];
  selected: CaseStudy | null;
}

function MapController({ studies, selected }: MapControllerProps) {
  const map = useMap();
  const initialFitDone = useRef(false);
  // The first selection is the default one — keep the fitted overview and only
  // fly when the selection actually changes. (Compared by id, not effect run
  // count: StrictMode runs effects twice in dev.)
  const lastFlownId = useRef<string | null>(selected ? selected.id : null);

  useEffect(() => {
    function updateMinZoom() {
      const containerWidth = map.getContainer().offsetWidth;
      const safeMin = Math.ceil(Math.log2(containerWidth / 256));
      map.setMinZoom(safeMin);
      if (map.getZoom() < safeMin) {
        map.setZoom(safeMin, { animate: false });
      }
    }

    updateMinZoom();

    if (!initialFitDone.current && studies.length > 0) {
      const bounds = L.latLngBounds(
        studies.map((s) => [s.coordinates[0], s.coordinates[1]] as [number, number])
      );
      map.fitBounds(bounds, { padding: [60, 80], maxZoom: 6, animate: false });
      initialFitDone.current = true;
    }

    map.on('resize', updateMinZoom);
    return () => {
      map.off('resize', updateMinZoom);
    };
  }, [map, studies]);

  useEffect(() => {
    if (!selected || selected.id === lastFlownId.current) return;
    lastFlownId.current = selected.id;
    map.flyTo([selected.coordinates[0], selected.coordinates[1]], selected.mapZoom, {
      duration: 1.0,
      easeLinearity: 0.25,
    });
  }, [selected, map]);

  return null;
}

export default function CaseStudyMapInner({
  studies,
  selected,
  onSelect,
}: CaseStudyMapInnerProps) {
  const handleMarkerClick = useCallback(
    (study: CaseStudy) => {
      onSelect(study);
    },
    [onSelect]
  );

  return (
    <MapContainer
      center={[7, 102]}
      zoom={5}
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl={false}
      style={{ width: '100%', height: '100%', background: '#E5E1D6' }}
      className="rm-cs-map"
      minZoom={2}
      maxZoom={12}
      maxBounds={[
        [-65, -170],
        [78, 190],
      ]}
      maxBoundsViscosity={1.0}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />

      <ZoomControl position="topright" />

      <MapController studies={studies} selected={selected} />

      {studies.map((study) => {
        const isSelected = selected?.id === study.id;
        return (
          <Marker
            key={study.id}
            position={[study.coordinates[0], study.coordinates[1]]}
            icon={createStudyIcon(isSelected)}
            eventHandlers={{
              click: () => handleMarkerClick(study),
            }}
          />
        );
      })}
    </MapContainer>
  );
}
