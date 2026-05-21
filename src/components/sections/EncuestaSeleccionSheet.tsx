'use client';

import { useState } from 'react';
import type { House } from './HouseSheet';

const ENCUESTAS = [
  { id: 'bienestar',  label: 'Encuesta de bienestar familiar',   desc: '12 preguntas · ~8 min'  },
  { id: 'servicios',  label: 'Encuesta de servicios básicos',    desc: '8 preguntas · ~5 min'   },
  { id: 'electoral',  label: 'Encuesta electoral 2025',          desc: '10 preguntas · ~6 min'  },
  { id: 'salud',      label: 'Encuesta de salud y nutrición',    desc: '15 preguntas · ~10 min' },
];

interface EncuestaSeleccionSheetProps {
  house: House;
  vecinoName: string;
  onClose: () => void;
  onEmpezar: (encuestaId: string) => void;
}

export default function EncuestaSeleccionSheet({
  house,
  vecinoName,
  onClose,
  onEmpezar,
}: EncuestaSeleccionSheetProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[1009]" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1010] flex flex-col" style={{ maxHeight: '92vh' }}>
        {/* Header */}
        <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-neutral-500"
            aria-label="Volver"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Selecciona encuesta</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-neutral-400"
            aria-label="Cerrar"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Address + vecino strip */}
        <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-100 flex-shrink-0">
          <p className="text-xs text-neutral-500 text-center truncate">
            {house.address} · {vecinoName}
          </p>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-32">
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Encuesta a realizar
          </p>
          <div className="space-y-3">
            {ENCUESTAS.map(e => (
              <button
                key={e.id}
                onClick={() => setSelected(e.id)}
                className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 text-left transition-all ${
                  selected === e.id
                    ? 'border-primary-400 bg-primary-50'
                    : 'border-neutral-200 bg-white active:bg-neutral-50'
                }`}
              >
                {/* Radio indicator */}
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selected === e.id ? 'border-primary-500 bg-primary-500' : 'border-neutral-300 bg-white'
                }`}>
                  {selected === e.id && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold leading-snug ${
                    selected === e.id ? 'text-primary-700' : 'text-neutral-800'
                  }`}>
                    {e.label}
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5">{e.desc}</p>
                </div>

                {/* Checkmark when selected */}
                {selected === e.id && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b9eff" strokeWidth="2.5" strokeLinecap="round" className="flex-shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3">
          <button
            disabled={!selected}
            onClick={() => selected && onEmpezar(selected)}
            className={`w-full py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all ${
              selected
                ? 'bg-primary-500 text-white active:bg-primary-600'
                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
          >
            Empezar
          </button>
        </div>
      </div>
    </>
  );
}
