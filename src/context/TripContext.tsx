import React, { createContext, useContext, useState } from 'react';
import type { TripDraft } from '../types';
import { getTodayISO } from '../utils/format';

export const DEFAULT_TRIP_DRAFT: TripDraft = {
  tripType: 'round_trip',
  pickupLocation: 'Vijayawada',
  destination: '',
  extraDestinations: [],
  pickupDate: getTodayISO(),
  returnDate: getTodayISO(),
  pickupTime: '08:00',
  adults: 2,
  children: 0,
  selectedVehicleId: 'sedan-dzire',
  hours: 8,
  days: 1,
  estimatedDistanceKm: null,
  includeDriverAllowance: true,
  packageName: undefined,
  customerName: '',
  mobile: '',
  whatsapp: '',
  email: '',
  pickupAddress: '',
  specialInstructions: '',
};

interface TripContextValue {
  draft: TripDraft;
  updateDraft: (patch: Partial<TripDraft>) => void;
  resetDraft: () => void;
  initialStep: number;
  setInitialStep: (step: number) => void;
}

const TripContext = createContext<TripContextValue | undefined>(undefined);

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<TripDraft>(DEFAULT_TRIP_DRAFT);
  const [initialStep, setInitialStep] = useState<number>(1);

  const updateDraft = (patch: Partial<TripDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const resetDraft = () => {
    setDraft({ ...DEFAULT_TRIP_DRAFT, pickupDate: getTodayISO(), returnDate: getTodayISO() });
    setInitialStep(1);
  };

  return (
    <TripContext.Provider value={{ draft, updateDraft, resetDraft, initialStep, setInitialStep }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be used within TripProvider');
  return ctx;
}
