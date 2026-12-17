import { tr } from "@/lib/tr";
import type { ReadyTariff } from '@/data/tariffs';
import { formatMoney, type Currency } from '@/lib/pricing/config';
import { Check } from 'lucide-react';
interface Row {
  key: string;
  label: string;
  value: (tariff: ReadyTariff) => string;
  best?: 'minPrice' | 'minDistance';
  metric?: (tariff: ReadyTariff) => number;
}
export function TariffCompare({
  tariffs,
  currency
}: {
  tariffs: ReadyTariff[];
  currency: Currency;
}) {
  if (tariffs.length < 2) {
    return <div className="rounded-2xl border border-ink-100 bg-white p-6 text-center text-sm text-ink-500">{tr("Solishtirish uchun kamida 2 ta tarif tanlang (eng koʻpi 3 ta).")}</div>;
  }
  const rows: Row[] = [{
    key: 'price',
    label: tr("Narx (1 kishi)"),
    value: t => formatMoney(t.totalPerPerson, currency),
    metric: t => t.totalPerPerson,
    best: 'minPrice'
  }, {
    key: 'group',
    label: tr("Guruh narxi"),
    value: t => formatMoney(t.totalGroup, currency)
  }, {
    key: 'flight',
    label: tr('Parvoz'),
    value: t => `${t.flight.airline.replace(/ \((namuna|пример|sample)\)/, '')} · ${t.flight.stops === 0 ? tr('toʻgʻri') : `${t.flight.stops} ${tr('aktarish')}`}`
  }, {
    key: 'makkah',
    label: tr("Makka mehmonxonasi"),
    value: t => `${t.makkahHotel.name.replace(/ \((namuna|пример|sample)\)/, '')} · ${t.makkahHotel.stars}★`
  }, {
    key: 'distanceMakkah',
    label: tr('Haramgacha'),
    value: t => `${t.makkahHotel.distanceM} m`,
    metric: t => t.makkahHotel.distanceM,
    best: 'minDistance'
  }, {
    key: 'madinah',
    label: tr("Madina mehmonxonasi"),
    value: t => `${t.madinahHotel.name.replace(/ \((namuna|пример|sample)\)/, '')} · ${t.madinahHotel.stars}★`
  }, {
    key: 'distanceMadinah',
    label: tr("Masjid Nabaviygacha"),
    value: t => `${t.madinahHotel.distanceM} m`,
    metric: t => t.madinahHotel.distanceM,
    best: 'minDistance'
  }, {
    key: 'nights',
    label: tr('Tunlar'),
    value: t => `${t.nightsMakkah} + ${t.nightsMadinah} ${tr('tun')}`
  }, {
    key: 'transport',
    label: tr('Transport'),
    value: t => t.transport === 'train' ? tr('Haramayn poyezdi') : t.transport === 'bus' ? tr('Avtobus') : tr('Taksi')
  }, {
    key: 'extras',
    label: tr('Qoʻshimchalar'),
    value: t => t.included[t.included.length - 1] ?? '—'
  }];
  const minPrice = Math.min(...tariffs.map(t => t.totalPerPerson));
  const minMakkahDistance = Math.min(...tariffs.map(t => t.makkahHotel.distanceM));
  const minMadinahDistance = Math.min(...tariffs.map(t => t.madinahHotel.distanceM));
  const isBest = (row: Row, tariff: ReadyTariff) => {
    if (row.best === 'minPrice') return tariff.totalPerPerson === minPrice;
    if (row.best === 'minDistance') {
      if (row.key === 'distanceMakkah') return tariff.makkahHotel.distanceM === minMakkahDistance;
      return tariff.madinahHotel.distanceM === minMadinahDistance;
    }
    return false;
  };
  return <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead className="sticky top-[60px] z-20 bg-gradient-to-r from-night-800 via-night-900 to-night-950 text-sand-50 md:top-[68px] lg:top-20">
          <tr>
            <th className="sticky left-0 z-30 min-w-[120px] bg-night-900 p-3 text-left text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150/80">{tr("Solishtirish")}</th>
            {tariffs.map(tariff => <th key={tariff.id} className="min-w-[150px] p-3 text-left align-top font-semibold">
                <span className="block font-serif text-base text-gold-150">{tariff.name}</span>
                <span className="mt-0.5 block text-[10px] font-normal text-sand-200/65">
                  {formatMoney(tariff.totalPerPerson, currency)}
                </span>
              </th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => <tr key={row.key} className="border-t border-ink-100">
              <th scope="row" className="sticky left-0 z-10 border-r border-ink-100 bg-white p-3 text-left text-[11px] font-extrabold uppercase tracking-wider text-ink-500">
                {row.label}
              </th>
              {tariffs.map(tariff => {
            const best = isBest(row, tariff);
            return <td key={tariff.id} className={`p-3 align-top text-[12px] ${best ? 'bg-gold-50/70 font-bold text-primary-800' : 'text-ink-700'}`}>
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      {row.value(tariff)}
                      {best && <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-gold-150 to-gold-300 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-gold-800">
                          <Check className="h-2.5 w-2.5" />{tr("Eng yaxshi")}</span>}
                    </span>
                  </td>;
          })}
            </tr>)}
        </tbody>
      </table>
    </div>;
}