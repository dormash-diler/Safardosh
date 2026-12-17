import { tr } from "@/lib/tr";
import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { ReadyTariff } from '@/data/tariffs';
import { formatMoney, type Currency } from '@/lib/pricing/config';
import { PriceDonut, type DonutSegment } from '@/components/pricing/PriceDonut';
import { DONUT_COLORS } from '@/lib/pricing/donutPalette';
import { PriceNote } from '@/components/pricing/PriceNote';
import { PersonalLink } from '@/components/plan/PersonalLink';
export function TariffDetails({
  tariff,
  currency,
  onClose,
  onUse
}: {
  tariff: ReadyTariff | null;
  currency: Currency;
  onClose: () => void;
  onUse: (tariff: ReadyTariff) => void;
}) {
  useEffect(() => {
    if (!tariff) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [tariff, onClose]);
  if (!tariff) return null;
  const segments: DonutSegment[] = [{
    key: 'reys',
    label: 'Reys',
    value: tariff.flightCost,
    color: DONUT_COLORS.reys
  }, {
    key: 'makka',
    label: 'Makka',
    value: tariff.makkahCost,
    color: DONUT_COLORS.makka
  }, {
    key: 'madina',
    label: 'Madina',
    value: tariff.madinahCost,
    color: DONUT_COLORS.madina
  }, {
    key: 'transport',
    label: 'Transport',
    value: tariff.transportCost,
    color: DONUT_COLORS.transport
  }, {
    key: 'boshqa',
    label: 'Boshqa',
    value: tariff.extraCost,
    color: DONUT_COLORS.boshqa
  }];
  return <div className="fixed inset-0 z-[65] flex items-end bg-night-950/70 backdrop-blur-md sm:items-center sm:justify-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${tariff.name} ${tr("tarifi tafsiloti")}`}>
      <div className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-gold-400/25 bg-sand-50 sm:max-w-lg sm:rounded-[28px]" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 border-b border-ink-100 bg-white px-4 py-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-700">{tr("Tafsilot")}</p>
            <h2 className="title-serif text-xl text-ink-900">{tariff.name}</h2>
            <p className="mt-0.5 text-[11px] text-ink-500">{tariff.tagline}</p>
          </div>
          <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100" aria-label={tr("Yopish")}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
          <div className="rounded-2xl border border-ink-100 bg-white p-4">
            <div className="flex items-center gap-3">
              <PriceDonut segments={segments} total={tariff.totalPerPerson} size={92} />
              <ul className="min-w-0 flex-1 space-y-1">
                {segments.map(segment => <li key={segment.key} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold text-ink-500">
                      <span className="h-2 w-2 rounded-full" style={{
                    backgroundColor: segment.color
                  }} />
                      {segment.label}
                    </span>
                    <span className="text-[10px] font-extrabold tabular-nums text-ink-800">
                      {formatMoney(segment.value, currency)}
                    </span>
                  </li>)}
              </ul>
            </div>
            <div className="mt-3 flex items-end justify-between border-t border-ink-100 pt-3">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400">{tr("1 kishi uchun")}</p>
                <p className="font-serif text-2xl font-semibold text-ink-900">
                  {formatMoney(tariff.totalPerPerson, currency)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400">
                  {tariff.people}{' '}{tr("kishi uchun")}</p>
                <p className="text-sm font-bold text-primary-800">
                  {formatMoney(tariff.totalGroup, currency)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-100 bg-white p-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">{tr("Tarkibi")}</p>
            <ul className="mt-2 space-y-2 text-[12px] text-ink-700">
              <li className="flex items-start justify-between gap-2">
                <span className="font-semibold">{tr("Parvoz")}</span>
                <span className="text-right">
                  {tariff.flight.airline}
                  <span className="block text-[10px] text-ink-400">
                    {tariff.flight.departTime} — {tariff.flight.arriveTime}
                  </span>
                </span>
              </li>
              <li className="flex items-start justify-between gap-2">
                <span className="font-semibold">{tr("Makka")}</span>
                <span className="text-right">
                  {tariff.makkahHotel.name}
                  <span className="block text-[10px] text-ink-400">
                    {tariff.nightsMakkah} {tr("tun ·")} {tariff.makkahHotel.roomType}
                  </span>
                </span>
              </li>
              <li className="flex items-start justify-between gap-2">
                <span className="font-semibold">{tr("Madina")}</span>
                <span className="text-right">
                  {tariff.madinahHotel.name}
                  <span className="block text-[10px] text-ink-400">
                    {tariff.nightsMadinah} {tr("tun ·")} {tariff.madinahHotel.roomType}
                  </span>
                </span>
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <PersonalLink href={tariff.flight.officialUrl} label={tr("Reys (rasmiy)")} />
              <PersonalLink href={tariff.makkahHotel.officialUrl} label={tr("Makka mehmonxonasi")} />
              <PersonalLink href={tariff.madinahHotel.officialUrl} label={tr("Madina mehmonxonasi")} />
            </div>
          </div>

          <div className="rounded-2xl border border-ink-100 bg-white p-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-700">{tr("Kiritilgan")}</p>
            <ul className="mt-1.5 space-y-1">
              {tariff.included.map(item => <li key={item} className="flex items-start gap-1.5 text-[12px] text-ink-700">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary-600" />
                  {item}
                </li>)}
            </ul>
            <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-error-600">{tr("Kiritilmagan")}</p>
            <ul className="mt-1.5 space-y-1">
              {tariff.notIncluded.map(item => <li key={item} className="flex items-start gap-1.5 text-[12px] text-ink-600">
                  <X className="mt-0.5 h-3 w-3 shrink-0 text-error-500" />
                  {item}
                </li>)}
            </ul>
          </div>

          <PriceNote />
        </div>

        <div className="shrink-0 border-t border-ink-100 bg-white px-4 py-3">
          <button type="button" onClick={() => onUse(tariff)} className="btn-gold w-full !min-h-[48px] text-xs">{tr("Shu tarif asosida reja tuzish")}</button>
        </div>
      </div>
    </div>;
}