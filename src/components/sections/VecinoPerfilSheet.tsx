'use client';

import { useState } from 'react';
import type { House } from './HouseSheet';
import EncuestaSeleccionSheet from './EncuestaSeleccionSheet';
import EncuestaSheet from './EncuestaSheet';

interface Vecino {
  id: number;
  name: string;
  relation: string;
}

interface VecinoPerfilSheetProps {
  house: House;
  vecino: Vecino;
  onClose: () => void;
  onEmpezarEncuesta: () => void;
  onNoEncontrado: () => void;
  onSaveObservacion?: (vecinoName: string, texto: string) => void;
  onEncuestaFinalizada?: (vecinoName: string, encuestaTitulo: string) => void;
}

const NOTAS_RAPIDAS = ['Amable', 'Interesado/a', 'No quiso hablar', 'Volver luego', 'Con niños', 'Ocupado/a'];

const RELACIONES = [
  { id: 'propietario', label: 'Propietario/a' },
  { id: 'inquilino',   label: 'Inquilino/a'   },
  { id: 'familia',     label: 'Vive con familia' },
] as const;
type Relacion = typeof RELACIONES[number]['id'];

function parseRelacion(relation: string): Relacion {
  const r = relation.toLowerCase();
  if (r.includes('inquilin')) return 'inquilino';
  if (r.includes('famil'))    return 'familia';
  return 'propietario';
}

export default function VecinoPerfilSheet({
  house,
  vecino,
  onClose,
  onEmpezarEncuesta,
  onNoEncontrado,
  onSaveObservacion,
  onEncuestaFinalizada,
}: VecinoPerfilSheetProps) {
  const [editMode, setEditMode]                     = useState(false);
  const [notas,    setNotas]                        = useState<string[]>([]);
  const [observaciones, setObservaciones]           = useState('');
  const [showEncuestaSelector, setShowEncuestaSelector] = useState(false);
  const [showEncuesta,         setShowEncuesta]         = useState(false);
  const [encuestaId,           setEncuestaId]           = useState<string | null>(null);
  const [savedObs,             setSavedObs]             = useState(false);

  // Edit fields
  const [editNombre,     setEditNombre]     = useState(vecino.name);
  const [editRelacion,   setEditRelacion]   = useState<Relacion>(parseRelacion(vecino.relation));
  const [editEmail,      setEditEmail]      = useState('');
  const [editTelefono,   setEditTelefono]   = useState('');
  const [editNacimiento, setEditNacimiento] = useState('');

  const toggleNota = (nota: string) =>
    setNotas(prev => prev.includes(nota) ? prev.filter(n => n !== nota) : [...prev, nota]);

  /** Persiste la observación (si hay texto) y luego ejecuta la acción de cierre */
  const saveAndRun = (action: () => void) => {
    if (observaciones.trim() && onSaveObservacion) {
      onSaveObservacion(editNombre, observaciones.trim());
    }
    action();
  };

  const handleGuardar = () => {
    // TODO: persist to state via callback; for now just close edit mode
    setEditMode(false);
  };

  /* ─── EDIT MODE ──────────────────────────────────────────── */
  if (editMode) {
    return (
      <>
        <div className="fixed inset-0 bg-black/60 z-[1007]" onClick={() => setEditMode(false)} />
        <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1008] flex flex-col" style={{ maxHeight: '92vh' }}>
          {/* Header */}
          <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
            <button onClick={() => setEditMode(false)} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Volver">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Editar vecino</h2>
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
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-32">
            {/* Nombre */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Nombre completo</label>
              <input
                type="text"
                value={editNombre}
                onChange={e => setEditNombre(e.target.value)}
                placeholder="Ej. María López García"
                autoFocus
                autoComplete="name"
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
              />
            </div>

            {/* Relación */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-2">Relación con la casa</label>
              <div className="flex flex-col gap-2">
                {RELACIONES.map(r => (
                  <button
                    key={r.id}
                    onClick={() => setEditRelacion(r.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all ${
                      editRelacion === r.id
                        ? 'border-primary-400 bg-primary-50 text-primary-700'
                        : 'border-neutral-200 bg-white text-neutral-700'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      editRelacion === r.id ? 'border-primary-500 bg-primary-500' : 'border-neutral-300'
                    }`}>
                      {editRelacion === r.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="text-sm font-medium">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Teléfono */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Teléfono <span className="text-neutral-400 font-normal">(opcional)</span>
              </label>
              <input
                type="tel"
                value={editTelefono}
                onChange={e => setEditTelefono(e.target.value)}
                placeholder="Ej. 987 654 321"
                autoComplete="tel"
                inputMode="tel"
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Correo electrónico <span className="text-neutral-400 font-normal">(opcional)</span>
              </label>
              <input
                type="email"
                value={editEmail}
                onChange={e => setEditEmail(e.target.value)}
                placeholder="Ej. maria@correo.com"
                autoComplete="email"
                inputMode="email"
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
              />
            </div>

            {/* Fecha de nacimiento */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Fecha de nacimiento <span className="text-neutral-400 font-normal">(opcional)</span>
              </label>
              <input
                type="date"
                value={editNacimiento}
                onChange={e => setEditNacimiento(e.target.value)}
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:border-primary-400"
              />
            </div>
          </div>

          {/* Sticky buttons */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3 flex gap-3">
            <button
              onClick={() => setEditMode(false)}
              className="flex-1 py-3.5 rounded-xl text-sm font-semibold text-neutral-600 border border-neutral-200 bg-white active:bg-neutral-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleGuardar}
              disabled={!editNombre.trim()}
              className={`flex-1 py-3.5 rounded-xl text-sm font-bold transition-all ${
                editNombre.trim()
                  ? 'bg-primary-500 text-white active:bg-primary-600'
                  : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
              }`}
            >
              Guardar cambios
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ─── PROFILE MODE ───────────────────────────────────────── */
  const relacionLabel = RELACIONES.find(r => r.id === editRelacion)?.label ?? vecino.relation;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[1007]" onClick={() => saveAndRun(onClose)} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1008] flex flex-col" style={{ maxHeight: '92vh' }}>
        {/* Header */}
        <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
          <button onClick={() => saveAndRun(onClose)} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Volver">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2 className="flex-1 text-center text-base font-bold text-neutral-900 truncate px-2">{editNombre}</h2>
          <button onClick={() => saveAndRun(onClose)} className="w-8 h-8 flex items-center justify-center text-neutral-400" aria-label="Cerrar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Address strip */}
        <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-100 flex-shrink-0">
          <p className="text-xs text-neutral-500 text-center truncate">{house.address}</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 pb-10">
          {/* Avatar + identity + edit button */}
          <div className="relative flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-xl font-bold text-primary-700">
              {editNombre.charAt(0)}
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-neutral-900">{editNombre}</p>
              <p className="text-sm text-neutral-500">{relacionLabel}</p>
            </div>
            {/* Edit button */}
            <button
              onClick={() => setEditMode(true)}
              className="absolute top-0 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-xs font-semibold text-neutral-500 active:bg-neutral-50 transition-colors"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Editar
            </button>
          </div>

          {/* Primary actions */}
          <div className="space-y-3">
            <button
              onClick={() => setShowEncuestaSelector(true)}
              className="w-full py-4 rounded-xl text-sm font-bold bg-primary-500 text-white active:bg-primary-600 transition-all"
            >
              Empezar encuesta
            </button>
            <button
              onClick={() => saveAndRun(onNoEncontrado)}
              className="w-full py-4 rounded-xl text-sm font-bold border-2 border-neutral-200 text-neutral-600 bg-white active:bg-neutral-50 transition-all"
            >
              Vecino no se encuentra
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-100" />

          {/* Notas rápidas */}
          <div>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Notas rápidas</p>
            <div className="flex flex-wrap gap-2">
              {NOTAS_RAPIDAS.map(nota => (
                <button
                  key={nota}
                  onClick={() => toggleNota(nota)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                    notas.includes(nota)
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'bg-white border-neutral-200 text-neutral-600'
                  }`}
                >
                  {nota}
                </button>
              ))}
            </div>
          </div>

          {/* Observaciones */}
          <div>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Observaciones</p>
            <textarea
              value={observaciones}
              onChange={e => { setObservaciones(e.target.value); if (savedObs) setSavedObs(false); }}
              placeholder="Escribe cualquier detalle sobre este vecino..."
              rows={3}
              className="w-full border border-neutral-200 rounded-xl p-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400 resize-none"
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={() => {
                  if (observaciones.trim() && onSaveObservacion) {
                    onSaveObservacion(editNombre, observaciones.trim());
                    setObservaciones('');
                    setSavedObs(true);
                    setTimeout(() => setSavedObs(false), 2000);
                  }
                }}
                disabled={!observaciones.trim()}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  savedObs
                    ? 'bg-green-50 text-green-600 border border-green-200'
                    : observaciones.trim()
                    ? 'bg-primary-500 text-white active:bg-primary-600'
                    : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                }`}
              >
                {savedObs ? (
                  <>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Guardado
                  </>
                ) : (
                  'Guardar comentario'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEncuestaSelector && (
        <EncuestaSeleccionSheet
          house={house}
          vecinoName={editNombre}
          onClose={() => setShowEncuestaSelector(false)}
          onEmpezar={(id) => {
            setShowEncuestaSelector(false);
            setEncuestaId(id);
            setShowEncuesta(true);
          }}
        />
      )}

      {showEncuesta && encuestaId && (
        <EncuestaSheet
          house={house}
          vecinoName={editNombre}
          encuestaId={encuestaId}
          onClose={() => setShowEncuesta(false)}
          onFinalizar={(titulo) => {
            setShowEncuesta(false);
            onEncuestaFinalizada?.(editNombre, titulo);
            saveAndRun(onEmpezarEncuesta);
          }}
        />
      )}
    </>
  );
}
