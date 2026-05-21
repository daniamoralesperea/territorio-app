'use client';

import { useState } from 'react';
import type { House } from './HouseSheet';

interface VecinoSheetProps {
  house: House;
  onClose: () => void;
  onSave: (vecino: { id: number; name: string; relation: string }) => void;
}

const RELACIONES = [
  { id: 'propietario', label: 'Propietario/a' },
  { id: 'inquilino',   label: 'Inquilino/a'   },
  { id: 'familia',     label: 'Vive con familia' },
] as const;
type Relacion = typeof RELACIONES[number]['id'];

export default function VecinoSheet({ house, onClose, onSave }: VecinoSheetProps) {
  const [nombre,    setNombre]    = useState('');
  const [relacion,  setRelacion]  = useState<Relacion>('propietario');
  const [nacimiento, setNacimiento] = useState('');
  const [celular,   setCelular]   = useState('');
  const [email,     setEmail]     = useState('');

  const canSave = nombre.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    const relacionLabel = RELACIONES.find(r => r.id === relacion)?.label ?? 'Propietario/a';
    onSave({
      id: Date.now(),
      name: nombre.trim(),
      relation: relacionLabel,
    });
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[1005]" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1006] flex flex-col" style={{ maxHeight: '92vh' }}>
        {/* Header */}
        <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Cancelar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Nuevo vecino</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-neutral-400" aria-label="Cerrar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Address strip */}
        <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-100 flex-shrink-0">
          <p className="text-xs text-neutral-500 text-center truncate">{house.address}</p>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto bg-white px-5 py-5 space-y-5 pb-32">
          {/* Nombre completo */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Nombre completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. María López García"
              autoFocus
              autoComplete="name"
              className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          {/* Relación con la casa */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-2">
              Relación con la casa
            </label>
            <div className="flex gap-2">
              {RELACIONES.map(r => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRelacion(r.id)}
                  className={`flex-1 py-2.5 px-2 rounded-xl border-2 text-xs font-semibold transition-all leading-tight text-center ${
                    relacion === r.id
                      ? 'border-primary-400 bg-primary-50 text-primary-700'
                      : 'border-neutral-200 bg-white text-neutral-600 active:bg-neutral-50'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fecha de nacimiento */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Fecha de nacimiento
              <span className="text-neutral-400 font-normal ml-1">(opcional)</span>
            </label>
            <input
              type="date"
              value={nacimiento}
              onChange={(e) => setNacimiento(e.target.value)}
              className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:border-primary-400"
            />
          </div>

          {/* Celular */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Celular
              <span className="text-neutral-400 font-normal ml-1">(opcional)</span>
            </label>
            <input
              type="tel"
              value={celular}
              onChange={(e) => setCelular(e.target.value)}
              placeholder="Ej. 987 654 321"
              autoComplete="tel"
              inputMode="tel"
              className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Correo electrónico
              <span className="text-neutral-400 font-normal ml-1">(opcional)</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ej. maria@correo.com"
              autoComplete="email"
              inputMode="email"
              className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
            />
          </div>
        </div>

        {/* Sticky bottom buttons */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-xl text-sm font-semibold text-neutral-600 border border-neutral-200 bg-white active:bg-neutral-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`flex-1 py-3.5 rounded-xl text-sm font-bold transition-all ${
              canSave
                ? 'bg-primary-500 text-white active:bg-primary-600'
                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
          >
            Guardar vecino
          </button>
        </div>
      </div>
    </>
  );
}
