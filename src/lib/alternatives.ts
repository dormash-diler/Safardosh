import {
  computePlanCost,
  flightsForPlan,
  hotelById,
  hotelPerPerson,
  type PlanSelections,
  travelersOf,
} from '@/lib/planCost';
import { hotelsFor } from '@/data/umrah';
import { tr } from '@/lib/tr';

export interface CheaperAlternative {
  key: 'flight' | 'makkah' | 'madinah';
  label: string;
  save: number;
  patch: Partial<PlanSelections>;
}

/** Cheaper swaps that keep the rest of the plan intact. */
export function cheaperAlternatives(plan: PlanSelections): CheaperAlternative[] {
  const people = travelersOf(plan);
  const list: CheaperAlternative[] = [];

  const currentFlight = flightsForPlan(plan.origin, plan.destination).find(
    (f) => f.id === plan.flightId,
  );
  const cheapestFlight = [...flightsForPlan(plan.origin, plan.destination)].sort(
    (a, b) => a.priceUsd - b.priceUsd,
  )[0];
  if (currentFlight && cheapestFlight && cheapestFlight.id !== currentFlight.id) {
    const save = currentFlight.priceUsd - cheapestFlight.priceUsd;
    if (save >= 5) {
      list.push({
        key: 'flight',
        label: tr('Arzonroq reysni tanlasangiz'),
        save,
        patch: { flightId: cheapestFlight.id },
      });
    }
  }

  const currentMakkah = hotelById('makkah', plan.makkahId);
  const cheapestMakkah = [...hotelsFor('makkah')].sort(
    (a, b) => a.pricePerNightUsd - b.pricePerNightUsd,
  )[0];
  if (currentMakkah && cheapestMakkah && cheapestMakkah.id !== currentMakkah.id) {
    const save =
      hotelPerPerson(currentMakkah, plan.nightsMakkah, people) -
      hotelPerPerson(cheapestMakkah, plan.nightsMakkah, people);
    if (save >= 5) {
      list.push({
        key: 'makkah',
        label: tr('Makkadagi mehmonxonani almashtirsangiz'),
        save,
        patch: { makkahId: cheapestMakkah.id },
      });
    }
  }

  const currentMadinah = hotelById('madinah', plan.madinahId);
  const cheapestMadinah = [...hotelsFor('madinah')].sort(
    (a, b) => a.pricePerNightUsd - b.pricePerNightUsd,
  )[0];
  if (currentMadinah && cheapestMadinah && cheapestMadinah.id !== currentMadinah.id) {
    const save =
      hotelPerPerson(currentMadinah, plan.nightsMadinah, people) -
      hotelPerPerson(cheapestMadinah, plan.nightsMadinah, people);
    if (save >= 5) {
      list.push({
        key: 'madinah',
        label: tr('Madinadagi mehmonxonani almashtirsangiz'),
        save,
        patch: { madinahId: cheapestMadinah.id },
      });
    }
  }

  return list.sort((a, b) => b.save - a.save).slice(0, 3);
}

export function planTotal(plan: PlanSelections): number {
  return computePlanCost(plan).totalPerPerson;
}
