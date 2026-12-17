import { tr } from "@/lib/tr";
import { PersonalLink } from '@/components/plan/PersonalLink';
import type { FlightOffer } from '@/data/umrah';
import { formatDuration, formatMoney, type Currency } from '@/lib/pricing/config';
import { Plane } from 'lucide-react';
export function FlightCard({
  flight,
  selected,
  onSelect,
  currency
}: {
  flight: FlightOffer;
  selected: boolean;
  onSelect: () => void;
  currency: Currency;
}) {
  return <div className={`rounded-2xl border bg-white p-3 transition-all duration-300 ${selected ? 'border-gold-400 shadow-[0_0_0_1px_rgba(212,175,55,0.5)]' : 'border-ink-200 hover:border-gold-400/50'}`}>
      <button type="button" onClick={onSelect} aria-pressed={selected} aria-label={`${flight.airline}, ${flight.departTime} — ${flight.arriveTime}, ${formatMoney(flight.priceUsd, currency)}`} className="flex w-full items-start gap-3 text-left">
        <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${selected ? 'bg-night-700 text-gold-150' : 'bg-primary-50 text-primary-700'}`}>
          <Plane className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-start justify-between gap-2">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-ink-900">
                {flight.airline}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                {flight.from} → {flight.to} · {flight.baggageKg}{' '}{tr("kg bagaj")}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[13px] font-extrabold text-primary-800">
                {formatMoney(flight.priceUsd, currency)}
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-ink-400">{tr("1 kishi")}</span>
            </span>
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-ink-500">
            <span className="font-bold text-ink-800">{flight.departTime}</span>
            <span>→</span>
            <span className="font-bold text-ink-800">{flight.arriveTime}</span>
            <span>· {formatDuration(flight.durationMinutes)}</span>
            <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${flight.stops === 0 ? 'bg-primary-50 text-primary-700' : 'bg-sand-100 text-ink-500'}`}>
              {flight.stops === 0 ? tr("Toʻgʻridan-toʻgʻri") : `${flight.stops} ${tr("aktarish")}`}
            </span>
            {selected && <span className="rounded-full bg-gold-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-gold-800">{tr("Tanlandi")}</span>}
          </span>
        </span>
      </button>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-2">
        <span className="text-[9px] leading-tight text-ink-400">{tr("Narxlar taxminiy")}</span>
        <PersonalLink href={flight.officialUrl} label={tr("Rasmiy saytda koʻrish")} />
      </div>
    </div>;
}