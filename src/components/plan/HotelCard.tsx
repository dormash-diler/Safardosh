import { tr } from "@/lib/tr";
import { BedDouble, Check, Coffee, Star } from 'lucide-react';
import type { HotelOffer } from '@/data/umrah';
import { formatMoney, type Currency } from '@/lib/pricing/config';
import { WalkingMeter } from '@/components/pricing/WalkingMeter';
import { PersonalLink } from '@/components/plan/PersonalLink';
import { hotelPerPerson } from '@/lib/planCost';
export function HotelCard({
  hotel,
  nights,
  people,
  selected,
  onSelect,
  currency
}: {
  hotel: HotelOffer;
  nights: number;
  people: number;
  selected: boolean;
  onSelect: () => void;
  currency: Currency;
}) {
  const perPerson = hotelPerPerson(hotel, nights, people);
  const distanceLabel = hotel.city === 'makkah' ? tr('Haramgacha') : tr('Masjid Nabaviygacha');
  return <div className={`rounded-2xl border bg-white p-3 transition-all duration-300 ${selected ? 'border-gold-400 shadow-[0_0_0_1px_rgba(212,175,55,0.5)]' : 'border-ink-200 hover:border-gold-400/50'}`}>
      <button type="button" onClick={onSelect} aria-pressed={selected} aria-label={`${hotel.name}, ${formatMoney(perPerson, currency)}`} className="w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-ink-900">{hotel.name}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
              <span className="inline-flex items-center gap-0.5">
                {Array.from({
                length: hotel.stars
              }, (_, i) => <Star key={i} className="h-2.5 w-2.5 fill-gold-400 text-gold-400" />)}
              </span>
              · {hotel.rating.toFixed(1)}{' '}{tr("reyting")}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[13px] font-extrabold text-primary-800">
              {formatMoney(perPerson, currency)}
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-ink-400">
              {nights}{' '}{tr("tun · 1 kishi")}</p>
          </div>
        </div>

        <WalkingMeter distanceM={hotel.distanceM} label={distanceLabel} className="mt-2" />

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-ink-500">
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3 w-3 text-primary-600" />
            {hotel.roomType}
          </span>
          <span className="inline-flex items-center gap-1">
            <Coffee className="h-3 w-3 text-gold-600" />
            {hotel.breakfast ? tr("Nonushta bor") : tr("Nonushtasiz")}
          </span>
          <span className="text-ink-400">
            {formatMoney(hotel.pricePerNightUsd, currency)}{' '}{tr("/ xona / tun")}</span>
          {selected && <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-gold-800">
              <Check className="h-2.5 w-2.5" />{tr("Tanlandi")}</span>}
        </div>
      </button>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-2">
        <span className="text-[9px] leading-tight text-ink-400">{tr("Narxlar taxminiy")}</span>
        <PersonalLink href={hotel.officialUrl} label={tr("Rasmiy saytda koʻrish")} />
      </div>
    </div>;
}