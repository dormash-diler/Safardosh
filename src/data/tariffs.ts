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
import { computePlanCost } from '@/lib/planCost';
import { tr } from '@/lib/tr';

export type TierId = 'ekonom' | 'standart' | 'premium' | 'yaqin';

type FlightRule = 'cheapest' | 'cheapestDirect' | 'comfortDirect';
type HotelRule = 'cheapest' | 'balanced' | 'premium' | 'closest';

export interface TierSpec {
  id: TierId;
  name: string;
  tagline: string;
  accent: 'default' | 'gold' | 'emerald' | 'sand';
  flight: FlightRule;
  makkah: HotelRule;
  madinah: HotelRule;
  transport: TransportId;
  extras: ExtraId[];
  notIncluded: string[];
}

export const TIER_SPECS: TierSpec[] = [
  {
    id: 'ekonom',
    name: 'Ekonom',
    tagline: 'Eng arzon reys va eng hamyonbop mehmonxonalar',
    accent: 'default',
    flight: 'cheapest',
    makkah: 'cheapest',
    madinah: 'cheapest',
    transport: 'bus',
    extras: ['esim'],
    notIncluded: ['Sugʻurta', 'Ovqat va ziyorat xarajatlari', 'Viza va portal yigʻimi'],
  },
  {
    id: 'standart',
    name: 'Standart',
    tagline: 'Toʻgʻridan-toʻgʻri parvoz, Haramgacha 1 km ichida',
    accent: 'gold',
    flight: 'cheapestDirect',
    makkah: 'balanced',
    madinah: 'balanced',
    transport: 'train',
    extras: ['esim', 'insurance'],
    notIncluded: ['Ovqat xarajatlari', 'Ziyorat turlari', 'Viza va portal yigʻimi'],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: '5★ mehmonxonalar, qulay vaqtda parvoz',
    accent: 'gold',
    flight: 'comfortDirect',
    makkah: 'premium',
    madinah: 'premium',
    transport: 'train',
    extras: ['esim', 'insurance', 'meals', 'ziyarat'],
    notIncluded: ['Shaxsiy xarajatlar', 'Qoʻshimcha ekskursiyalar', 'Viza va portal yigʻimi'],
  },
  {
    id: 'yaqin',
    name: 'Haramga yaqin',
    tagline: 'Masofa ustuvor: Haram va Masjid Nabaviyga eng yaqin',
    accent: 'emerald',
    flight: 'cheapestDirect',
    makkah: 'closest',
    madinah: 'closest',
    transport: 'train',
    extras: ['esim'],
    notIncluded: ['Sugʻurta', 'Ovqat va ziyorat xarajatlari', 'Viza va portal yigʻimi'],
  },
];

export interface ReadyTariff {
  id: TierId;
  name: string;
  tagline: string;
  accent: TierSpec['accent'];
  flight: FlightOffer;
  makkahHotel: HotelOffer;
  madinahHotel: HotelOffer;
  nightsMakkah: number;
  nightsMadinah: number;
  transport: TransportId;
  extras: ExtraId[];
  people: number;
  rooms: number;
  flightCost: number;
  makkahCost: number;
  madinahCost: number;
  transportCost: number;
  extraCost: number;
  totalPerPerson: number;
  totalGroup: number;
  included: string[];
  notIncluded: string[];
}

function pickFlight(flights: FlightOffer[], rule: FlightRule): FlightOffer | null {
  if (!flights.length) return null;
  if (rule === 'cheapest') {
    return [...flights].sort((a, b) => a.priceUsd - b.priceUsd)[0];
  }
  const direct = flights.filter((f) => f.stops === 0);
  const pool = direct.length ? direct : flights;
  if (rule === 'cheapestDirect') {
    return [...pool].sort((a, b) => a.priceUsd - b.priceUsd)[0];
  }
  const morning = pool.filter((f) => {
    const hour = Number(f.departTime.slice(0, 2));
    return hour >= 7 && hour < 12;
  });
  const list = morning.length ? morning : pool;
  return [...list].sort((a, b) => a.priceUsd - b.priceUsd)[0];
}

function pickHotel(hotels: HotelOffer[], rule: HotelRule): HotelOffer | null {
  if (!hotels.length) return null;
  if (rule === 'cheapest') {
    return [...hotels].sort((a, b) => a.pricePerNightUsd - b.pricePerNightUsd)[0];
  }
  if (rule === 'closest') {
    return [...hotels].sort((a, b) => a.distanceM - b.distanceM)[0];
  }
  if (rule === 'premium') {
    return [...hotels].sort((a, b) => b.rating - a.rating || a.distanceM - b.distanceM)[0];
  }
  // balanced: best rated hotel up to 130 USD, close to the mosque
  const affordable = hotels.filter((h) => h.pricePerNightUsd <= 130);
  const pool = affordable.length ? affordable : hotels;
  return [...pool].sort((a, b) => b.rating - a.rating || a.distanceM - b.distanceM)[0];
}

export interface BuildTiersInput {
  origin: CityCode;
  destination: AirportCode;
  nightsMakkah: number;
  nightsMadinah: number;
  adults: number;
  children: number;
}

export function buildReadyTariffs(input: BuildTiersInput): ReadyTariff[] {
  const flights = flightsFor(input.origin, input.destination);
  const makkahHotels = hotelsFor('makkah');
  const madinahHotels = hotelsFor('madinah');

  return TIER_SPECS.map((spec) => {
    const flight = pickFlight(flights, spec.flight);
    const makkahHotel = pickHotel(makkahHotels, spec.makkah);
    const madinahHotel = pickHotel(madinahHotels, spec.madinah);
    if (!flight || !makkahHotel || !madinahHotel) return null;

    const cost = computePlanCost({
      origin: input.origin,
      destination: input.destination,
      nightsMakkah: input.nightsMakkah,
      nightsMadinah: input.nightsMadinah,
      adults: input.adults,
      children: input.children,
      flightId: flight.id,
      makkahId: makkahHotel.id,
      madinahId: madinahHotel.id,
      transport: spec.transport,
      extras: spec.extras,
    });

    const transportName = TRANSPORT_OPTIONS.find((x) => x.id === spec.transport)?.name ?? '';
    const extraNames = spec.extras
      .map((id) => EXTRA_OPTIONS.find((x) => x.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    return {
      id: spec.id,
      name: tr(spec.name),
      tagline: tr(spec.tagline),
      accent: spec.accent,
      flight,
      makkahHotel,
      madinahHotel,
      nightsMakkah: input.nightsMakkah,
      nightsMadinah: input.nightsMadinah,
      transport: spec.transport,
      extras: spec.extras,
      people: cost.people,
      rooms: cost.rooms,
      flightCost: cost.flight,
      makkahCost: cost.makkah,
      madinahCost: cost.madinah,
      transportCost: cost.transport,
      extraCost: cost.extra,
      totalPerPerson: cost.totalPerPerson,
      totalGroup: cost.totalGroup,
      included: [
        `${tr('Aviachipta:')} ${flight.airline}${flight.stops === 0 ? ' ' + tr('(toʻgʻridan-toʻgʻri)') : ` (${flight.stops} ${tr('aktarish')})`}`,
        `${tr('Makka:')} ${makkahHotel.name}, ${input.nightsMakkah} ${tr('tun')}`,
        `${tr('Madina:')} ${madinahHotel.name}, ${input.nightsMadinah} ${tr('tun')}`,
        `${transportName}${extraNames ? ` · ${extraNames}` : ''}`,
      ],
      notIncluded: spec.notIncluded.map((item) => tr(item)),
    } satisfies ReadyTariff;
  }).filter((x): x is ReadyTariff => x !== null);
}
