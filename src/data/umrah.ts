import { trItem, trList } from '@/lib/tr';

/**
 * Mock catalogue for the independent Umrah planner.
 * Everything here is typed so the same shapes can come from a backend later.
 * Names marked "(namuna)" are fictional samples.
 */

export type CityCode = 'TAS' | 'SKD' | 'BHK' | 'NMA' | 'AND' | 'NUK';
export type AirportCode = 'JED' | 'MED';
export type HotelCity = 'makkah' | 'madinah';
export type TransportId = 'train' | 'bus' | 'taxi';
export type ExtraId = 'esim' | 'insurance' | 'meals' | 'ziyarat';

/** Last time the mock prices were refreshed (shown next to every price block). */
export const PRICE_UPDATED_AT = '2026-11-20';

export const CITIES: { code: CityCode; label: string }[] = trList([
  { code: 'TAS', label: 'Toshkent' },
  { code: 'SKD', label: 'Samarqand' },
  { code: 'BHK', label: 'Buxoro' },
  { code: 'NMA', label: 'Namangan' },
  { code: 'AND', label: 'Andijon' },
  { code: 'NUK', label: 'Nukus' },
], ['label']);

export const DESTINATIONS: { code: AirportCode; label: string }[] = trList([
  { code: 'JED', label: 'Jidda' },
  { code: 'MED', label: 'Madina' },
], ['label']);

export const CITY_PRICE_DELTA: Record<CityCode, number> = {
  TAS: 0,
  SKD: 25,
  BHK: 40,
  NMA: 35,
  AND: 30,
  NUK: 55,
};

export interface FlightOffer {
  id: string;
  from: CityCode;
  to: AirportCode;
  airline: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  baggageKg: number;
  priceUsd: number;
  /** Placeholder link to the official seller. */
  officialUrl: string;
}

interface FlightTemplate {
  id: string;
  airline: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  baggageKg: number;
  priceUsd: number;
}

const FLIGHT_TEMPLATES: FlightTemplate[] = [
  {
    id: 'F01',
    airline: 'Turkish Airlines (namuna)',
    departTime: '01:15',
    arriveTime: '14:55',
    durationMinutes: 820,
    stops: 1,
    baggageKg: 30,
    priceUsd: 380,
  },
  {
    id: 'F02',
    airline: 'Centrum Air (namuna)',
    departTime: '04:20',
    arriveTime: '08:30',
    durationMinutes: 370,
    stops: 0,
    baggageKg: 20,
    priceUsd: 420,
  },
  {
    id: 'F03',
    airline: 'Uzbekistan Airways (namuna)',
    departTime: '05:40',
    arriveTime: '09:50',
    durationMinutes: 370,
    stops: 0,
    baggageKg: 23,
    priceUsd: 470,
  },
  {
    id: 'F04',
    airline: 'flynas (namuna)',
    departTime: '08:10',
    arriveTime: '12:20',
    durationMinutes: 370,
    stops: 0,
    baggageKg: 20,
    priceUsd: 520,
  },
  {
    id: 'F05',
    airline: 'Qanot Sharq (namuna)',
    departTime: '09:15',
    arriveTime: '13:20',
    durationMinutes: 365,
    stops: 0,
    baggageKg: 23,
    priceUsd: 560,
  },
  {
    id: 'F06',
    airline: 'Air Arabia (namuna)',
    departTime: '11:40',
    arriveTime: '01:30',
    durationMinutes: 710,
    stops: 1,
    baggageKg: 30,
    priceUsd: 445,
  },
  {
    id: 'F07',
    airline: 'Flydubai (namuna)',
    departTime: '22:30',
    arriveTime: '09:40',
    durationMinutes: 670,
    stops: 1,
    baggageKg: 20,
    priceUsd: 495,
  },
  {
    id: 'F08',
    airline: 'Saudia (namuna)',
    departTime: '10:00',
    arriveTime: '14:05',
    durationMinutes: 365,
    stops: 0,
    baggageKg: 30,
    priceUsd: 640,
  },
  {
    id: 'F09',
    airline: 'Wizz Air (namuna)',
    departTime: '12:50',
    arriveTime: '17:00',
    durationMinutes: 370,
    stops: 0,
    baggageKg: 20,
    priceUsd: 430,
  },
  {
    id: 'F10',
    airline: 'Emirates (namuna)',
    departTime: '03:40',
    arriveTime: '18:50',
    durationMinutes: 910,
    stops: 1,
    baggageKg: 30,
    priceUsd: 900,
  },
];

export function flightsFor(from: CityCode, to: AirportCode): FlightOffer[] {
  const delta = CITY_PRICE_DELTA[from] ?? 0;
  return FLIGHT_TEMPLATES.map((template) => {
    const longer = to === 'MED';
    const offer = {
      id: `${from}-${to}-${template.id}`,
      from,
      to,
      airline: template.airline,
      departTime: template.departTime,
      arriveTime: template.arriveTime,
      durationMinutes: template.durationMinutes + (longer ? 75 : 0),
      stops: template.stops,
      baggageKg: template.baggageKg,
      priceUsd: template.priceUsd + delta + (longer ? 35 : 0),
      officialUrl: `https://example.com/avia/${from}-${to}-${template.id}`,
    };
    return trItem(offer, ['airline']);
  });
}

export interface HotelOffer {
  id: string;
  city: HotelCity;
  name: string;
  stars: number;
  distanceM: number;
  pricePerNightUsd: number;
  roomType: string;
  breakfast: boolean;
  rating: number;
  officialUrl: string;
}

/** 12 Makkah hotels, 100 m – 3 km from Haram, 30–250 USD per room per night. */
export const MAKKAH_HOTELS: HotelOffer[] = trList([
  {
    id: 'MK-01',
    city: 'makkah',
    name: 'Zamzam View (namuna)',
    stars: 5,
    distanceM: 100,
    pricePerNightUsd: 250,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.9,
    officialUrl: 'https://example.com/hotel/mk-01',
  },
  {
    id: 'MK-02',
    city: 'makkah',
    name: 'Al-Marwa Grand (namuna)',
    stars: 5,
    distanceM: 180,
    pricePerNightUsd: 220,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.8,
    officialUrl: 'https://example.com/hotel/mk-02',
  },
  {
    id: 'MK-03',
    city: 'makkah',
    name: 'Safwa Royal (namuna)',
    stars: 5,
    distanceM: 350,
    pricePerNightUsd: 185,
    roomType: '3 kishilik',
    breakfast: true,
    rating: 4.7,
    officialUrl: 'https://example.com/hotel/mk-03',
  },
  {
    id: 'MK-04',
    city: 'makkah',
    name: 'Dar Al-Haram (namuna)',
    stars: 4,
    distanceM: 500,
    pricePerNightUsd: 150,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.6,
    officialUrl: 'https://example.com/hotel/mk-04',
  },
  {
    id: 'MK-05',
    city: 'makkah',
    name: 'Nur Al-Haram (namuna)',
    stars: 4,
    distanceM: 750,
    pricePerNightUsd: 125,
    roomType: '3 kishilik',
    breakfast: true,
    rating: 4.6,
    officialUrl: 'https://example.com/hotel/mk-05',
  },
  {
    id: 'MK-06',
    city: 'makkah',
    name: 'Al-Rawda Inn (namuna)',
    stars: 3,
    distanceM: 900,
    pricePerNightUsd: 100,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.3,
    officialUrl: 'https://example.com/hotel/mk-06',
  },
  {
    id: 'MK-07',
    city: 'makkah',
    name: 'Bab Al-Umra (namuna)',
    stars: 3,
    distanceM: 1200,
    pricePerNightUsd: 78,
    roomType: '3 kishilik',
    breakfast: false,
    rating: 4.1,
    officialUrl: 'https://example.com/hotel/mk-07',
  },
  {
    id: 'MK-08',
    city: 'makkah',
    name: 'Al-Noor Residence (namuna)',
    stars: 3,
    distanceM: 1500,
    pricePerNightUsd: 65,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.9,
    officialUrl: 'https://example.com/hotel/mk-08',
  },
  {
    id: 'MK-09',
    city: 'makkah',
    name: 'Dar Al-Sakinah (namuna)',
    stars: 2,
    distanceM: 1900,
    pricePerNightUsd: 55,
    roomType: '3 kishilik',
    breakfast: false,
    rating: 3.7,
    officialUrl: 'https://example.com/hotel/mk-09',
  },
  {
    id: 'MK-10',
    city: 'makkah',
    name: 'Al-Falah House (namuna)',
    stars: 2,
    distanceM: 2300,
    pricePerNightUsd: 45,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.5,
    officialUrl: 'https://example.com/hotel/mk-10',
  },
  {
    id: 'MK-11',
    city: 'makkah',
    name: 'Al-Tayba Budget (namuna)',
    stars: 2,
    distanceM: 2700,
    pricePerNightUsd: 36,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.2,
    officialUrl: 'https://example.com/hotel/mk-11',
  },
  {
    id: 'MK-12',
    city: 'makkah',
    name: 'Al-Safa Economy (namuna)',
    stars: 1,
    distanceM: 3000,
    pricePerNightUsd: 30,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.0,
    officialUrl: 'https://example.com/hotel/mk-12',
  },
], ['name', 'roomType']);

/** 10 Madinah hotels, 100 m – 2 km from Masjid an-Nabawi, 25–180 USD/night. */
export const MADINAH_HOTELS: HotelOffer[] = trList([
  {
    id: 'MD-01',
    city: 'madinah',
    name: 'Anwar Al-Madinah (namuna)',
    stars: 5,
    distanceM: 100,
    pricePerNightUsd: 180,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.9,
    officialUrl: 'https://example.com/hotel/md-01',
  },
  {
    id: 'MD-02',
    city: 'madinah',
    name: 'Rawda Royal (namuna)',
    stars: 5,
    distanceM: 200,
    pricePerNightUsd: 155,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.8,
    officialUrl: 'https://example.com/hotel/md-02',
  },
  {
    id: 'MD-03',
    city: 'madinah',
    name: 'Dar Al-Salam (namuna)',
    stars: 4,
    distanceM: 350,
    pricePerNightUsd: 120,
    roomType: '3 kishilik',
    breakfast: true,
    rating: 4.6,
    officialUrl: 'https://example.com/hotel/md-03',
  },
  {
    id: 'MD-04',
    city: 'madinah',
    name: 'Al-Masjid View (namuna)',
    stars: 4,
    distanceM: 500,
    pricePerNightUsd: 100,
    roomType: '2 kishilik',
    breakfast: true,
    rating: 4.5,
    officialUrl: 'https://example.com/hotel/md-04',
  },
  {
    id: 'MD-05',
    city: 'madinah',
    name: 'Nur Al-Madinah (namuna)',
    stars: 3,
    distanceM: 700,
    pricePerNightUsd: 80,
    roomType: '3 kishilik',
    breakfast: true,
    rating: 4.2,
    officialUrl: 'https://example.com/hotel/md-05',
  },
  {
    id: 'MD-06',
    city: 'madinah',
    name: 'Al-Baqi Inn (namuna)',
    stars: 3,
    distanceM: 900,
    pricePerNightUsd: 65,
    roomType: '3 kishilik',
    breakfast: false,
    rating: 4.0,
    officialUrl: 'https://example.com/hotel/md-06',
  },
  {
    id: 'MD-07',
    city: 'madinah',
    name: 'Dar Al-Hijra (namuna)',
    stars: 3,
    distanceM: 1200,
    pricePerNightUsd: 55,
    roomType: '2 kishilik',
    breakfast: false,
    rating: 3.8,
    officialUrl: 'https://example.com/hotel/md-07',
  },
  {
    id: 'MD-08',
    city: 'madinah',
    name: 'Al-Nakhil (namuna)',
    stars: 2,
    distanceM: 1500,
    pricePerNightUsd: 42,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.5,
    officialUrl: 'https://example.com/hotel/md-08',
  },
  {
    id: 'MD-09',
    city: 'madinah',
    name: 'Al-Gharb Budget (namuna)',
    stars: 2,
    distanceM: 1750,
    pricePerNightUsd: 32,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.3,
    officialUrl: 'https://example.com/hotel/md-09',
  },
  {
    id: 'MD-10',
    city: 'madinah',
    name: 'Al-Huda Economy (namuna)',
    stars: 1,
    distanceM: 2000,
    pricePerNightUsd: 25,
    roomType: '4 kishilik',
    breakfast: false,
    rating: 3.0,
    officialUrl: 'https://example.com/hotel/md-10',
  },
], ['name', 'roomType']);

export interface TransportOffer {
  id: TransportId;
  name: string;
  description: string;
  priceUsd: number;
  unit: 'person' | 'group';
  duration: string;
}

/** Makkah — Madinah transport choices. */
export const TRANSPORT_OPTIONS: TransportOffer[] = trList([
  {
    id: 'train',
    name: 'Haramayn poyezdi',
    description: 'Tez va qulay yoʻnalish',
    priceUsd: 45,
    unit: 'person',
    duration: '2 soat 30 daq',
  },
  {
    id: 'bus',
    name: 'Avtobus',
    description: 'Eng arzon variant',
    priceUsd: 15,
    unit: 'person',
    duration: '4 soat 30 daq',
  },
  {
    id: 'taxi',
    name: 'Taksi (butun guruh)',
    description: 'Xususiy transfer, guruhga hisoblanadi',
    priceUsd: 90,
    unit: 'group',
    duration: '4 soat',
  },
], ['name', 'description', 'duration']);

export interface ExtraOffer {
  id: ExtraId;
  name: string;
  description: string;
  priceUsd: number;
  unit: 'person';
}

export const EXTRA_OPTIONS: ExtraOffer[] = trList([
  {
    id: 'esim',
    name: 'eSIM Saudiya',
    description: 'Internet va aloqa, 10 kun',
    priceUsd: 12,
    unit: 'person',
  },
  {
    id: 'insurance',
    name: 'Sugʻurta',
    description: 'Tibbiy sugʻurta, 10 kun',
    priceUsd: 25,
    unit: 'person',
  },
  {
    id: 'meals',
    name: 'Ovqat taxmini',
    description: 'Kuniga 3 mahal, taxminiy',
    priceUsd: 120,
    unit: 'person',
  },
  {
    id: 'ziyarat',
    name: 'Ziyorat taxmini',
    description: 'Makka va Madinadagi ziyorat joylari',
    priceUsd: 35,
    unit: 'person',
  },
], ['name', 'description']);

export interface Operator {
  id: string;
  name: string;
  license: string;
  city: string;
  status: 'active' | 'suspended';
  since: number;
  officialUrl: string;
}

/** Licensed operators — fictional samples for the verification page. */
export const OPERATORS: Operator[] = trList([
  {
    id: 'op-1',
    name: 'Safo Marva Travel (namuna)',
    license: 'UZ-UM-0001',
    city: 'Toshkent',
    status: 'active',
    since: 2012,
    officialUrl: 'https://example.com/operator/op-1',
  },
  {
    id: 'op-2',
    name: 'Ziyorat Yoʻli (namuna)',
    license: 'UZ-UM-0002',
    city: 'Samarqand',
    status: 'active',
    since: 2015,
    officialUrl: 'https://example.com/operator/op-2',
  },
  {
    id: 'op-3',
    name: 'Buxoro Safar (namuna)',
    license: 'UZ-UM-0003',
    city: 'Buxoro',
    status: 'active',
    since: 2010,
    officialUrl: 'https://example.com/operator/op-3',
  },
  {
    id: 'op-4',
    name: 'Vodiy Umra (namuna)',
    license: 'UZ-UM-0004',
    city: 'Namangan',
    status: 'active',
    since: 2018,
    officialUrl: 'https://example.com/operator/op-4',
  },
  {
    id: 'op-5',
    name: 'Andijon Ziyorat (namuna)',
    license: 'UZ-UM-0005',
    city: 'Andijon',
    status: 'active',
    since: 2016,
    officialUrl: 'https://example.com/operator/op-5',
  },
  {
    id: 'op-6',
    name: 'Nukus Haj Safari (namuna)',
    license: 'UZ-UM-0006',
    city: 'Nukus',
    status: 'suspended',
    since: 2019,
    officialUrl: 'https://example.com/operator/op-6',
  },
], ['name', 'city']);

export function hotelsFor(city: HotelCity): HotelOffer[] {
  return city === 'makkah' ? MAKKAH_HOTELS : MADINAH_HOTELS;
}
