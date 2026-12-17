import { tr } from "@/lib/tr";
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePlanStore, type Step } from '@/store/planStore';
import { CITIES, DESTINATIONS, EXTRA_OPTIONS, PRICE_UPDATED_AT, TRANSPORT_OPTIONS, flightsFor, hotelsFor } from '@/data/umrah';
import { computePlanCost, hotelById, hotelPerPerson, roomsFor, travelersOf } from '@/lib/planCost';
import { cheaperAlternatives } from '@/lib/alternatives';
import { decodePlan, planShareUrl } from '@/lib/sharePlan';
import { formatDateDots, formatDuration, formatMoney } from '@/lib/pricing/config';
import { PriceNote } from '@/components/pricing/PriceNote';
import { PersonalLink } from '@/components/plan/PersonalLink';
import { DateField } from '@/components/plan/DateField';
import { PlanSummary } from '@/components/plan/PlanSummary';
import { FlightCard } from '@/components/plan/FlightCard';
import { HotelCard } from '@/components/plan/HotelCard';
import { HotelFilterSheet, defaultHotelFilters, type HotelFilters } from '@/components/plan/HotelFilterSheet';
import { RangeField, SkeletonRows, SortChips, Stepper } from '@/components/plan/controls';
import { Orb, StarMotif } from '@/components/decor';
import { ArrowLeft, ArrowRight, BedDouble, Building2, Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Filter, Link2, Plane, Printer, RefreshCw, Save, Sparkles, Train, Utensils } from 'lucide-react';
const STEP_LABELS = ['Safar asoslari', 'Parvoz', 'Makka mehmonxonasi', 'Madina mehmonxonasi', 'Qoʻshimchalar', 'Yakuniy tarif'];
type FlightSort = 'cheapest' | 'comfort' | 'direct';
type HotelSort = 'price' | 'distance';

/** Mock fetch latency so skeletons behave like the future API. */
function useMockLoading(key: string, delay = 320) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), delay);
    return () => window.clearTimeout(timer);
  }, [key, delay]);
  return loading;
}
function filterHotelList(source: ReturnType<typeof hotelsFor>, filters: HotelFilters, sort: HotelSort) {
  const maxDistance = filters.distance === 'any' ? Number.POSITIVE_INFINITY : Number(filters.distance);
  const list = source.filter(h => h.pricePerNightUsd <= filters.maxPrice && h.distanceM <= maxDistance && (filters.stars.length === 0 || filters.stars.includes(h.stars)));
  return [...list].sort((a, b) => sort === 'price' ? a.pricePerNightUsd - b.pricePerNightUsd : a.distanceM - b.distanceM);
}
function SectionTitle({
  title,
  subtitle,
  badge
}: {
  title: string;
  subtitle?: string;
  badge?: string;
}) {
  return <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h2 className="font-serif text-xl font-semibold text-ink-900">{title}</h2>
        {subtitle && <p className="mt-1 text-xs leading-relaxed text-ink-500">{subtitle}</p>}
      </div>
      {badge && <span className="shrink-0 rounded-full bg-night-700 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gold-150">
          {badge}
        </span>}
    </div>;
}
export function PlanPage() {
  const plan = usePlanStore();
  const reduce = useReducedMotion();
  const [flightSort, setFlightSort] = useState<FlightSort>('cheapest');
  const [hotelSort, setHotelSort] = useState<HotelSort>('price');
  const [filters, setFilters] = useState<HotelFilters>(defaultHotelFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const presetApplied = useRef(false);
  const flights = useMemo(() => flightsFor(plan.origin, plan.destination), [plan.origin, plan.destination]);
  const cost = useMemo(() => computePlanCost(plan), [plan]);
  const people = travelersOf(plan);
  const over = cost.totalPerPerson - plan.budget;

  // A shared plan (or a ready tariff) arrives as ?plan=<payload>.
  useEffect(() => {
    if (presetApplied.current) return;
    presetApplied.current = true;
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('plan');
    if (!encoded) return;
    const parsed = decodePlan(encoded);
    if (parsed) plan.applyPreset({
      ...parsed,
      step: 0
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep valid selections when the route changes or a preset fills the plan.
  useEffect(() => {
    const state = usePlanStore.getState();
    const currentFlights = flightsFor(state.origin, state.destination);
    const flight = currentFlights.find(f => f.id === state.flightId);
    if (!flight) {
      const cheapest = [...currentFlights].sort((a, b) => a.priceUsd - b.priceUsd)[0];
      if (cheapest) state.setField('flightId', cheapest.id);
    }
    if (!hotelsFor('makkah').some(h => h.id === state.makkahId)) {
      const cheapest = [...hotelsFor('makkah')].sort((a, b) => a.pricePerNightUsd - b.pricePerNightUsd)[0];
      if (cheapest) state.setField('makkahId', cheapest.id);
    }
    if (!hotelsFor('madinah').some(h => h.id === state.madinahId)) {
      const cheapest = [...hotelsFor('madinah')].sort((a, b) => a.pricePerNightUsd - b.pricePerNightUsd)[0];
      if (cheapest) state.setField('madinahId', cheapest.id);
    }
  }, [plan.origin, plan.destination, plan.flightId, plan.makkahId, plan.madinahId]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const sortedFlights = useMemo(() => {
    const list = [...flights];
    if (flightSort === 'cheapest') list.sort((a, b) => a.priceUsd - b.priceUsd);else if (flightSort === 'direct') list.sort((a, b) => a.stops - b.stops || a.priceUsd - b.priceUsd);else list.sort((a, b) => {
      if (a.stops !== b.stops) return a.stops - b.stops;
      const hour = (value: string) => Number(value.slice(0, 2));
      const convA = hour(a.departTime) >= 7 && hour(a.departTime) < 12 ? 0 : 1;
      const convB = hour(b.departTime) >= 7 && hour(b.departTime) < 12 ? 0 : 1;
      return convA - convB || a.priceUsd - b.priceUsd;
    });
    return list;
  }, [flights, flightSort]);
  const makkahList = useMemo(() => filterHotelList(hotelsFor('makkah'), filters, hotelSort), [filters, hotelSort]);
  const madinahList = useMemo(() => filterHotelList(hotelsFor('madinah'), filters, hotelSort), [filters, hotelSort]);
  const flightsLoading = useMockLoading(`flights-${plan.origin}-${plan.destination}`);
  const makkahLoading = useMockLoading(`makka-${plan.origin}`);
  const madinahLoading = useMockLoading(`madina-${plan.origin}`);
  const go = (next: Step) => {
    plan.setStep(next);
    window.scrollTo({
      top: 0,
      behavior: reduce ? 'auto' : 'smooth'
    });
  };
  const budgetStatus = over > 0 ? `${tr("Byudjetdan")} ${formatMoney(over, plan.currency)} ${tr("ortiqcha")}` : `${tr("Byudjetga sigʻadi")} · ${formatMoney(Math.abs(over), plan.currency)} ${tr("zaxira")}`;
  const selectedFlight = flights.find(f => f.id === plan.flightId);
  const makkah = hotelById('makkah', plan.makkahId);
  const madinah = hotelById('madinah', plan.madinahId);
  const transport = TRANSPORT_OPTIONS.find(t => t.id === plan.transport);
  const extras = cheaperAlternatives(plan);
  return <div className="pb-44 lg:pb-8">
      <section className="relative overflow-hidden bg-night-950 pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_15%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-20 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-10 right-1/4 h-40 w-40 text-gold-300/10" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <Sparkles className="h-3.5 w-3.5" />{tr("Bepul rejalashtiruvchi")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{tr("Reja tuzish")}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sand-200/70 sm:mt-4 sm:text-sm">{tr("Reys, mehmonxona va qoʻshimcha xarajatlarni bosqichma-bosqich tanlang. Safardosh hech narsa sotmaydi — tayyor rejani rasmiy sotuvchilarda oʻzingiz band qilasiz.")}</p>
          <PriceNote tone="dark" className="mt-4" />
        </div>
      </section>

      <div className="container-page relative z-10 -mt-6 grid gap-6 sm:-mt-8 lg:grid-cols-[1fr_360px] lg:gap-8">
        <div className="min-w-0">
          {/* Progress */}
          <div className="card-surface p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">
              <span>
                {plan.step + 1}{tr("-qadam /")} {STEP_LABELS.length}
              </span>
              <span className="text-gold-700">
                {Math.round((plan.step + 1) / STEP_LABELS.length * 100)}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-primary-600 via-gold-300 to-gold-500" animate={{
              width: `${(plan.step + 1) / STEP_LABELS.length * 100}%`
            }} transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1]
            }} />
            </div>
            <ol className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {STEP_LABELS.map((label, index) => {
              const active = plan.step === index;
              const done = index < plan.step;
              return <li key={label} className="shrink-0">
                    <button type="button" onClick={() => go(index as Step)} aria-current={active ? "step" : undefined} className={`flex min-h-[44px] items-center gap-2 rounded-2xl px-3 py-2 text-[11px] font-bold transition-colors ${active ? 'bg-night-700 text-sand-50' : done ? 'bg-primary-50 text-primary-700' : 'bg-sand-50 text-ink-400 hover:text-primary-700'}`}>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${active ? 'bg-gradient-to-br from-gold-150 to-gold-500 text-night-900' : done ? 'bg-primary-700 text-sand-50' : 'bg-white text-ink-400'}`}>
                        {done ? <Check className="h-3 w-3" /> : index + 1}
                      </span>
                      <span className="whitespace-nowrap">{tr(label)}</span>
                    </button>
                  </li>;
            })}
            </ol>
          </div>

          <div className="card-surface mt-4 p-4 sm:mt-5 sm:p-6">
            <motion.div key={plan.step} initial={{
            opacity: 0,
            x: 14
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.25,
            ease: [0.22, 1, 0.36, 1]
          }} className="space-y-5">
              {plan.step === 0 && <>
                  <SectionTitle title={tr("Safar asoslari")} subtitle={tr("Chiqish shahri, sanalar, tunlar va byudjetni belgilang")} />

                  <div>
                    <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">{tr("Chiqish shahri")}</span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {CITIES.map(city => <button key={city.code} type="button" onClick={() => plan.setField('origin', city.code)} aria-pressed={plan.origin === city.code} className={`flex min-h-[48px] flex-col items-center justify-center rounded-2xl border text-xs font-bold transition-colors ${plan.origin === city.code ? 'border-gold-400 bg-gold-50 text-gold-800' : 'border-ink-200 bg-white text-ink-600'}`}>
                          {city.label}
                          <span className="text-[9px] font-extrabold uppercase tracking-wider text-ink-400">
                            {city.code}
                          </span>
                        </button>)}
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">{tr("Yetib borish aeroporti")}</span>
                    <div className="grid grid-cols-2 gap-2">
                      {DESTINATIONS.map(destination => <button key={destination.code} type="button" onClick={() => plan.setField('destination', destination.code)} aria-pressed={plan.destination === destination.code} className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border text-xs font-bold transition-colors ${plan.destination === destination.code ? 'border-gold-400 bg-gold-50 text-gold-800' : 'border-ink-200 bg-white text-ink-600'}`}>
                          <Plane className="h-3.5 w-3.5" />
                          {destination.label}
                        </button>)}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="plan-date" className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">{tr("Ketish sanasi")}</label>
                    <DateField id="plan-date" value={plan.dateFrom} onChange={v => plan.setField('dateFrom', v)} />
                  </div>

                  <RangeField label={tr("Makkada tunlar")} value={plan.nightsMakkah} min={2} max={14} suffix={tr("tun")} onChange={v => plan.setField('nightsMakkah', v)} />
                  <RangeField label={tr("Madinada tunlar")} value={plan.nightsMadinah} min={2} max={14} suffix={tr("tun")} onChange={v => plan.setField('nightsMadinah', v)} />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Stepper label={tr("Kattalar")} value={plan.adults} min={1} max={12} onChange={v => plan.setField('adults', v)} />
                    <Stepper label={tr("Bolalar (2–12)")} value={plan.children} min={0} max={8} onChange={v => plan.setField('children', v)} hint={`${people} ${tr("kishi")} · ${roomsFor(people)} ${tr("xona")}`} />
                  </div>

                  <GoldRange label={tr("Byudjet (1 kishi)")} value={plan.budget} min={500} max={5000} step={50} onChange={v => plan.setField('budget', v)} currency={plan.currency} />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CurrencyToggle />
                    <button type="button" onClick={() => {
                  plan.reset();
                  setToast(tr("Reja tozalandi"));
                }} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink-200 bg-white px-4 text-[11px] font-extrabold uppercase tracking-wider text-ink-500 hover:border-gold-400">
                      <RefreshCw className="h-3.5 w-3.5" />{tr("Tozalash")}</button>
                  </div>
                </>}

              {plan.step === 1 && <>
                  <SectionTitle title={tr("Parvozni tanlang")} subtitle={`${CITIES.find(c => c.code === plan.origin)?.label} → ${DESTINATIONS.find(d => d.code === plan.destination)?.label} · ${formatDateDots(plan.dateFrom)}`} badge={`${flights.length} ${tr("reys")}`} />
                  <SortChips options={[{
                value: 'cheapest',
                label: tr("Eng arzon")
              }, {
                value: 'comfort',
                label: tr("Eng qulay")
              }, {
                value: 'direct',
                label: tr('Toʻgʻridan-toʻgʻri')
              }]} value={flightSort} onChange={setFlightSort} />
                  {flightsLoading ? <SkeletonRows rows={4} /> : <div className="space-y-2">
                      {sortedFlights.map(flight => <FlightCard key={flight.id} flight={flight} currency={plan.currency} selected={flight.id === plan.flightId} onSelect={() => plan.setField('flightId', flight.id)} />)}
                    </div>}
                  <p className="text-[11px] leading-relaxed text-ink-400">{tr("Narxlar 1 kishi uchun qaytish chiptasi. Bagaj va qoʻshimcha toʻlovlar aviakompaniya shartlariga bogʻliq.")}</p>
                </>}

              {(plan.step === 2 || plan.step === 3) && <>
                  <SectionTitle title={plan.step === 2 ? tr("Makka mehmonxonasi") : tr("Madina mehmonxonasi")} subtitle={plan.step === 2 ? `${plan.nightsMakkah} ${tr("tun · Haramgacha masofa muhim")}` : `${plan.nightsMadinah} ${tr("tun · Masjid Nabaviygacha masofa muhim")}`} badge={`${(plan.step === 2 ? makkahList : madinahList).length} ${tr("variant")}`} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <SortChips options={[{
                  value: 'price',
                  label: tr("Narx boʻyicha")
                }, {
                  value: 'distance',
                  label: tr("Masofa boʻyicha")
                }]} value={hotelSort} onChange={setHotelSort} />
                    <button type="button" onClick={() => setFilterOpen(true)} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-gold-400/50 bg-white px-4 text-[11px] font-extrabold uppercase tracking-wider text-gold-700">
                      <Filter className="h-3.5 w-3.5" />{tr("Filtr")}</button>
                  </div>

                  {(plan.step === 2 ? makkahLoading : madinahLoading) ? <SkeletonRows rows={4} /> : <div className="space-y-2">
                      {(plan.step === 2 ? makkahList : madinahList).map(hotel => <HotelCard key={hotel.id} hotel={hotel} nights={plan.step === 2 ? plan.nightsMakkah : plan.nightsMadinah} people={people} currency={plan.currency} selected={hotel.id === (plan.step === 2 ? plan.makkahId : plan.madinahId)} onSelect={() => plan.setField(plan.step === 2 ? 'makkahId' : 'madinahId', hotel.id)} />)}
                      {(plan.step === 2 ? makkahList : madinahList).length === 0 && <div className="rounded-2xl border border-ink-100 bg-sand-50 p-5 text-center">
                          <p className="text-sm text-ink-500">{tr("Filtrga mos mehmonxona topilmadi.")}</p>
                          <button type="button" onClick={() => setFilters(defaultHotelFilters)} className="mt-2 text-xs font-bold text-gold-700 underline underline-offset-4">{tr("Filtrlarni tozalash")}</button>
                        </div>}
                    </div>}
                  <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-400">
                    <BedDouble className="mt-0.5 h-3.5 w-3.5 shrink-0" />{tr("Mehmonxona narxi xona uchun 1 kechaga; jami")}{roomsFor(people)}{' '}{tr("xona hisobida guruhga boʻlinadi.")}</p>
                </>}

              {plan.step === 4 && <>
                  <SectionTitle title={tr("Qoʻshimcha xarajatlar")} subtitle={tr("Makka — Madina transferi va ixtiyoriy xizmatlar")} />

                  <div>
                    <span className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">
                      <Train className="h-3.5 w-3.5" />{tr("Makka — Madina transporti")}</span>
                    <div className="grid gap-2">
                      {TRANSPORT_OPTIONS.map(option => <button key={option.id} type="button" onClick={() => plan.setField('transport', option.id)} aria-pressed={plan.transport === option.id} className={`flex min-h-[60px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${plan.transport === option.id ? 'border-gold-400 bg-gold-50' : 'border-ink-200 bg-white hover:border-gold-400/50'}`}>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-bold text-ink-900">
                              {option.name}
                            </span>
                            <span className="block text-[11px] text-ink-500">
                              {option.description} · {option.duration}
                            </span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block text-[13px] font-extrabold text-primary-800">
                              {formatMoney(option.priceUsd, plan.currency)}
                            </span>
                            <span className="block text-[9px] uppercase tracking-wider text-ink-400">
                              {option.unit === 'group' ? tr("guruhga") : tr("1 kishi")}
                            </span>
                          </span>
                        </button>)}
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-400">{tr("Ixtiyoriy xizmatlar")}</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {EXTRA_OPTIONS.map(extra => {
                    const active = plan.extras.includes(extra.id);
                    return <button key={extra.id} type="button" onClick={() => plan.toggleExtra(extra.id)} aria-pressed={active} className={`flex min-h-[64px] items-start justify-between gap-2 rounded-2xl border p-3 text-left transition-colors ${active ? 'border-gold-400 bg-gold-50' : 'border-ink-200 bg-white hover:border-gold-400/50'}`}>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 text-[13px] font-bold text-ink-900">
                                {extra.name}
                                {active && <Check className="h-3.5 w-3.5 text-gold-700" />}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-snug text-ink-500">
                                {extra.description}
                              </span>
                            </span>
                            <span className="shrink-0 text-[12px] font-extrabold text-primary-800">
                              +{formatMoney(extra.priceUsd, plan.currency)}
                            </span>
                          </button>;
                  })}
                    </div>
                  </div>
                  <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-400">
                    <Utensils className="mt-0.5 h-3.5 w-3.5 shrink-0" />{tr("Ovqat va ziyorat summalari taxminiy; ularni safar davomida oʻzingiz boshqarasiz.")}</p>
                </>}

              {plan.step === 5 && <>
                  <SectionTitle title={tr("Sizning tarifingiz")} subtitle={tr("Tanlovlaringizni tekshiring, saqlang yoki chop eting")} badge={`${formatDateDots(PRICE_UPDATED_AT)}`} />

                  <PlanSummary className="lg:hidden" />

                  <div className="space-y-2">
                    {selectedFlight && <SelectedRow icon={<Plane className="h-4 w-4" />} label={tr("Parvoz")} title={selectedFlight.airline} detail={`${selectedFlight.departTime} → ${selectedFlight.arriveTime} · ${formatDuration(selectedFlight.durationMinutes)} · ${selectedFlight.stops === 0 ? tr('toʻgʻridan-toʻgʻri') : `${selectedFlight.stops} ${tr('aktarish')}`}`} price={selectedFlight.priceUsd} currency={plan.currency} href={selectedFlight.officialUrl} onEdit={() => go(1)} />}
                    {makkah && <SelectedRow icon={<Building2 className="h-4 w-4" />} label={`${tr("Makka ·")} ${plan.nightsMakkah} ${tr("tun")}`} title={makkah.name} detail={`${makkah.stars}★ · ${tr("Haramgacha")} ${makkah.distanceM} m · ${makkah.roomType}`} price={hotelPerPerson(makkah, plan.nightsMakkah, people)} priceNote={tr("1 kishi")} currency={plan.currency} href={makkah.officialUrl} onEdit={() => go(2)} />}
                    {madinah && <SelectedRow icon={<Building2 className="h-4 w-4" />} label={`${tr("Madina ·")} ${plan.nightsMadinah} ${tr("tun")}`} title={madinah.name} detail={`${madinah.stars}★ · ${tr("Masjid Nabaviygacha")} ${madinah.distanceM} m · ${madinah.roomType}`} price={hotelPerPerson(madinah, plan.nightsMadinah, people)} priceNote={tr("1 kishi")} currency={plan.currency} href={madinah.officialUrl} onEdit={() => go(3)} />}
                    {transport && <SelectedRow icon={<Train className="h-4 w-4" />} label={tr("Transport")} title={transport.name} detail={transport.description} price={transport.priceUsd} priceNote={transport.unit === 'group' ? tr("guruhga") : tr("1 kishi")} currency={plan.currency} onEdit={() => go(4)} />}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-ink-900">{tr("Tejash variantlari")}</h3>
                      <PriceNote />
                    </div>
                    {extras.length === 0 ? <p className="mt-2 rounded-2xl border border-ink-100 bg-sand-50 p-3 text-[12px] text-ink-500">{tr("Hozircha eng arzon variantlar tanlangan — qoʻshimcha tejash imkoni yoʻq.")}</p> : <ul className="mt-2 space-y-2">
                        {extras.map(alternative => <li key={alternative.key}>
                            <button type="button" onClick={() => {
                      const {
                        patch
                      } = alternative;
                      if (patch.flightId) plan.setField('flightId', patch.flightId);
                      if (patch.makkahId) plan.setField('makkahId', patch.makkahId);
                      if (patch.madinahId) plan.setField('madinahId', patch.madinahId);
                    }} className="flex w-full items-center justify-between gap-3 rounded-2xl border border-ink-200 bg-white px-4 py-3 text-left transition-colors hover:border-gold-400">
                              <span className="text-[12px] font-semibold text-ink-700">
                                {alternative.label}{' '}
                                <span className="font-extrabold text-primary-700">
                                  {formatMoney(alternative.save, plan.currency)}
                                </span>{' '}{tr("tejaysiz")}</span>
                              <ArrowRight className="h-4 w-4 shrink-0 text-gold-600" />
                            </button>
                          </li>)}
                      </ul>}
                  </div>

                  <div className="grid gap-2 sm:grid-cols-3 print:hidden">
                    <button type="button" onClick={() => {
                  plan.saveSnapshot();
                  setToast(tr("Reja brauzeringizda saqlandi"));
                }} className="btn-gold !min-h-[48px] text-[11px]">
                      <Save className="h-4 w-4" />{tr("Rejani saqlash")}</button>
                    <button type="button" onClick={() => window.print()} className="btn-secondary !min-h-[48px] text-[11px]">
                      <Printer className="h-4 w-4" />{tr("PDF / chop etish")}</button>
                    <button type="button" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(planShareUrl(plan));
                    setToast(tr("Havola nusxalandi"));
                  } catch {
                    setToast(tr("Havolani nusxalab boʻlmadi"));
                  }
                }} className="btn-secondary !min-h-[48px] text-[11px]">
                      <Link2 className="h-4 w-4" />{tr("Rejani ulashish")}</button>
                  </div>
                  {plan.savedAt && <p className="text-[11px] text-primary-700 print:hidden">{tr("Saqlangan:")}{new Date(plan.savedAt).toLocaleString('uz-UZ')}
                    </p>}

                  <div className="rounded-2xl border border-gold-400/30 bg-gold-50 p-4 print:hidden">
                    <p className="text-[12px] font-semibold text-gold-800">
                      {budgetStatus}{tr(". Safardosh toʻlov qabul qilmaydi — chipta va mehmonxonani rasmiy sotuvchilardan band qiling.")}</p>
                  </div>
                </>}
            </motion.div>

            <div className="mt-6 hidden items-center justify-between gap-3 border-t border-ink-100 pt-4 sm:flex print:hidden">
              <button type="button" onClick={() => go(Math.max(0, plan.step - 1) as Step)} disabled={plan.step === 0} className="btn-secondary !min-h-[48px] text-xs disabled:opacity-40">
                <ChevronLeft className="h-4 w-4" />{tr("Orqaga")}</button>
              {plan.step < 5 ? <button type="button" onClick={() => go(plan.step + 1 as Step)} className="btn-gold !min-h-[48px] text-xs">{tr("Keyingi")}<ChevronRight className="h-4 w-4" />
                </button> : <button type="button" onClick={() => {
              plan.saveSnapshot();
              setToast(tr("Reja saqlandi"));
            }} className="btn-gold !min-h-[48px] text-xs">
                  <Save className="h-4 w-4" />{tr("Rejani saqlash")}</button>}
            </div>
          </div>
        </div>

        <aside className="hidden lg:sticky lg:top-28 lg:block lg:h-fit print:hidden">
          <PlanSummary />
        </aside>
      </div>

      {/* Mobile live summary bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden print:hidden" style={{
      paddingBottom: 'env(safe-area-inset-bottom)'
    }}>
        {summaryOpen && <div className="max-h-[62dvh] overflow-y-auto border-t border-gold-400/25 bg-sand-50 p-3 shadow-[0_-20px_40px_-20px_rgba(4,29,20,0.5)]">
            <PlanSummary />
          </div>}
        <div className="flex items-center gap-2 border-t border-gold-400/25 bg-sand-50/95 px-3 py-2 backdrop-blur-md">
          <button type="button" onClick={() => setSummaryOpen(v => !v)} aria-expanded={summaryOpen} className="flex min-h-[52px] min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border border-ink-200 bg-white px-3 text-left">
            <span className="min-w-0">
              <span className="block text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-400">{tr("Mening tarifim · 1 kishi")}</span>
              <span className="block truncate font-serif text-base font-semibold text-ink-900">
                {formatMoney(cost.totalPerPerson, plan.currency)}
              </span>
            </span>
            <ChevronDown className={`h-4 w-4 shrink-0 text-gold-700 transition-transform ${summaryOpen ? 'rotate-180' : ''}`} />
          </button>
          {plan.step > 0 && <button type="button" onClick={() => go(Math.max(0, plan.step - 1) as Step)} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-white text-primary-700" aria-label={tr("Orqaga")}>
              <ArrowLeft className="h-4 w-4" />
            </button>}
          {plan.step < 5 ? <button type="button" onClick={() => go(plan.step + 1 as Step)} className="btn-gold !min-h-[48px] shrink-0 !px-4 text-xs">{tr("Keyingi")}</button> : <button type="button" onClick={() => {
          plan.saveSnapshot();
          setToast(tr("Reja saqlandi"));
        }} className="btn-gold !min-h-[48px] shrink-0 !px-4 text-[11px]">
              <ClipboardCheck className="h-4 w-4" />{tr("Saqlash")}</button>}
        </div>
      </div>

      {toast && <div role="status" className="fixed inset-x-4 z-[70] mx-auto max-w-sm rounded-2xl border border-gold-400/40 bg-night-900 px-4 py-3 text-center text-xs font-bold text-gold-150 shadow-lg bottom-[calc(104px+env(safe-area-inset-bottom))] lg:bottom-8">
          {toast}
        </div>}

      <HotelFilterSheet open={filterOpen} onClose={() => setFilterOpen(false)} value={filters} onApply={setFilters} resultCount={plan.step === 2 ? makkahList.length : madinahList.length} maxDistanceLabel={plan.step === 2 ? tr("Makka mehmonxonalari") : tr("Madina mehmonxonalari")} />

      {/* Print-only plan sheet */}
      <div className="hidden print:block print:p-6 print:text-black">
        <h1 className="text-2xl font-bold">{tr("Safardosh — umra rejasi")}</h1>
        <p className="mt-1 text-xs">{tr("Narxlar yangilangan:")}{formatDateDots(PRICE_UPDATED_AT)}{' '}{tr("· narxlar taxminiy")}</p>
        <table className="mt-4 w-full border-collapse text-sm">
          <tbody>
            <PrintRow label={tr("Chiqish shahri")} value={`${plan.origin} → ${plan.destination}`} />
            <PrintRow label={tr("Sana")} value={formatDateDots(plan.dateFrom)} />
            <PrintRow label={tr("Davomiylik")} value={`${plan.nightsMakkah} ${tr("tun Makka +")} ${plan.nightsMadinah} ${tr("tun Madina")}`} />
            <PrintRow label={tr("Ziyoratchilar")} value={`${plan.adults} ${tr("kattalar,")} ${plan.children} ${tr("bolalar")}`} />
            <PrintRow label={tr("Parvoz")} value={selectedFlight?.airline ?? '—'} />
            <PrintRow label={tr("Makkadagi mehmonxona")} value={makkah ? `${makkah.name} (${makkah.distanceM} m)` : '—'} />
            <PrintRow label={tr("Madinadagi mehmonxona")} value={madinah ? `${madinah.name} (${madinah.distanceM} m)` : '—'} />
            <PrintRow label={tr("Transport")} value={transport?.name ?? '—'} />
            <PrintRow label={tr("1 kishi uchun jami")} value={formatMoney(cost.totalPerPerson)} />
            <PrintRow label={tr("Guruh uchun jami")} value={formatMoney(cost.totalGroup)} />
          </tbody>
        </table>
        <p className="mt-4 text-[11px]">{tr("Safardosh umra tashkil qilmaydi, chipta yoki mehmonxona sotmaydi va toʻlov qabul qilmaydi. Xaridlar rasmiy sotuvchilar orqali amalga oshiriladi.")}</p>
      </div>
    </div>;
}
function GoldRange({
  label,
  value,
  min,
  max,
  step,
  onChange,
  currency
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  currency: 'USD' | 'UZS';
}) {
  return <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-700">{label}</span>
        <span className="rounded-full bg-night-700 px-3 py-1 text-xs font-extrabold text-gold-150">
          {formatMoney(value, currency)}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} aria-label={label} />
    </div>;
}
function CurrencyToggle() {
  const {
    currency,
    setField
  } = usePlanStore();
  return <div className="flex items-center gap-1 rounded-full border border-ink-200 bg-white p-1" role="radiogroup" aria-label={tr("Valyuta")}>
      {(['USD', 'UZS'] as const).map(value => <button key={value} type="button" onClick={() => setField('currency', value)} role="radio" aria-checked={currency === value} className={`min-h-[36px] rounded-full px-3 text-[11px] font-extrabold uppercase tracking-wider transition-colors ${currency === value ? 'bg-night-700 text-gold-150' : 'text-ink-400 hover:text-primary-700'}`}>
          {value}
        </button>)}
    </div>;
}
function SelectedRow({
  icon,
  label,
  title,
  detail,
  price,
  priceNote,
  currency,
  href,
  onEdit
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  detail: string;
  price: number;
  priceNote?: string;
  currency: 'USD' | 'UZS';
  href?: string;
  onEdit?: () => void;
}) {
  return <div className="rounded-2xl border border-ink-200 bg-white p-3">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-400">
            {label}
          </p>
          <p className="truncate text-[13px] font-bold text-ink-900">{title}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-ink-500">{detail}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[13px] font-extrabold text-primary-800">{formatMoney(price, currency)}</p>
          {priceNote && <p className="text-[9px] text-ink-400">{priceNote}</p>}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-ink-100 pt-1">
        <PriceNote compact />
        <div className="flex items-center gap-1">
          {onEdit && <button type="button" onClick={onEdit} className="min-h-[36px] rounded-full px-2 text-[10px] font-extrabold uppercase tracking-wider text-ink-500 hover:text-primary-700">{tr("Oʻzgartirish")}</button>}
          {href && <PersonalLink href={href} label={tr("Rasmiy saytda")} />}
        </div>
      </div>
    </div>;
}
function PrintRow({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return <tr className="border-b border-neutral-300">
      <th className="py-1.5 text-left font-semibold">{label}</th>
      <td className="py-1.5 text-right">{value}</td>
    </tr>;
}