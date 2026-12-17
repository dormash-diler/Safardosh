import { tr } from "@/lib/tr";
import { Check, Plane, Star, X } from 'lucide-react';
import type { ReadyTariff } from '@/data/tariffs';
import { formatDateDots, formatMoney, type Currency } from '@/lib/pricing/config';
import { PriceNote } from '@/components/pricing/PriceNote';
import { WalkingMeter } from '@/components/pricing/WalkingMeter';
function badgeClass(tariff: ReadyTariff): string {
  if (tariff.accent === 'emerald') return 'border border-night-900 bg-night-900 text-gold-150';
  if (tariff.accent === 'gold') return 'border-2 border-gold-400 bg-gold-50 text-gold-800';
  if (tariff.accent === 'sand') return 'border border-gold-300 bg-sand-100 text-gold-800';
  return 'border border-ink-200 bg-sand-50 text-ink-600';
}
function cardBorder(tariff: ReadyTariff): string {
  if (tariff.accent === 'emerald') return 'border-night-900/25';
  if (tariff.accent === 'gold') return 'border-gold-400/70';
  return 'border-ink-200';
}
export function TariffCard({
  tariff,
  currency,
  checked,
  compareDisabled,
  onToggleCompare,
  onDetails,
  onUse
}: {
  tariff: ReadyTariff;
  currency: Currency;
  checked: boolean;
  compareDisabled: boolean;
  onToggleCompare: (id: ReadyTariff['id']) => void;
  onDetails: (tariff: ReadyTariff) => void;
  onUse: (tariff: ReadyTariff) => void;
}) {
  const days = tariff.nightsMakkah + tariff.nightsMadinah;
  return <article className={`flex h-full flex-col rounded-[26px] border bg-white p-4 shadow-soft sm:p-5 ${cardBorder(tariff)}`}>
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] ${badgeClass(tariff)}`}>
          {tariff.name}
        </span>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-ink-500">
          <input type="checkbox" checked={checked} disabled={!checked && compareDisabled} onChange={() => onToggleCompare(tariff.id)} className="h-5 w-5 rounded border-ink-300 accent-primary-700 disabled:opacity-40" />{tr("Solishtirish")}</label>
      </div>

      <p className="mt-2 text-[11px] leading-snug text-ink-500">{tariff.tagline}</p>

      <div className="mt-3">
        <p className="font-serif text-[32px] font-semibold leading-none text-ink-900">
          {formatMoney(tariff.totalPerPerson, currency)}
        </p>
        <p className="mt-1 text-[11px] font-semibold text-ink-500">{tr("1 kishi uchun ·")}{days} {tr("kun (")}{tariff.nightsMakkah} + {tariff.nightsMadinah}{' '}{tr("tun)")}</p>
        {tariff.people > 1 && <p className="mt-0.5 text-[11px] font-bold text-primary-700">
            {tariff.people} {tr("kishi:")} {formatMoney(tariff.totalGroup, currency)} · {tariff.rooms}{' '}{tr("xona")}</p>}
      </div>

      <div className="mt-3 rounded-2xl border border-ink-100 bg-sand-50 p-3">
        <p className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-400">
          <Plane className="h-3 w-3 text-primary-600" />{tr("Parvoz")}</p>
        <p className="mt-1 truncate text-[12px] font-bold text-ink-900">{tariff.flight.airline}</p>
        <p className="mt-0.5 text-[10px] text-ink-500">
          {tariff.flight.departTime} → {tariff.flight.arriveTime} ·{' '}
          {tariff.flight.stops === 0 ? tr("toʻgʻridan-toʻgʻri") : `${tariff.flight.stops} ${tr("aktarish")}`} ·{' '}
          {tariff.flight.baggageKg}{' '}{tr("kg")}</p>
      </div>

      <div className="mt-2 space-y-2">
        <div className="rounded-2xl border border-ink-100 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 truncate text-[12px] font-bold text-ink-900">
              {tariff.makkahHotel.name}
            </p>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold text-gold-700">
              {tariff.makkahHotel.stars}
              <Star className="h-2.5 w-2.5 fill-gold-400 text-gold-400" />
            </span>
          </div>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-ink-400">{tr("Makka ·")}{tariff.nightsMakkah}{' '}{tr("tun")}</p>
          <WalkingMeter distanceM={tariff.makkahHotel.distanceM} label={tr("Haramgacha")} className="mt-1.5" />
        </div>
        <div className="rounded-2xl border border-ink-100 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 truncate text-[12px] font-bold text-ink-900">
              {tariff.madinahHotel.name}
            </p>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold text-gold-700">
              {tariff.madinahHotel.stars}
              <Star className="h-2.5 w-2.5 fill-gold-400 text-gold-400" />
            </span>
          </div>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-ink-400">{tr("Madina ·")}{tariff.nightsMadinah}{' '}{tr("tun")}</p>
          <WalkingMeter distanceM={tariff.madinahHotel.distanceM} label={tr("Masjid Nabaviygacha")} className="mt-1.5" />
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <div className="rounded-2xl bg-primary-50/70 p-3">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-primary-700">{tr("Hisobga kiritilgan")}</p>
          <ul className="mt-1.5 space-y-1">
            {tariff.included.map(item => <li key={item} className="flex items-start gap-1.5 text-[11px] leading-snug text-ink-700">
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary-600" />
                {item}
              </li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-sand-100/70 p-3">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-error-600">{tr("Kiritilmagan")}</p>
          <ul className="mt-1.5 space-y-1">
            {tariff.notIncluded.map(item => <li key={item} className="flex items-start gap-1.5 text-[11px] leading-snug text-ink-600">
                <X className="mt-0.5 h-3 w-3 shrink-0 text-error-500" />
                {item}
              </li>)}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-4">
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onDetails(tariff)} className="btn-secondary !min-h-[46px] !px-3 text-[11px]">{tr("Tafsilot")}</button>
          <button type="button" onClick={() => onUse(tariff)} className="btn-gold !min-h-[46px] !px-3 text-[11px]">{tr("Reja tuzish")}</button>
        </div>
        <PriceNote className="mt-2" />
        <p className="mt-1 text-[9px] text-ink-400">{tr("Narxlar")}{formatDateDots('2026-11-20')}{' '}{tr("holatiga koʻra taxminiy")}</p>
      </div>
    </article>;
}