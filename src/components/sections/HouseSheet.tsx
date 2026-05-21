'use client';

import { useState } from 'react';
import VecinoSheet from './VecinoSheet';
import VecinoPerfilSheet from './VecinoPerfilSheet';

export interface House {
  id: number;
  address: string;
  status: 'visitada' | 'intento' | 'pendiente';
  sector: string;
}

interface HistorialEntry {
  id: number;
  vecinoName: string;
  texto: string;
  fecha: Date;
}

interface EncuestaRecord {
  id: number;
  vecinoId: number;
  vecinoName: string;
  encuestaTitulo: string;
  fecha: Date;
}

function formatFecha(d: Date): string {
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  const time = d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  if (isToday) return `Hoy, ${time}`;
  return d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' }) + `, ${time}`;
}

const STATUS_CONFIG = {
  visitada:  { dot: 'bg-success-500',  text: 'text-success-600',  label: 'Visitada'        },
  intento:   { dot: 'bg-warning-500',  text: 'text-warning-600',  label: 'Intento fallido' },
  pendiente: { dot: 'bg-neutral-400',  text: 'text-neutral-500',  label: 'Pendiente'       },
};

export interface Contact {
  id: number;
  name: string;
  relation: string;
}

interface HouseSheetProps {
  house: House;
  contacts: Contact[];
  onAddContact?: (contact: Contact) => void;
  onClose: () => void;
  onVisitar: () => void;
}

export default function HouseSheet({ house, contacts, onAddContact, onClose, onVisitar }: HouseSheetProps) {
  const status = STATUS_CONFIG[house.status];
  const [showAddVecino, setShowAddVecino] = useState(false);
  const [selectedVecino, setSelectedVecino] = useState<Contact | null>(null);
  const [historial, setHistorial] = useState<HistorialEntry[]>([]);
  const [encuestasCompletadas, setEncuestasCompletadas] = useState<EncuestaRecord[]>([]);
  const [noEncontradoIds, setNoEncontradoIds] = useState<Set<number>>(new Set());

  const handleSaveObservacion = (vecinoName: string, texto: string) => {
    setHistorial(prev => [...prev, { id: Date.now(), vecinoName, texto, fecha: new Date() }]);
  };

  const handleEncuestaFinalizada = (vecinoId: number, vecinoName: string, encuestaTitulo: string) => {
    setEncuestasCompletadas(prev => [...prev, { id: Date.now(), vecinoId, vecinoName, encuestaTitulo, fecha: new Date() }]);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[1001]" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1002] max-h-[80vh] flex flex-col">
        {/* Drag handle */}
        <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mt-3 flex-shrink-0" />

        {/* Header */}
        <div className="px-5 pt-3 pb-4 border-b border-neutral-100 flex-shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-neutral-900 leading-tight">{house.address}</h2>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-xs font-semibold text-primary-700 bg-primary-50 border border-primary-200 px-2 py-0.5 rounded-full">
                  {house.sector}
                </span>
                <span className="text-xs font-medium text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
                  Casa #{house.id}
                </span>
                <span className={`flex items-center gap-1 text-xs font-medium ${status.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 flex-shrink-0 mt-0.5"
              aria-label="Cerrar"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-5 py-5 border-b border-neutral-100 flex-shrink-0">
          <div className="flex items-start justify-around">
            {/* Ver detalles */}
            <button onClick={onVisitar} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-primary-500 flex items-center justify-center shadow-md active:scale-95 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-primary-600">Ver detalles</span>
            </button>

            {/* Cómo llegar */}
            <button
              onClick={() => {
                const query = encodeURIComponent(house.address);
                window.open(`https://maps.google.com/maps?q=${query}`, '_blank');
              }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center active:bg-neutral-200 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
              </div>
              <span className="text-xs font-medium text-neutral-500">Cómo llegar</span>
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1">
          {/* Contactos */}
          <div className="px-5 py-4 border-b border-neutral-100">
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Vecinos</p>
            {contacts.length === 0 ? (
              <div className="py-2">
                <p className="text-sm text-neutral-400 mb-3">Sin vecinos registrados</p>
                <button
                  onClick={() => setShowAddVecino(true)}
                  className="w-full py-3 rounded-xl border border-primary-400 bg-primary-500/[0.11] text-sm font-semibold text-primary-600 active:bg-primary-500/20 transition-colors"
                >
                  + Agregar vecino
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {contacts.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedVecino(c)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-neutral-200 bg-white text-left active:bg-neutral-50 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-bold flex-shrink-0 text-neutral-600">
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-neutral-900">{c.name}</p>
                      <p className="text-xs text-neutral-500">{c.relation}</p>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                ))}
              </div>
            )}
            {contacts.length > 0 && (
              <button
                onClick={() => setShowAddVecino(true)}
                className="w-full mt-3 py-3 rounded-xl border border-primary-400 bg-primary-500/[0.11] text-sm font-semibold text-primary-600 active:bg-primary-500/20 transition-colors"
              >
                + Agregar vecino
              </button>
            )}
          </div>

          {/* Comentarios de visitas */}
          <div className="px-5 py-4 border-b border-neutral-100">
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Comentarios de visitas</p>
            {historial.length === 0 ? (
              <p className="text-sm text-neutral-400">Sin comentarios registrados</p>
            ) : (
              <div className="space-y-2">
                {historial.map(entry => (
                  <div key={entry.id} className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs font-semibold text-neutral-700">{entry.vecinoName}</p>
                      <p className="text-xs text-neutral-400">{formatFecha(entry.fecha)}</p>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">{entry.texto}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Historial de encuestas */}
          <div className="px-5 py-4 pb-8">
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Historial de encuestas</p>
            {contacts.length === 0 ? (
              <p className="text-sm text-neutral-400">Sin vecinos registrados</p>
            ) : (
              <div className="space-y-2">
                {contacts.map(c => {
                  const record      = encuestasCompletadas.find(e => e.vecinoId === c.id);
                  const noEstaba    = noEncontradoIds.has(c.id);

                  const avatarCls   = record   ? 'bg-green-100 text-green-700'
                                    : noEstaba ? 'bg-purple-100 text-purple-600'
                                    :            'bg-neutral-100 text-neutral-500';

                  const statusText  = record   ? `Completó · ${record.encuestaTitulo}`
                                    : noEstaba ? 'Vecino no estaba presente'
                                    :            'Falta responder';

                  const statusCls   = record   ? 'text-green-600'
                                    : noEstaba ? 'text-purple-500'
                                    :            'text-amber-500';

                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedVecino(c)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl border border-neutral-100 bg-neutral-50 text-left active:bg-neutral-100 transition-colors"
                    >
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${avatarCls}`}>
                        {c.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-900 truncate">{c.name}</p>
                        <p className={`text-xs mt-0.5 font-medium ${statusCls}`}>{statusText}</p>
                      </div>
                      {record ? (
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      ) : noEstaba ? (
                        <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </div>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2.5">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddVecino && (
        <VecinoSheet
          house={house}
          onClose={() => setShowAddVecino(false)}
          onSave={(vecino) => {
            onAddContact?.(vecino);
            setShowAddVecino(false);
          }}
        />
      )}

      {selectedVecino && (
        <VecinoPerfilSheet
          house={house}
          vecino={selectedVecino}
          onClose={() => setSelectedVecino(null)}
          onEmpezarEncuesta={() => setSelectedVecino(null)}
          onNoEncontrado={() => {
            setNoEncontradoIds(prev => new Set([...prev, selectedVecino!.id]));
            setSelectedVecino(null);
          }}
          onSaveObservacion={handleSaveObservacion}
          onEncuestaFinalizada={(vecinoName, titulo) =>
            handleEncuestaFinalizada(selectedVecino.id, vecinoName, titulo)
          }
        />
      )}
    </>
  );
}
