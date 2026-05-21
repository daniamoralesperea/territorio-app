'use client';

import React, { useState } from 'react';
import type { House } from './HouseSheet';

/* ─── Survey data ──────────────────────────────────────────── */
const ENCUESTA_DATA: Record<string, {
  titulo: string;
  preguntas: { id: number; texto: string; opciones: string[] }[];
}> = {
  bienestar: {
    titulo: 'Bienestar familiar',
    preguntas: [
      {
        id: 1,
        texto: '¿Cómo califica la gestión municipal en su sector?',
        opciones: ['Muy buena', 'Buena', 'Regular', 'Mala', 'Muy mala'],
      },
      {
        id: 2,
        texto: '¿Cuántas personas viven en su hogar actualmente?',
        opciones: ['1 a 2 personas', '3 a 4 personas', '5 a 6 personas', 'Más de 6 personas'],
      },
      {
        id: 3,
        texto: 'Con el cambio de luminaria LED, ¿usted considera que la seguridad en su sector mejora, empeora o sigue igual?',
        opciones: ['Mejora', 'Sigue igual', 'Empeora', 'No sabe / No opina'],
      },
      {
        id: 4,
        texto: '¿Estaría dispuesto/a a participar en talleres de desarrollo comunitario?',
        opciones: ['Sí, definitivamente', 'Probablemente sí', 'Probablemente no', 'No'],
      },
    ],
  },
  servicios: {
    titulo: 'Servicios básicos',
    preguntas: [
      {
        id: 1,
        texto: '¿Recibe agua potable en su domicilio de forma regular?',
        opciones: ['Sí, todos los días', 'La mayoría de días', 'Solo algunos días', 'Raramente o nunca'],
      },
      {
        id: 2,
        texto: '¿Cómo califica el servicio de recolección de basura en su zona?',
        opciones: ['Muy bueno', 'Bueno', 'Regular', 'Malo', 'Muy malo'],
      },
      {
        id: 3,
        texto: '¿Cuenta con conexión de gas natural en su domicilio?',
        opciones: ['Sí, tengo conexión', 'No, uso balón de gas', 'No, uso leña / carbón', 'Otro'],
      },
      {
        id: 4,
        texto: '¿Qué servicio considera más urgente mejorar en su barrio?',
        opciones: ['Agua y desagüe', 'Luz eléctrica', 'Internet / telefonía', 'Recolección de basura'],
      },
    ],
  },
  electoral: {
    titulo: 'Electoral 2025',
    preguntas: [
      {
        id: 1,
        texto: '¿Piensa usted votar en las próximas elecciones municipales?',
        opciones: ['Sí, definitivamente', 'Probablemente sí', 'Probablemente no', 'No tengo intención de votar'],
      },
      {
        id: 2,
        texto: '¿Cuál es el principal problema que debe resolver el próximo alcalde?',
        opciones: ['Seguridad ciudadana', 'Obras e infraestructura', 'Limpieza pública', 'Empleo y desarrollo económico'],
      },
      {
        id: 3,
        texto: '¿A través de qué medio se informa sobre los candidatos?',
        opciones: ['Redes sociales', 'Televisión / Radio', 'Periódicos', 'Familiares o amigos'],
      },
      {
        id: 4,
        texto: '¿Qué tan satisfecho/a está con la gestión del alcalde actual?',
        opciones: ['Muy satisfecho/a', 'Satisfecho/a', 'Poco satisfecho/a', 'Nada satisfecho/a'],
      },
    ],
  },
  salud: {
    titulo: 'Salud y nutrición',
    preguntas: [
      {
        id: 1,
        texto: '¿Hay niños menores de 5 años en su hogar?',
        opciones: ['Sí, 1 niño/a', 'Sí, 2 o más niños/as', 'No hay menores de 5 años'],
      },
      {
        id: 2,
        texto: '¿Todos los miembros de su familia cuentan con seguro de salud?',
        opciones: ['Sí, todos', 'Solo algunos', 'Ninguno'],
      },
      {
        id: 3,
        texto: '¿Con qué frecuencia consumen frutas y verduras en su hogar?',
        opciones: ['Todos los días', '3 a 4 veces por semana', '1 a 2 veces por semana', 'Raramente'],
      },
      {
        id: 4,
        texto: '¿Ha llevado a sus hijos al control de crecimiento en el último mes?',
        opciones: ['Sí', 'No, pero está programado', 'No tengo hijos menores', 'No pude ir'],
      },
    ],
  },
};

/* ─── Types ────────────────────────────────────────────────── */
interface EncuestaSheetProps {
  house: House;
  vecinoName: string;
  encuestaId: string;
  onFinalizar: (encuestaTitulo: string) => void;
  onClose: () => void;
}

/* ─── Datos opcionales config ──────────────────────────────── */
const DATOS_OPCIONALES = [
  {
    id: 'percepcion',
    icon: '🏛️',
    label: 'Percepción del municipio',
    opciones: ['Favorable', 'Neutral', 'Crítico', 'No opina'],
  },
  {
    id: 'horaContacto',
    icon: '🕐',
    label: 'Mejor hora de contacto',
    opciones: ['Mañana', 'Tarde', 'Noche'],
  },
  {
    id: 'tipoVivienda',
    icon: '🏠',
    label: 'Tipo de vivienda',
    opciones: ['Casa', 'Comercio', 'Multifamiliar', 'Institución', 'Lote / Terreno'],
  },
  {
    id: 'edadAproximada',
    icon: '👤',
    label: 'Edad aproximada',
    opciones: ['18-30', '31-45', '46-60', '60+'],
  },
] as const;

/* ─── Component ────────────────────────────────────────────── */
export default function EncuestaSheet({
  house,
  vecinoName,
  encuestaId,
  onFinalizar,
  onClose,
}: EncuestaSheetProps) {
  const encuesta = ENCUESTA_DATA[encuestaId] ?? ENCUESTA_DATA['bienestar'];
  const preguntas = encuesta.preguntas;
  const total = preguntas.length;

  const [currentIndex, setCurrentIndex]         = useState(0);
  const [respuestas, setRespuestas]             = useState<Record<number, string>>({});
  const [showDatosOpcionales, setShowDatosOpcionales] = useState(false);
  const [datosOpcionales, setDatosOpcionales]   = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess]           = useState(false);

  const pregunta   = preguntas[currentIndex];
  const isFirst    = currentIndex === 0;
  const isLast     = currentIndex === total - 1;
  const hasAnswer  = !!respuestas[pregunta.id];
  const respondidas = Object.keys(respuestas).length;
  const barWidth   = ((currentIndex + 1) / total) * 100;

  const handleSelect = (opcion: string) =>
    setRespuestas(prev => ({ ...prev, [pregunta.id]: opcion }));

  const toggleDato = (campo: string, valor: string) =>
    setDatosOpcionales(prev => ({
      ...prev,
      [campo]: prev[campo] === valor ? '' : valor,
    }));

  const handleSiguiente = () => {
    if (isLast) { setShowDatosOpcionales(true); return; }
    setCurrentIndex(i => i + 1);
  };

  const handleAtras = () => setCurrentIndex(i => Math.max(0, i - 1));

  /* ─── Header & strip (shared) ─────────────────────────────── */
  const backBtn    = showDatosOpcionales ? () => setShowDatosOpcionales(false) : onClose;
  const headerJSX  = (
    <div className="flex items-center px-4 pt-4 pb-3 border-b border-neutral-100 flex-shrink-0">
      <button onClick={backBtn} className="w-8 h-8 flex items-center justify-center text-neutral-500" aria-label="Volver">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <h2 className="flex-1 text-center text-sm font-bold text-neutral-900 truncate px-2">{encuesta.titulo}</h2>
      <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-neutral-400" aria-label="Cerrar">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
  const stripJSX = (
    <div className="px-4 py-2 bg-neutral-50 border-b border-neutral-100 flex-shrink-0">
      <p className="text-xs text-neutral-500 text-center truncate">{house.address} · {vecinoName}</p>
    </div>
  );

  /* ─── SUCCESS view ────────────────────────────────────────── */
  if (showSuccess) {
    return (
      <>
        <div className="fixed inset-0 bg-black/60 z-[1011]" />
        <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1012] flex flex-col items-center justify-center px-8 py-16 gap-6" style={{ minHeight: '40vh' }}>
          {/* Animated checkmark circle */}
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center animate-bounce-once">
            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          </div>
          {/* Message */}
          <div className="text-center space-y-2">
            <p className="text-xl font-bold text-neutral-900">¡Encuesta finalizada!</p>
            <p className="text-sm text-neutral-500">Muchas gracias, {vecinoName}.</p>
          </div>
          {/* Subtle progress dots */}
          <div className="flex gap-1.5 mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '200ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '400ms' }} />
          </div>
        </div>
      </>
    );
  }

  /* ─── DATOS OPCIONALES view ────────────────────────────────── */
  if (showDatosOpcionales) {
    return (
      <>
        <div className="fixed inset-0 bg-black/60 z-[1011]" onClick={onClose} />
        <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1012] flex flex-col" style={{ maxHeight: '92vh' }}>
          {headerJSX}
          {stripJSX}

          <div className="flex-1 overflow-y-auto px-5 py-5 pb-32 space-y-6">
            {/* Info banner */}
            <div className="bg-primary-50 border border-primary-100 rounded-xl px-4 py-3">
              <p className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-0.5">
                Datos opcionales del vecino
              </p>
              <p className="text-xs text-primary-500">Esta información complementa el sondeo</p>
            </div>

            {/* Chip groups */}
            {DATOS_OPCIONALES.map(grupo => (
              <div key={grupo.id}>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-sm">{grupo.icon}</span>
                  <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    {grupo.label}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {grupo.opciones.map(opcion => {
                    const isSelected = datosOpcionales[grupo.id] === opcion;
                    return (
                      <button
                        key={opcion}
                        onClick={() => toggleDato(grupo.id, opcion)}
                        className={`px-4 py-2 rounded-full border text-xs font-semibold uppercase tracking-wide transition-all ${
                          isSelected
                            ? 'bg-neutral-900 border-neutral-900 text-white'
                            : 'bg-white border-neutral-200 text-neutral-600 active:bg-neutral-50'
                        }`}
                      >
                        {opcion}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Finalizar visita CTA */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3">
            <button
              onClick={() => {
                setShowSuccess(true);
                setTimeout(() => onFinalizar(encuesta.titulo), 2200);
              }}
              className="w-full py-3.5 rounded-xl text-sm font-bold bg-neutral-900 text-white active:bg-neutral-800 transition-all flex items-center justify-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Finalizar visita
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ─── SURVEY view ──────────────────────────────────────────── */
  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[1011]" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1012] flex flex-col" style={{ maxHeight: '92vh' }}>
        {headerJSX}
        {stripJSX}
      <div className="flex-1 overflow-y-auto px-5 py-5 pb-32">
        {/* Progress card */}
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-green-700 uppercase tracking-wider">
              Pregunta {currentIndex + 1} de {total}
            </p>
            <p className="text-xs text-green-600 font-medium">
              {respondidas} respondida{respondidas !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="h-1.5 bg-green-100 rounded-full mb-3 overflow-hidden">
            <div className="h-full bg-green-500 rounded-full transition-all duration-300" style={{ width: `${barWidth}%` }} />
          </div>
          <div className="flex gap-2">
            {preguntas.map((_, i) => (
              <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                i < currentIndex ? 'bg-green-400' : i === currentIndex ? 'bg-green-600' : 'bg-green-100'
              }`}>
                {i < currentIndex && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Question */}
        <p className="text-base font-bold text-neutral-900 mb-5 leading-snug">{pregunta.texto}</p>

        {/* Options */}
        <div className="space-y-3">
          {pregunta.opciones.map(opcion => {
            const isSelected = respuestas[pregunta.id] === opcion;
            return (
              <button key={opcion} onClick={() => handleSelect(opcion)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all ${
                  isSelected ? 'border-green-400 bg-green-50' : 'border-neutral-200 bg-white active:bg-neutral-50'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  isSelected ? 'border-green-500 bg-green-500' : 'border-neutral-300 bg-white'
                }`}>
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
                <span className={`text-sm font-medium ${isSelected ? 'text-green-700' : 'text-neutral-700'}`}>
                  {opcion}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-5 pb-8 pt-3">
        {isFirst ? (
          <button disabled={!hasAnswer} onClick={handleSiguiente}
            className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all ${
              hasAnswer ? 'bg-green-500 text-white active:bg-green-600' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
          >
            Siguiente →
          </button>
        ) : (
          <div className="flex gap-3">
            <button onClick={handleAtras}
              className="flex-1 py-3.5 rounded-xl text-sm font-semibold text-neutral-600 border border-neutral-200 bg-white active:bg-neutral-50"
            >
              ← Atrás
            </button>
            <button disabled={!hasAnswer} onClick={handleSiguiente}
              className={`flex-1 py-3.5 rounded-xl text-sm font-bold transition-all ${
                hasAnswer ? 'bg-green-500 text-white active:bg-green-600' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
              }`}
            >
              {isLast ? 'Finalizar encuesta' : 'Siguiente →'}
            </button>
          </div>
        )}
      </div>
      </div>
    </>
  );
}
