'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

// ─── Location Data ─────────────────────────────────────────────

interface Location {
  name: string;
  label: string;
  position: [number, number];
  city: string;
  address?: string;
  phone?: string;
  isHQ: boolean;
}

const locations: Location[] = [
  {
    name: 'Singapore',
    label: 'Headquarters',
    position: [1.2966, 103.8558],
    city: 'Singapore',
    address: 'The Gateway East, 152 Beach Road, #10-07, Singapore 189720',
    phone: '+65 8830 2558',
    isHQ: true,
  },
  {
    name: 'Paris',
    label: 'European Office',
    position: [48.8622, 2.3486],
    city: 'Paris, France',
    address: '10 Rue de la Grande Truanderie, 75001 Paris, France',
    phone: '+33 6 28 43 56 05',
    isHQ: false,
  },
];

// ─── Custom Marker Icons ───────────────────────────────────────

const hqIcon = L.divIcon({
  className: 'leaflet-marker-hq',
  html: `
    <div class="rm-marker rm-marker--hq">
      <span class="rm-marker__pulse"></span>
      <span class="rm-marker__dot rm-marker__dot--hq"></span>
      <span class="rm-marker__badge">HQ</span>
    </div>
  `,
  iconSize: [52, 60],
  iconAnchor: [26, 30],
  popupAnchor: [0, -34],
});

const regionIcon = L.divIcon({
  className: 'leaflet-marker-region',
  html: `
    <div class="rm-marker rm-marker--region">
      <span class="rm-marker__glow"></span>
      <span class="rm-marker__dot rm-marker__dot--region"></span>
    </div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -18],
});

// ─── Map Controller ────────────────────────────────────────────
// Dynamically sets minZoom so the world tiles always fill the container
// (prevents the wrap/repeat at low zoom). Also fits all markers on load.

function MapController() {
  const map = useMap();

  useEffect(() => {
    function updateMinZoom() {
      const containerWidth = map.getContainer().offsetWidth;
      // At zoom N, world width = 256 * 2^N pixels.
      // We need 256 * 2^N >= containerWidth → N >= log2(containerWidth / 256)
      const safeMin = Math.ceil(Math.log2(containerWidth / 256));
      map.setMinZoom(safeMin);

      // If current zoom is below the new minimum, bump it up
      if (map.getZoom() < safeMin) {
        map.setZoom(safeMin, { animate: false });
      }
    }

    updateMinZoom();

    // Fit all markers. With only two pins defining the bounds corners, the
    // generous padding keeps the HQ badge (which overhangs the icon) unclipped.
    const bounds = L.latLngBounds(locations.map((loc) => loc.position));
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 5, animate: false });

    // Recalculate on resize so it stays correct
    map.on('resize', updateMinZoom);
    return () => {
      map.off('resize', updateMinZoom);
    };
  }, [map]);

  return null;
}

// ─── Map Component ─────────────────────────────────────────────

export default function GlobalReachMapInner() {
  return (
    <MapContainer
      center={[25, 53]}
      zoom={3}
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl={false}
      style={{ width: '100%', height: '100%', background: '#E5E1D6' }}
      className="rm-global-map"
      minZoom={2}
      maxZoom={8}
      maxBounds={[
        [-60, -140],
        [72, 160],
      ]}
      maxBoundsViscosity={1.0}
    >
      {/* Light gray tile layer — CartoDB Positron */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />

      <MapController />

      {/* Location markers */}
      {locations.map((loc) => (
        <Marker
          key={loc.name}
          position={loc.position}
          icon={loc.isHQ ? hqIcon : regionIcon}
        >
          <Popup className="rm-popup">
            <div className="rm-popup__content">
              <div className="rm-popup__header">
                <span className="rm-popup__name">{loc.name}</span>
                {loc.isHQ && <span className="rm-popup__hq-tag">HQ</span>}
              </div>
              {loc.label && <span className="rm-popup__label">{loc.label}</span>}
              <span className="rm-popup__city">{loc.city}</span>
              {loc.address && (
                <span className="rm-popup__address">{loc.address}</span>
              )}
              {loc.phone && (
                <span className="rm-popup__phone">{loc.phone}</span>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
