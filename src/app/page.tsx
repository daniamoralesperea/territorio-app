'use client';

import { useState } from 'react';
import MapSection from '@/components/sections/MapSection';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import StatusBar from '@/components/layout/StatusBar';
import HouseSheet, { House, Contact } from '@/components/sections/HouseSheet';
import VisitaSheet from '@/components/sections/VisitaSheet';

const INITIAL_CONTACTS: Record<number, Contact[]> = {
  1:  [{ id: 1, name: 'María López',  relation: 'Propietario/a'    }],
  3:  [{ id: 1, name: 'Juan Pérez',   relation: 'Propietario/a'    }, { id: 2, name: 'Ana Pérez', relation: 'Vive con familia' }],
  7:  [{ id: 1, name: 'Carlos Ramos', relation: 'Propietario/a'    }],
  12: [{ id: 1, name: 'Rosa Torres',  relation: 'Inquilino/a'      }],
};

export default function Home() {
  const [isOnline]       = useState(true);
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);
  const [showVisita,    setShowVisita]    = useState(false);
  const [contactsMap,   setContactsMap]   = useState<Record<number, Contact[]>>(INITIAL_CONTACTS);

  const contacts = selectedHouse ? (contactsMap[selectedHouse.id] ?? []) : [];

  const handleAddContact = (contact: Contact) => {
    if (!selectedHouse) return;
    setContactsMap(prev => ({
      ...prev,
      [selectedHouse.id]: [...(prev[selectedHouse.id] ?? []), contact],
    }));
  };

  const userSector = {
    name: "Lourdes - Sector 17",
    households: 247,
    visited: 89,
    pending: 158,
    visitPercentage: 36,
  };

  return (
    <div className="w-full h-screen flex flex-col bg-neutral-50">
      <StatusBar isOnline={isOnline} />
      <Header sector={userSector} />
      <MapSection
        sector={userSector}
        onHouseSelect={(h) => { setSelectedHouse(h); setShowVisita(false); }}
      />
      <BottomNav />

      {/* Sheets rendered here, outside MapSection's stacking context */}
      {selectedHouse && !showVisita && (
        <HouseSheet
          house={selectedHouse}
          contacts={contacts}
          onAddContact={handleAddContact}
          onClose={() => setSelectedHouse(null)}
          onVisitar={() => setShowVisita(true)}
        />
      )}

      {selectedHouse && showVisita && (
        <VisitaSheet
          house={selectedHouse}
          contacts={contacts}
          onAddContact={handleAddContact}
          onBack={() => setShowVisita(false)}
          onClose={() => { setShowVisita(false); setSelectedHouse(null); }}
        />
      )}
    </div>
  );
}
