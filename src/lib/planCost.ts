import {
  EXTRA_OPTIONS,
  TRANSPORT_OPTIONS,
  flightsFor,
  hotelsFor,
  type AirportCode,
  type CityCode,
  type ExtraId,
  type FlightOffer,
  type HotelOffer,
  type TransportId,
} from '@/data/umrah';

export interface PlanSelections {
  origin: CityCode;
  destination: AirportCode;
  nightsMakkah: number;
  nightsMadinah: number;
  adults: number;
  children: number;
  flightId: string | null;
  makkahId: string | null;
  madinahId: string | null;
  transport: TransportId;
  extras: ExtraId[];
}

export interface PlanCost {
  people: number;
  rooms: number;
  flight: number;
  makkah: number;
  madinah: number;
  transport: number;
  extra: number;
  totalPerPerson: number;
  totalGroup: number;
}

export function travelersOf(plan: Pick<PlanSelections, 'adults' | 'children'>): number {
  return Math.max(1, plan.adults + plan.children);
}

export function roomsFor(people: number): number {
  return Math.max(1, Math.ceil(people / 2));
}

/** Hotel price is per room per night; the cost is shared by the group. */
export function hotelPerPerson(hotel: HotelOffer | undefined, nights: number, people: number): number {
  if (!hotel) return 0;
  const rooms = roomsFor(people);
  return Math.round((hotel.pricePerNightUsd * nights * rooms) / people);
}

export function transportPerPerson(id: TransportId, people: number): number {
  const option = TRANSPORT_OPTIONS.find((x) => x.id === id);
  if (!option) return 0;
  return option.unit === 'group' ? Math.round(option.priceUsd / Math.max(1, people)) : option.priceUsd;
}

export function extrasPerPerson(ids: ExtraId[]): number {
  return ids.reduce((sum, id) => sum + (EXTRA_OPTIONS.find((x) => x.id === id)?.priceUsd ?? 0), 0);
}

export function flightsForPlan(origin: CityCode, destination: AirportCode): FlightOffer[] {
  return flightsFor(origin, destination);
}

export function hotelById(city: 'makkah' | 'madinah', id: string | null): HotelOffer | undefined {
  if (!id) return undefined;
  return hotelsFor(city).find((h) => h.id === id);
}

export function flightById(origin: CityCode, destination: AirportCode, id: string | null) {
  if (!id) return undefined;
  return flightsFor(origin, destination).find((f) => f.id === id);
}

export function computePlanCost(plan: PlanSelections): PlanCost {
  const people = travelersOf(plan);
  const rooms = roomsFor(people);
  const flight = flightById(plan.origin, plan.destination, plan.flightId)?.priceUsd ?? 0;
  const makkah = hotelPerPerson(hotelById('makkah', plan.makkahId), plan.nightsMakkah, people);
  const madinah = hotelPerPerson(hotelById('madinah', plan.madinahId), plan.nightsMadinah, people);
  const transport = transportPerPerson(plan.transport, people);
  const extra = extrasPerPerson(plan.extras);
  const totalPerPerson = flight + makkah + madinah + transport + extra;
  return {
    people,
    rooms,
    flight,
    makkah,
    madinah,
    transport,
    extra,
    totalPerPerson,
    totalGroup: totalPerPerson * people,
  };
}
