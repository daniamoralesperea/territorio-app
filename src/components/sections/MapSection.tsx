'use client';

import dynamic from 'next/dynamic';
import type { House } from './HouseSheet';

const MapView = dynamic(() => import('./MapView'), { ssr: false });

interface SectorInfo {
  name: string;
  households: number;
  visited: number;
  pending: number;
  visitPercentage: number;
}

interface MapSectionProps {
  sector: SectorInfo;
  onHouseSelect: (house: House) => void;
}

export default function MapSection({ sector: _, onHouseSelect }: MapSectionProps) {
  return (
    <div className="flex-1 relative overflow-hidden">
      <MapView onHouseClick={onHouseSelect} />

      {/* Legend */}
      <div className="absolute bottom-4 left-3 bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-md z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-success-500 border-2 border-white shadow-sm" />
            <span className="text-xs text-neutral-600">Visitada</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-warning-500 border-2 border-white shadow-sm" />
            <span className="text-xs text-neutral-600">Intento</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-neutral-400 border-2 border-white shadow-sm" />
            <span className="text-xs text-neutral-600">Pendiente</span>
          </div>
        </div>
      </div>
    </div>
  );
}
