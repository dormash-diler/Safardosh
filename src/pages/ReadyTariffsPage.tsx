import { tr } from "@/lib/tr";
import { useMemo, useState } from 'react';
import { useRouter } from '@/lib/router';
import { usePlanStore } from '@/store/planStore';
import { CITIES, PRICE_UPDATED_AT, type CityCode } from '@/data/umrah';
import { buildReadyTariffs, type ReadyTariff } from '@/data/tariffs';
import { encodePlan } from '@/lib/sharePlan';
import { addDays, formatDateDots, isoDate } from '@/lib/pricing/config';
import { PriceNote } from '@/components/pricing/PriceNote';
import { TariffCard } from '@/components/tariffs/TariffCard';
import { TariffDetails } from '@/components/tariffs/TariffDetails';
import { TariffCompare } from '@/components/tariffs/TariffCompare';
import { RangeField, Stepper } from '@/components/plan/controls';
import { DateField } from '@/components/plan/DateField';
import { GoldRule } from '@/components/common';
import { Orb, StarMotif } from '@/components/decor';
import { Info, Scale, Sparkles } from 'lucide-react';
export function ReadyTariffsPage() {
  const {
    navigate
  } = useRouter();
  const [origin, setOrigin] = useState<CityCode>('TAS');
  const [dateFrom, setDateFrom] = useState(() => isoDate(addDays(new Date(), 30)));
  const [nightsMakkah, setNightsMakkah] = useState(5);
  const [nightsMadinah, setNightsMadinah] = useState(4);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const currency = usePlanStore(s => s.currency);
  const [compareIds, setCompareIds] = useState<ReadyTariff['id'][]>([]);
  const [details, setDetails] = useState<ReadyTariff | null>(null);
  const tariffs = useMemo(() => buildReadyTariffs({
    origin,
    destination: 'JED',
    nightsMakkah,
    nightsMadinah,
    adults,
    children
  }), [origin, nightsMakkah, nightsMadinah, adults, children]);
  const compared = tariffs.filter(t => compareIds.includes(t.id));
  const toggleCompare = (id: ReadyTariff['id']) => setCompareIds(prev => {
    if (prev.includes(id)) return prev.filter(x => x !== id);
    if (prev.length >= 3) return prev;
    return [...prev, id];
  });
  const useTariff = (tariff: ReadyTariff) => {
    const payload = {
      origin,
      destination: 'JED' as const,
      dateFrom,
      nightsMakkah,
      nightsMadinah,
      adults,
      children,
      budget: Math.max(500, Math.round(tariff.totalPerPerson / 50) * 50),
      flightId: tariff.flight.id,
      makkahId: tariff.makkahHotel.id,
      madinahId: tariff.madinahHotel.id,
      transport: tariff.transport,
      extras: tariff.extras,
      currency
    };
    setDetails(null);
    navigate(`/oz-tarifim?plan=${encodePlan(payload)}`);
  };
  return <div className="pb-12">
      <section className="relative overflow-hidden bg-night-950 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_15%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-24 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-12 left-1/4 h-44 w-44 text-gold-300/10" />

        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <Sparkles className="h-3.5 w-3.5" />{tr("Avtomatik tavsiyalar")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{tr("Tayyor tariflar")}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-sand-200/75 sm:text-base">{tr("Bir xil maʼlumotlar asosida yigʻilgan 4 ta tavsiya etilgan kombinatsiya. Har biri taxminiy — tafsilotlarni koʻrib, oʻzingizga mosini tanlab, rejani tahrirlash mumkin.")}</p>
          <PriceNote tone="dark" className="mt-4" />
        </div>
      </section>

      <div className="container-page relative z-10 -mt-6 sm:-mt-8">
        <div className="card-surface p-4 sm:p-5">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:items-end">
            <div>
              <label htmlFor="tariff-city" className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-400">{tr("Chiqish shahri")}</label>
              <select id="tariff-city" value={origin} onChange={e => setOrigin(e.target.value as CityCode)} className="field">
                {CITIES.map(city => <option key={city.code} value={city.code}>
                    {city.label}
                  </option>)}
              </select>
            </div>
            <div>
              <label htmlFor="tariff-date" className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-400">{tr("Ketish sanasi")}</label>
              <DateField id="tariff-date" value={dateFrom} onChange={setDateFrom} />
            </div>
            <Stepper label={tr("Kattalar")} value={adults} min={1} max={12} onChange={setAdults} />
            <Stepper label={tr("Bolalar")} value={children} min={0} max={8} onChange={setChildren} />
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <RangeField label={tr("Makkada tunlar")} value={nightsMakkah} min={2} max={14} suffix={tr("tun")} onChange={setNightsMakkah} />
            <RangeField label={tr("Madinada tunlar")} value={nightsMadinah} min={2} max={14} suffix={tr("tun")} onChange={setNightsMadinah} />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="title-serif h3-fluid text-ink-900">{tr("Tavsiya etilgan tariflar")}</h2>
            <p className="mt-1 text-xs text-ink-500">
              {formatDateDots(dateFrom)} · {nightsMakkah + nightsMadinah} {tr("tun ·")} {adults + children}{' '}{tr("kishi")}</p>
          </div>
          <button type="button" onClick={() => setCompareIds([])} disabled={compareIds.length === 0} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink-200 bg-white px-4 text-[11px] font-extrabold uppercase tracking-wider text-ink-500 disabled:opacity-40">
            <Scale className="h-3.5 w-3.5" />{tr("Tanlovni tozalash (")}{compareIds.length})
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tariffs.map(tariff => <TariffCard key={tariff.id} tariff={tariff} currency={currency} checked={compareIds.includes(tariff.id)} compareDisabled={compareIds.length >= 3} onToggleCompare={toggleCompare} onDetails={setDetails} onUse={useTariff} />)}
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="title-serif text-xl text-ink-900 sm:text-2xl">{tr("Yonma-yon solishtirish")}</h2>
              <p className="mt-1 text-xs text-ink-500">{tr("Eng arzon narx va eng qisqa masofa belgilanadi")}</p>
            </div>
            <PriceNote />
          </div>
          <div className="mt-3">
            <TariffCompare tariffs={compared} currency={currency} />
          </div>
        </div>

        <GoldRule className="mt-8" />

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[{
          title: tr("Narx nimadan iborat"),
          text: tr("Reys, Makka va Madina mehmonxonalari, transport va tanlangan qoʻshimchalar.")
        }, {
          title: tr("Xona hisobi"),
          text: tr("Mehmonxona narxi xona uchun; xonalar soni 2 kishidan hisoblanadi.")
        }, {
          title: tr("Yakuniy narx"),
          text: tr("Rasmiy sotuvchida narx farq qilishi mumkin — har bir narx blokida yangilanish sanasi bor.")
        }].map(item => <div key={item.title} className="rounded-2xl border border-ink-100 bg-white p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold-700">
                {item.title}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{item.text}</p>
            </div>)}
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-gold-400/30 bg-gold-50 px-4 py-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
          <p className="text-[12px] leading-relaxed text-gold-800">{tr("Narxlar yangilangan:")}{formatDateDots(PRICE_UPDATED_AT)}{tr(". Safardosh tariflarni sotmaydi — barcha xaridlar rasmiy sotuvchilar orqali amalga oshiriladi.")}</p>
        </div>
      </div>

      <TariffDetails tariff={details} currency={currency} onClose={() => setDetails(null)} onUse={useTariff} />
    </div>;
}