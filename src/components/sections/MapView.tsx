'use client';

import { useEffect } from 'react';
import type { Map as LeafletMap } from 'leaflet';

// Sector 17 - Coordenadas reales (Lima, San Martín de Porres)
const SECTOR_BOUNDS = [
  [-11.9920, -77.0940],
  [-11.9920, -77.0820],
  [-12.0020, -77.0820],
  [-12.0020, -77.0940],
] as [number, number][];

const SECTOR_CENTER: [number, number] = [-11.9970, -77.0880];

const STREETS = [
  'Jr. Los Álamos', 'Jr. Pilar Lara', 'Av. Perú', 'Calle Las Flores',
  'Jr. San Martín', 'Calle Los Pinos', 'Jr. Primavera', 'Av. Universitaria',
  'Jr. Las Begonias', 'Calle Los Olivos', 'Jr. Los Girasoles', 'Av. Lima',
];

// Use deterministic positions so the map is stable across renders
const HOUSES = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  lat: -11.9925 + ((i * 7 + 3) % 90) / 10000,
  lng: -77.0935 + ((i * 11 + 5) % 110) / 10000,
  status: (i < 12 ? 'visitada' : i < 18 ? 'intento' : 'pendiente') as 'visitada' | 'intento' | 'pendiente',
  address: `${STREETS[i % STREETS.length]} ${100 + (i * 17) % 900}`,
  sector: 'Sector 17',
}));

const STATUS_COLORS: Record<string, string> = {
  visitada: '#22c55e',
  intento:  '#f59e0b',
  pendiente: '#9ca3af',
};

interface MapViewProps {
  onHouseClick?: (house: typeof HOUSES[0]) => void;
}

export default function MapView({ onHouseClick }: MapViewProps) {
  useEffect(() => {
    let map: LeafletMap | null = null;

    const initMap = async () => {
      const L = (await import('leaflet')).default;

      // Fix default icon paths
      // @ts-ignore
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const container = document.getElementById('leaflet-map');
      if (!container || container.getAttribute('data-initialized')) return;
      container.setAttribute('data-initialized', 'true');

      map = L.map('leaflet-map', {
        center: SECTOR_CENTER,
        zoom: 16,
        zoomControl: false,
      });

      // OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      // Zoom control — top right
      L.control.zoom({ position: 'topright' }).addTo(map);

      // Sector polygon
      L.polygon(SECTOR_BOUNDS, {
        color: '#22c55e',
        weight: 2.5,
        fillColor: '#22c55e',
        fillOpacity: 0.06,
      }).addTo(map);

      // Sector label
      L.marker(SECTOR_CENTER, {
        icon: L.divIcon({
          className: '',
          html: `<div style="
            background: white;
            border: 1px solid #d1d5db;
            border-radius: 4px;
            padding: 2px 6px;
            font-size: 11px;
            font-weight: 700;
            color: #374151;
            white-space: nowrap;
            box-shadow: 0 1px 3px rgba(0,0,0,0.15);
          ">SECTOR 17</div>`,
          iconAnchor: [30, 10],
        }),
        interactive: false,
      }).addTo(map);

      // House markers
      HOUSES.forEach((house) => {
        const color = STATUS_COLORS[house.status];
        const marker = L.marker([house.lat, house.lng], {
          icon: L.divIcon({
            className: '',
            html: `<div style="
              width: 14px;
              height: 14px;
              border-radius: 50%;
              background: ${color};
              border: 2px solid white;
              box-shadow: 0 1px 3px rgba(0,0,0,0.3);
              cursor: pointer;
            "></div>`,
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          }),
        });

        marker.on('click', () => {
          onHouseClick?.(house);
        });

        marker.bindPopup(`
          <div style="font-size:13px; min-width:120px">
            <strong>${house.address}</strong><br/>
            <span style="color:${color}; font-weight:600; text-transform:capitalize">${house.status}</span>
          </div>
        `, { offset: [0, -4] });

        marker.addTo(map!);
      });
    };

    initMap();

    return () => {
      const container = document.getElementById('leaflet-map');
      if (container) container.removeAttribute('data-initialized');
      map?.remove();
    };
  }, []);

  return (
    <>
      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <div id="leaflet-map" className="w-full h-full" />
    </>
  );
}
