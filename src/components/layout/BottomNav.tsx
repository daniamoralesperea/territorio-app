'use client';

import { useState } from 'react';

const icons = {
  sectors: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  search: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  plan: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  more: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" />
    </svg>
  ),
  profile: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
    </svg>
  ),
  points: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  logout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
};

const navItems = [
  { id: 'sectors', label: 'Sectores' },
  { id: 'search',  label: 'Buscar'   },
  { id: 'plan',    label: 'Plan'     },
  { id: 'more',    label: 'Mas'      },
] as const;

const moreItems = [
  { id: 'profile',  label: 'Mi perfil',    icon: 'profile',  danger: false },
  { id: 'points',   label: 'Puntos',        icon: 'points',   danger: false },
  { id: 'settings', label: 'Ajustes',       icon: 'settings', danger: false },
  { id: 'logout',   label: 'Cerrar sesion', icon: 'logout',   danger: true  },
];

export default function BottomNav() {
  const [active, setActive] = useState<string>('sectors');
  const [showMore, setShowMore] = useState(false);

  const handleNav = (id: string) => {
    if (id === 'more') {
      setShowMore(true);
    } else {
      setActive(id);
      setShowMore(false);
    }
  };

  return (
    <>
      {showMore && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-[1001]"
            onClick={() => setShowMore(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[1002]">
            <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mt-3 mb-4" />
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider px-5 mb-1">
              Opciones
            </p>
            <ul>
              {moreItems.map((item) => (
                <li key={item.id} className="border-t border-neutral-100">
                  <button
                    onClick={() => setShowMore(false)}
                    className={`w-full flex items-center gap-3 px-5 py-4 text-left active:bg-neutral-50 ${
                      item.danger ? 'text-red-500' : 'text-neutral-800'
                    }`}
                  >
                    <span className={item.danger ? 'text-red-400' : 'text-neutral-400'}>
                      {icons[item.icon as keyof typeof icons]}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="h-6" />
          </div>
        </>
      )}

      <nav className="relative border-t border-neutral-200 bg-white flex items-center justify-around z-[900]">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-2 relative min-h-touch transition-colors duration-150 ${
                isActive ? 'text-primary-600' : 'text-neutral-400'
              }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary-500" />
              )}
              <span className="mb-1">{icons[item.id]}</span>
              <span className={`text-xs font-medium ${isActive ? 'text-primary-600' : 'text-neutral-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
