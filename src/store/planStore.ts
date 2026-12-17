import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addDays, isoDate } from '@/lib/pricing/config';
import type { AirportCode, CityCode, ExtraId, TransportId } from '@/data/umrah';

export type Step = 0 | 1 | 2 | 3 | 4 | 5;

export interface PlanFields {
  origin: CityCode;
  destination: AirportCode;
  dateFrom: string;
  nightsMakkah: number;
  nightsMadinah: number;
  adults: number;
  children: number;
  budget: number;
  currency: 'USD' | 'UZS';
  flightId: string | null;
  makkahId: string | null;
  madinahId: string | null;
  transport: TransportId;
  extras: ExtraId[];
}

interface PlanState extends PlanFields {
  step: Step;
  savedAt: string | null;
  setField: <K extends keyof PlanFields>(key: K, value: PlanFields[K]) => void;
  setStep: (step: Step) => void;
  toggleExtra: (id: ExtraId) => void;
  applyPreset: (preset: Partial<PlanFields> & { step?: Step }) => void;
  reset: () => void;
  saveSnapshot: () => void;
}

const SAVED_KEY = 'safardosh-plan-saved';

function defaults(): PlanFields {
  const today = new Date();
  return {
    origin: 'TAS',
    destination: 'JED',
    dateFrom: isoDate(addDays(today, 30)),
    nightsMakkah: 5,
    nightsMadinah: 4,
    adults: 2,
    children: 0,
    budget: 1500,
    currency: 'USD',
    flightId: null,
    makkahId: null,
    madinahId: null,
    transport: 'train',
    extras: ['esim'],
  };
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set) => ({
      ...defaults(),
      step: 0,
      savedAt: null,
      setField: (key, value) => set({ [key]: value } as Pick<PlanState, typeof key>),
      setStep: (step) => set({ step }),
      toggleExtra: (id) =>
        set((state) => ({
          extras: state.extras.includes(id)
            ? state.extras.filter((x) => x !== id)
            : [...state.extras, id],
        })),
      applyPreset: (preset) => set({ ...preset, savedAt: null }),
      reset: () => set({ ...defaults(), step: 0, savedAt: null }),
      saveSnapshot: () => {
        const state = usePlanStore.getState();
        const snapshot = {
          origin: state.origin,
          destination: state.destination,
          dateFrom: state.dateFrom,
          nightsMakkah: state.nightsMakkah,
          nightsMadinah: state.nightsMadinah,
          adults: state.adults,
          children: state.children,
          budget: state.budget,
          flightId: state.flightId,
          makkahId: state.makkahId,
          madinahId: state.madinahId,
          transport: state.transport,
          extras: state.extras,
          savedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(SAVED_KEY, JSON.stringify(snapshot));
        } catch {
          // storage can be unavailable (private mode) — the plan still lives in the store
        }
        set({ savedAt: snapshot.savedAt });
      },
    }),
    {
      name: 'safardosh-plan-v1',
      partialize: (state) => {
        const { step, savedAt, ...rest } = state;
        void step;
        void savedAt;
        return rest;
      },
    },
  ),
);
