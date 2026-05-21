'use client';

import { useState } from 'react';
import type { House } from './HouseSheet';
import VecinoSheet from './VecinoSheet';
import VecinoPerfilSheet from './VecinoPerfilSheet';
import EncuestaSheet from './EncuestaSheet';

const ENCUESTAS_LISTA = [
  { id: 'bienestar',  label: 'Bienestar familiar',     desc: '4 preguntas · ~8 min'  },
  { id: 'servicios',  label: 'Servicios básicos',       desc: '4 preguntas · ~5 min'  },
  { id: 'electoral',  label: 'Electoral 2025',          desc: '4 preguntas · ~6 min'  },
  { id: 'salud',      label: 'Salud y nutrición',       desc: '4 preguntas · ~10 min' },
];

type Tab = 'visita' | 'encuesta' | 'incidencia';
type Resultado = 'buena' | 'regular' | 'mala' | 'no_estaba' | 'inaccesible' | null;

interface Incidencia {
  id: number;
  jefatura: string;
  descripcion: string;
  gps: string;
  fotos: number;
  fechaIncidente: string;
  fecha: Date;
}

const JEFATURAS = [
  { id: 'seguridad',       label: 'Seguridad',       icon: '🛡️' },
  { id: 'transporte',      label: 'Transporte',      icon: '🚦' },
  { id: 'educacion',       label: 'Educación',       icon: '📚' },
  { id: 'salud',           label: 'Salud',           icon: '🏥' },
  { id: 'infraestructura', label: 'Infraestructura', icon: '🔧' },
  { id: 'limpieza',        label: 'Limpieza',        icon: '🗑️' },
  { id: 'parques',         label: 'Parques',         icon: '🌿' },
  { id: 'otros',           label: 'Otros',           icon: '📋' },
] as const;

function formatFechaInc(d: Date): string {
  const time = d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  const date = d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });
  return `${date} · ${time}`;
}

interface Contact {
  id: number;
  name: string;
  relation: string;
}

interface VisitaSheetProps {
  house: House;
  contacts: Contact[];
  onAddContact?: (contact: Contact) => void;
  onBack: () => void;
  onClose: () => void;
}

const RESULTADOS: { id: Resultado; label: string; dot: string; border: string }[] = [
  { id: 'buena',       label: 'BUENA',       dot: 'bg-green-500',   border: 'border-green-500'   },
  { id: 'regular',     label: 'REGULAR',     dot: 'bg-amber-500',   border: 'border-amber-500'   },
  { id: 'mala',        label: 'MALA',        dot: 'bg-red-500',     border: 'border-red-500'     },
  { id: 'no_estaba',   label: 'NO ESTABA',   dot: 'bg-purple-500',  border: 'border-purple-500'  },
  { id: 'inaccesible', label: 'INACCESIBLE', dot: 'bg-blue-500',    border: 'border-blue-500'    },
];

export default function VisitaSheet({ house, contacts, onAddContact, onBack, onClose }: VisitaSheetProps) {
  const [tab, setTab] = useState<Tab>('visita');
  const [resultado, setResultado] = useState<Resultado>(null);
  const [showAgregarVecino, setShowAgregarVecino] = useState(false);
  const [vecinoPerfilAbierto, setVecinoPerfilAbierto] = useState<Contact | null>(null);

  // Incidencia tab
  const [incidencias,          setIncidencias]          = useState<Incidencia[]>([]);
  const [showFormIncidencia,   setShowFormIncidencia]   = useState(false);
  const [showSuccessIncidencia,setShowSuccessIncidencia]= useState(false);
  const [formJefatura,         setFormJefatura]         = useState<string | null>(null);
  const [formDescripcion,      setFormDescripcion]      = useState('');
  const [formGps,              setFormGps]              = useState('');
  const [formGpsLoading,       setFormGpsLoading]       = useState(false);
  const [formFotos,            setFormFotos]            = useState(0);
  const [formFecha,            setFormFecha]            = useState('');

  const resetForm = () => {
    setFormJefatura(null); setFormDescripcion('');
    setFormGps(''); setFormFotos(0); setFormFecha('');
  };

  const canSubmitForm = !!formJefatura && !!formDescripcion.trim() && !!formGps && !!formFecha;

  const handleGuardarIncidencia = () => {
    if (!canSubmitForm) return;
    const jefLabel = JEFATURAS.find(j => j.id === formJefatura)?.label ?? formJefatura!;
    setIncidencias(prev => [{
      id: Date.now(), jefatura: jefLabel,
      descripcion: formDescripcion, gps: formGps,
      fotos: formFotos, fechaIncidente: formFecha, fecha: new Date(),
    }, ...prev]);
    setShowFormIncidencia(false);
    resetForm();
    setShowSuccessIncidencia(true);
    setTimeout(() => setShowSuccessIncidencia(false), 2500);
  };

  const simulateGps = () => {
    setFormGpsLoading(true);
    setTimeout(() => {
      setFormGps(house.address);
      setFormGpsLoading(false);
    }, 1200);
  };

  // Address edit
  const [localAddress, setLocalAddress]   = useState(house.address);
  const [showEditAddr, setShowEditAddr]   = useState(false);
  const [editAddrVal,  setEditAddrVal]    = useState(house.address);

  // Encuesta tab flow
  const [encuestaStep, setEncuestaStep]               = useState<'list' | 'vecino'>('list');
  const [encuestaSeleccionada, setEncuestaSeleccionada] = useState<string | null>(null);
  const [encuestaVecino, setEncuestaVecino]           = useState<Contact | null>(null);
  const [showEncuestaFlow, setShowEncuestaFlow]       = useState(false);

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[1003]" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1004] flex flex-col" style={{ maxHeight: '92vh' }}>
        {/* Header */}
        <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Volver">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Detalles</h2>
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

        {/* Tabs */}
        <div className="flex border-b border-neutral-200 flex-shrink-0">
          {(['visita', 'encuesta', 'incidencia'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                tab === t ? 'text-primary-600 border-b-2 border-primary-500' : 'text-neutral-400'
              }`}
            >
              {t === 'visita' ? 'Info' : t === 'encuesta' ? 'Encuestas' : 'Incidencias'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white">
          {tab === 'visita' && (
            <div className="px-5 py-5 space-y-6 pb-32">
              {/* Dirección */}
              <div className="flex items-center justify-between bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-0.5">Dirección</p>
                  <p className="text-sm font-semibold text-neutral-800 truncate">{localAddress}</p>
                </div>
                <button
                  onClick={() => { setEditAddrVal(localAddress); setShowEditAddr(true); }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-neutral-200 text-neutral-400 active:bg-neutral-100 flex-shrink-0 ml-3"
                  aria-label="Editar dirección"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
              </div>

              {/* Persona */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                  Vecinos que viven en esta casa
                </p>
                <p className="text-xs text-neutral-400 mb-3">
                  Selecciona quién atendió la visita
                </p>
                {contacts.length === 0 ? (
                  <div className="border-2 border-dashed border-neutral-200 rounded-xl p-4 text-center">
                    <p className="text-sm text-neutral-400 mb-3">Esta casa no tiene vecinos aún</p>
                    <button
                      onClick={() => setShowAgregarVecino(true)}
                      className="text-xs font-semibold text-primary-600 bg-primary-50 px-4 py-2 rounded-full"
                    >
                      + Agregar vecino
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {contacts.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setVecinoPerfilAbierto(c)}
                        className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-neutral-200 bg-white active:bg-neutral-50 text-left transition-all"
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
                    <button
                      onClick={() => setShowAgregarVecino(true)}
                      className="w-full text-xs font-semibold text-primary-600 py-2 text-center"
                    >
                      + Agregar vecino
                    </button>
                  </div>
                )}
              </div>

              {/* Resultado */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                  Resultado de la visita
                </p>
                <p className="text-xs text-neutral-400 mb-3">
                  El color seleccionado se verá reflejado en el mapa del sector como el estado general de esta casa.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {RESULTADOS.map((r) => (
                    <button
                      key={r.id as string}
                      onClick={() => setResultado(r.id)}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 transition-all ${
                        resultado === r.id
                          ? `${r.border} bg-neutral-50`
                          : 'border-neutral-200 bg-white'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${r.dot}`} />
                      <span className="text-xs font-bold text-neutral-800 flex-1 text-left tracking-wide">{r.label}</span>
                      {resultado === r.id && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {tab === 'encuesta' && (
            <div className="px-5 py-5 pb-32">
              {encuestaStep === 'list' ? (
                <>
                  {/* Step 1 — choose encuesta */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Encuesta a realizar</p>
                    <p className="text-xs text-neutral-400">
                      Encuestas publicadas para el{' '}
                      <span className="font-bold text-primary-600">{house.sector}</span>
                    </p>
                  </div>
                  <div className="space-y-3">
                    {ENCUESTAS_LISTA.map(e => (
                      <button
                        key={e.id}
                        onClick={() => { setEncuestaSeleccionada(e.id); setEncuestaStep('vecino'); }}
                        className="w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 border-neutral-200 bg-white active:bg-neutral-50 text-left transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-neutral-800">{e.label}</p>
                          <p className="text-xs text-neutral-400 mt-0.5">{e.desc}</p>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2.5">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Step 2 — choose vecino */}
                  <button
                    onClick={() => { setEncuestaStep('list'); setEncuestaSeleccionada(null); }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 mb-5"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    {ENCUESTAS_LISTA.find(e => e.id === encuestaSeleccionada)?.label}
                  </button>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">¿A quién vas a encuestar?</p>
                    <p className="text-xs text-neutral-400">Selecciona el vecino que participará</p>
                  </div>
                  {contacts.length === 0 ? (
                    <div className="border-2 border-dashed border-neutral-200 rounded-xl p-5 text-center">
                      <p className="text-sm text-neutral-400 mb-3">No hay vecinos registrados aún</p>
                      <button
                        onClick={() => setShowAgregarVecino(true)}
                        className="text-xs font-semibold text-primary-600 bg-primary-50 px-4 py-2 rounded-full"
                      >
                        + Agregar vecino
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {contacts.map(c => (
                        <button
                          key={c.id}
                          onClick={() => { setEncuestaVecino(c); setShowEncuestaFlow(true); }}
                          className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-neutral-200 bg-white text-left active:bg-neutral-50 transition-colors"
                        >
                          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-sm font-bold flex-shrink-0 text-primary-700">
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
                      <button
                        onClick={() => setShowAgregarVecino(true)}
                        className="w-full text-xs font-semibold text-primary-600 py-2 text-center"
                      >
                        + Agregar vecino
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {tab === 'incidencia' && (
            <div className="px-5 py-5 pb-32 space-y-4">
              {/* Sector pill */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Sector</span>
                <span className="text-xs font-bold text-primary-700 bg-primary-50 border border-primary-200 px-2.5 py-1 rounded-full">
                  {house.sector}
                </span>
              </div>

              {/* List or empty state */}
              {incidencias.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3">
                  <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-neutral-600">No hay incidencias registradas</p>
                    <p className="text-xs text-neutral-400 mt-0.5">Reporta cualquier problema en el sector</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {incidencias.map(inc => (
                    <div key={inc.id} className="bg-white border border-neutral-100 rounded-xl p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                          {inc.jefatura}
                        </span>
                        <p className="text-xs text-neutral-400 flex-shrink-0">{formatFechaInc(inc.fecha)}</p>
                      </div>
                      {inc.descripcion ? (
                        <p className="text-sm text-neutral-700 leading-relaxed">{inc.descripcion}</p>
                      ) : (
                        <p className="text-sm text-neutral-400 italic">Sin descripción</p>
                      )}
                      <div className="flex items-center gap-3 mt-2">
                        {inc.gps && (
                          <span className="flex items-center gap-1 text-xs text-neutral-500">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                            {inc.gps}
                          </span>
                        )}
                        {inc.fotos > 0 && (
                          <span className="flex items-center gap-1 text-xs text-neutral-500">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                            {inc.fotos} foto{inc.fotos !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add button */}
              <button
                onClick={() => setShowFormIncidencia(true)}
                className="w-full py-3 rounded-xl border border-amber-400 bg-amber-500/[0.10] text-sm font-semibold text-amber-700 active:bg-amber-500/20 transition-colors"
              >
                + Agregar una incidencia
              </button>
            </div>
          )}
        </div>

      </div>

      {showAgregarVecino && (
        <VecinoSheet
          house={house}
          onClose={() => setShowAgregarVecino(false)}
          onSave={(vecino) => {
            onAddContact?.(vecino);
            setShowAgregarVecino(false);
            setVecinoPerfilAbierto(vecino);
          }}
        />
      )}

      {vecinoPerfilAbierto && (
        <VecinoPerfilSheet
          house={house}
          vecino={vecinoPerfilAbierto}
          onClose={() => setVecinoPerfilAbierto(null)}
          onEmpezarEncuesta={() => setVecinoPerfilAbierto(null)}
          onNoEncontrado={() => setVecinoPerfilAbierto(null)}
        />
      )}

      {showEditAddr && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[1005]" onClick={() => setShowEditAddr(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1006] flex flex-col" style={{ maxHeight: '80vh' }}>
            {/* Header */}
            <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
              <button onClick={() => setShowEditAddr(false)} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Cancelar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Editar dirección</h2>
              <div className="w-8" />
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-36">
              {/* Input */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Dirección</label>
                <input
                  type="text"
                  value={editAddrVal}
                  onChange={e => setEditAddrVal(e.target.value)}
                  autoFocus
                  placeholder="Ej. Jr. San Martín 984"
                  className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-primary-400"
                />
              </div>

              {/* Sugerencias de prefijo */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Tipo de vía</p>
                <div className="flex flex-wrap gap-2">
                  {['Jr.', 'Av.', 'Calle', 'Psje.', 'Urb.', 'Mz.', 'Prolong.'].map(prefix => (
                    <button
                      key={prefix}
                      onClick={() => {
                        const withoutPrefix = editAddrVal.replace(/^(Jr\.|Av\.|Calle|Psje\.|Urb\.|Mz\.|Prolong\.)\s*/i, '').trim();
                        setEditAddrVal(`${prefix} ${withoutPrefix}`);
                      }}
                      className="px-3 py-1.5 rounded-full border border-neutral-200 bg-neutral-50 text-xs font-semibold text-neutral-600 active:bg-neutral-100"
                    >
                      {prefix}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sugerencias de ejemplo */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Ejemplos</p>
                <div className="space-y-2">
                  {[
                    'Jr. San Martín 984',
                    'Av. Los Álamos 234 – Mz. B Lt. 12',
                    'Calle Los Pinos 45',
                    'Psje. Las Flores 18',
                  ].map(ejemplo => (
                    <button
                      key={ejemplo}
                      onClick={() => setEditAddrVal(ejemplo)}
                      className="w-full text-left px-4 py-2.5 rounded-xl border border-neutral-100 bg-neutral-50 text-sm text-neutral-600 active:bg-neutral-100 transition-colors"
                    >
                      {ejemplo}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky buttons */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3 flex gap-3">
              <button
                onClick={() => setShowEditAddr(false)}
                className="flex-1 py-3.5 rounded-xl text-sm font-semibold text-neutral-600 border border-neutral-200 bg-white active:bg-neutral-50"
              >
                Cancelar
              </button>
              <button
                onClick={() => { setLocalAddress(editAddrVal.trim() || localAddress); setShowEditAddr(false); }}
                disabled={!editAddrVal.trim()}
                className={`flex-1 py-3.5 rounded-xl text-sm font-bold transition-all ${
                  editAddrVal.trim() ? 'bg-primary-500 text-white active:bg-primary-600' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                }`}
              >
                Guardar
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── FORM INCIDENCIA ───────────────────────────────── */}
      {showFormIncidencia && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[1005]" onClick={() => { setShowFormIncidencia(false); resetForm(); }} />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1006] flex flex-col" style={{ maxHeight: '92vh' }}>
            {/* Header */}
            <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
              <button onClick={() => { setShowFormIncidencia(false); resetForm(); }} className="w-8 h-8 flex items-center justify-center text-neutral-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <h2 className="flex-1 text-center text-base font-bold text-neutral-900">Nueva incidencia</h2>
              <button onClick={() => { setShowFormIncidencia(false); resetForm(); }} className="w-8 h-8 flex items-center justify-center text-neutral-400">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            {/* Sector strip */}
            <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-100 flex-shrink-0">
              <p className="text-xs text-neutral-500 text-center">{house.address} · {house.sector}</p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 pb-36">
              {/* Jefatura */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Área responsable</label>
                <div className="relative">
                  <select
                    value={formJefatura ?? ''}
                    onChange={e => setFormJefatura(e.target.value || null)}
                    className={`w-full appearance-none border rounded-xl px-4 py-3 text-sm font-medium bg-white focus:outline-none focus:border-amber-400 pr-10 transition-colors ${
                      formJefatura ? 'border-amber-400 text-neutral-800' : 'border-neutral-200 text-neutral-400'
                    }`}
                  >
                    <option value="">Selecciona un área...</option>
                    {JEFATURAS.map(j => (
                      <option key={j.id} value={j.id}>{j.icon} {j.label}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Fecha de la incidencia</label>
                <input
                  type="date"
                  value={formFecha}
                  onChange={e => setFormFecha(e.target.value)}
                  className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-800 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Descripción</label>
                <textarea
                  value={formDescripcion}
                  onChange={e => setFormDescripcion(e.target.value)}
                  placeholder="Describe la incidencia con el mayor detalle posible..."
                  rows={4}
                  className="w-full border border-neutral-200 rounded-xl p-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              {/* GPS */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Ubicación GPS</label>
                {formGps ? (
                  <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    <p className="text-xs font-medium text-green-700 flex-1 truncate">{formGps}</p>
                    <button onClick={() => setFormGps('')} className="text-green-500 text-xs font-semibold">Cambiar</button>
                  </div>
                ) : (
                  <button
                    onClick={simulateGps}
                    disabled={formGpsLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed border-neutral-300 text-sm font-semibold text-neutral-500 active:bg-neutral-50 transition-colors"
                  >
                    {formGpsLoading ? (
                      <span className="text-xs text-neutral-400">Obteniendo ubicación...</span>
                    ) : (
                      <>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        Usar ubicación actual
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Fotos */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Fotos</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setFormFotos(f => f + 1)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-neutral-300 text-sm font-semibold text-neutral-500 active:bg-neutral-50 transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>
                    </svg>
                    Subir foto
                  </button>
                  {formFotos > 0 && (
                    <span className="text-sm font-semibold text-neutral-700">
                      {formFotos} foto{formFotos !== 1 ? 's' : ''} adjunta{formFotos !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky buttons */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3 flex gap-3">
              <button
                onClick={() => { setShowFormIncidencia(false); resetForm(); }}
                className="flex-1 py-3.5 rounded-xl text-sm font-semibold text-neutral-600 border border-neutral-200 bg-white active:bg-neutral-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarIncidencia}
                disabled={!canSubmitForm}
                className={`flex-1 py-3.5 rounded-xl text-sm font-bold transition-all ${
                  canSubmitForm ? 'bg-amber-500 text-white active:bg-amber-600' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                }`}
              >
                Guardar y enviar
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── SUCCESS INCIDENCIA ─────────────────────────────── */}
      {showSuccessIncidencia && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[1005]" />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1006] flex flex-col items-center justify-center px-8 py-14 gap-5" style={{ minHeight: '38vh' }}>
            <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center shadow-lg">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            </div>
            <div className="text-center space-y-1.5">
              <p className="text-lg font-bold text-neutral-900">¡Incidencia enviada!</p>
              <p className="text-sm text-neutral-500">El equipo responsable se pondrá a cargo.</p>
            </div>
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" style={{ animationDelay: '200ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" style={{ animationDelay: '400ms' }} />
            </div>
          </div>
        </>
      )}

      {showEncuestaFlow && encuestaSeleccionada && encuestaVecino && (
        <EncuestaSheet
          house={house}
          vecinoName={encuestaVecino.name}
          encuestaId={encuestaSeleccionada}
          onClose={() => setShowEncuestaFlow(false)}
          onFinalizar={(_titulo) => {
            setShowEncuestaFlow(false);
            setEncuestaStep('list');
            setEncuestaSeleccionada(null);
            setEncuestaVecino(null);
          }}
        />
      )}
    </>
  );
}
