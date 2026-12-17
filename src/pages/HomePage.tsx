import { tr } from "@/lib/tr";
import { useMemo, useState } from 'react';
import { Link, useRouter } from '@/lib/router';
import { useApp } from '@/context/AppContext';
import { GoldRule, SectionHeader } from '@/components/common';
import { CountUp, Lantern, Orb, Reveal, StarMotif, VerifiedShield } from '@/components/decor';
import { PriceNote } from '@/components/pricing/PriceNote';
import { DateField } from '@/components/plan/DateField';
import { ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, ClipboardList, ExternalLink, Landmark, Plane, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { CITIES, PRICE_UPDATED_AT, type CityCode } from '@/data/umrah';
import { buildReadyTariffs } from '@/data/tariffs';
import { formatDateDots, formatMoney, isoDate, addDays } from '@/lib/pricing/config';
import { encodePlan } from '@/lib/sharePlan';
const START_STEPS = [{
  title: 'Reja tuzing',
  text: 'Shahar, sana, tunlar va byudjetni kiriting — qolganini bosqichma-bosqich tanlaysiz.',
  icon: ClipboardList
}, {
  title: 'Narxlarni solishtiring',
  text: 'Reys va mehmonxonalarni narx, masofa va qulaylik boʻyicha taqqoslang.',
  icon: Search
}, {
  title: 'Rasmiy sotuvchida band qiling',
  text: 'Safardosh sotmaydi: tayyor reja bilan aviakompaniya yoki mehmonxona saytiga oʻtasiz.',
  icon: ExternalLink
}];
function QuickStart() {
  const {
    navigate
  } = useRouter();
  const [origin, setOrigin] = useState<CityCode>('TAS');
  const [dateFrom, setDateFrom] = useState(() => isoDate(addDays(new Date(), 30)));
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState(1500);
  return <form onSubmit={event => {
    event.preventDefault();
    navigate(`/oz-tarifim?plan=${encodePlan({
      origin,
      destination: 'JED',
      dateFrom,
      adults: travelers,
      children: 0,
      budget
    })}`);
  }} className="card-glass mt-6 grid grid-cols-1 gap-4 p-3.5 sm:mt-8 sm:p-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.2fr_auto] lg:items-end lg:gap-3">
      <div className="min-w-0">
        <label htmlFor="qs-city" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150/80">{tr("Chiqish shahri")}</label>
        <select id="qs-city" value={origin} onChange={e => setOrigin(e.target.value as CityCode)} className="field-dark h-14 appearance-none text-sand-50">
          {CITIES.map(city => <option key={city.code} value={city.code} className="text-ink-900">
              {city.label}
            </option>)}
        </select>
      </div>

      <div className="min-w-0">
        <label htmlFor="qs-date" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150/80">{tr("Ketish sanasi")}</label>
        <DateField id="qs-date" value={dateFrom} onChange={setDateFrom} variant="dark" fieldClassName="h-14" leading={<CalendarDays className="h-4 w-4 text-gold-300" />} />
      </div>

      <div className="min-w-0">
        <label htmlFor="qs-people" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150/80">{tr("Ziyoratchilar")}</label>
        <div className="flex h-14 items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-2">
          <button type="button" onClick={() => setTravelers(v => Math.max(1, v - 1))} className="flex h-11 w-11 items-center justify-center rounded-xl text-gold-150 hover:bg-white/10" aria-label={tr("Kamaytirish")}>
            −
          </button>
          <span className="font-serif text-lg font-semibold text-sand-50">{travelers}</span>
          <button type="button" onClick={() => setTravelers(v => Math.min(6, v + 1))} className="flex h-11 w-11 items-center justify-center rounded-xl text-gold-150 hover:bg-white/10" aria-label={tr("Koʻpaytirish")}>
            +
          </button>
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="qs-budget" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150/80">{tr("Byudjet (1 kishi, $)")}</label>
        <div className="flex h-14 flex-col justify-center">
          <span className="font-serif text-lg font-semibold leading-none text-gold-150">
            {formatMoney(budget)}
          </span>
          <input id="qs-budget" type="range" min={500} max={4000} step={50} value={budget} onChange={e => setBudget(Number(e.target.value))} className="mt-1 h-7 w-full" />
        </div>
      </div>

      <button type="submit" className="btn-gold h-14 w-full !px-5 text-sm md:col-span-2 lg:col-span-1 lg:w-auto">
        <Sparkles className="h-4 w-4" />{tr("Reja tuzish")}</button>
    </form>;
}
function TariffSketch() {
  const rows = [{
    label: tr("Reys (Toshkent → Jidda)"),
    value: 380
  }, {
    label: tr("Makka · 5 tun"),
    value: 75
  }, {
    label: tr("Madina · 4 tun"),
    value: 50
  }, {
    label: 'Transport',
    value: 45
  }, {
    label: tr("Boshqa xarajatlar"),
    value: 12
  }];
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return <aside className="relative hidden lg:block" aria-label={tr("Namuna tarif")}>
      <div className="absolute -inset-5 rounded-[40px] bg-gold-400/10 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.07] p-6 shadow-lift backdrop-blur-xl">
        <StarMotif className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 text-gold-300/20" />
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150/80">{tr("Namuna tarif")}</span>
          <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-gold-150">{tr("Bepul")}</span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {rows.map(row => <li key={row.label} className="flex items-baseline justify-between gap-2">
              <span className="text-[12px] font-semibold text-sand-200/70">{row.label}</span>
              <span className="font-serif text-sm font-semibold text-sand-50">
                {formatMoney(row.value)}
              </span>
            </li>)}
        </ul>
        <div className="my-4 h-px bg-white/15" />
        <div className="flex items-end justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sand-200/60">{tr("1 kishi uchun")}</span>
          <span className="font-serif text-3xl font-semibold text-gold-150">{formatMoney(total)}</span>
        </div>
        <p className="mt-1 text-right text-[11px] text-sand-200/50">{tr("2 kishi uchun:")}{formatMoney(total * 2)}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-night-900/40 px-3 py-2">
          <span className="text-[10px] font-semibold text-sand-200/60">{tr("Narxlar taxminiy ·")}{formatDateDots(PRICE_UPDATED_AT)}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-gold-150">{tr("Sotmaymiz")}</span>
        </div>
      </div>
    </aside>;
}
function Hero() {
  const {
    t,
    lang
  } = useApp();
  const goldWord = lang === 'uz' ? 'oʻzingiz' : lang === 'ru' ? 'сами' : 'your';
  const stats = [{
    value: 10,
    suffix: '+',
    label: tr("reys varianti har yoʻnalishda")
  }, {
    value: 22,
    suffix: '',
    label: tr("mehmonxona namunalari")
  }, {
    value: 4,
    suffix: '',
    label: tr("tayyor tarif")
  }, {
    value: 8,
    suffix: '',
    label: tr("yoʻriqnoma qadami")
  }];
  return <section className="relative overflow-hidden bg-night-950 pb-2">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_0%,#0F5132_0%,#06281C_38%,#041D14_100%)]" aria-hidden="true" />
      <div className="pattern-stars absolute -inset-[30%] opacity-[0.07] animate-spin-slower will-change-transform" aria-hidden="true" />
      <Orb className="-left-24 top-10 h-96 w-96" color="gold" />
      <Orb color="emerald" className="right-[-10%] top-1/3 h-[28rem] w-[28rem]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-sand-50" />

      <div className="container-page relative py-10 sm:py-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold-150 backdrop-blur-md sm:px-4 sm:py-2 sm:text-[11px]">
            <VerifiedShield className="h-3.5 w-3.5 shrink-0" />{tr("Bepul yoʻriqnoma va narx solishtirish")}</span>

          <h1 className="title-serif h1-fluid mt-4 text-balance leading-[1.06] text-sand-50 sm:mt-6">{tr("Umra rejangizni")}{' '}
            <span className="gold-text gold-word italic">{goldWord}</span>{tr("tuzing")}</h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-sand-200/75 sm:mt-5 sm:text-lg">{tr("Reys, mehmonxona va byudjetni solishtirib, oʻzingizga mos umra rejasini tuzing.")}</p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <Link to="/oz-tarifim" className="btn-gold w-full sm:w-auto">
              <ClipboardList className="h-4 w-4" />{tr("Reja tuzish")}</Link>
            <Link to="/tayyor-tariflar" className="btn-glass w-full sm:w-auto">
              <Sparkles className="h-4 w-4 text-gold-150" />{tr("Tayyor tariflar")}</Link>
          </div>

          <div className="mt-6 grid max-w-lg grid-cols-2 gap-x-5 gap-y-4 sm:mt-8 sm:grid-cols-4 sm:gap-x-6">
            {stats.map(stat => <div key={stat.label} className="flex items-baseline gap-2">
                <CountUp to={stat.value} suffix={stat.suffix} className="font-serif text-3xl font-semibold text-gold-150" />
                <span className="max-w-[120px] text-[11px] font-semibold uppercase tracking-[0.12em] text-sand-200/60">
                  {stat.label}
                </span>
              </div>)}
          </div>
        </div>

        <TariffSketch />
        </div>

        <QuickStart />
        <PriceNote tone="dark" className="mt-3" />
        <p className="mt-1 text-[11px] text-sand-200/50">
          {t('brand.tagline')}{' '}{tr("· Safardosh sotmaydi, faqat solishtiradi")}</p>
      </div>
    </section>;
}
function ReadyPreview() {
  const tariffs = useMemo(() => buildReadyTariffs({
    origin: 'TAS',
    destination: 'JED',
    nightsMakkah: 5,
    nightsMadinah: 4,
    adults: 2,
    children: 0
  }), []);
  return <Reveal as="section">
      <SectionHeader title={tr("Tayyor tariflar")} subtitle={tr("Bir xil maʼlumotlardan avtomatik yigʻilgan 4 ta kombinatsiya — tahrirlash uchun ochiq")} action={<Link to="/tayyor-tariflar" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-gold-400/40 bg-white px-4 text-xs font-extrabold uppercase tracking-wider text-gold-700 transition-all duration-300 hover:border-gold-500 hover:bg-gold-50">{tr("Barchasini koʻrish")}<ArrowRight className="h-4 w-4" />
          </Link>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tariffs.map(tariff => <Link key={tariff.id} to="/tayyor-tariflar" className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/60 hover:shadow-soft">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold-700">
              {tariff.name}
            </span>
            <span className="mt-2 font-serif text-2xl font-semibold text-ink-900">
              {formatMoney(tariff.totalPerPerson)}
            </span>
            <span className="mt-1 text-[11px] leading-snug text-ink-500">{tr("1 kishi ·")}{tariff.nightsMakkah + tariff.nightsMadinah}{' '}{tr("tun")}</span>
            <span className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-ink-500">
              <Plane className="h-3.5 w-3.5 text-primary-600" />
              {tariff.flight.stops === 0 ? tr("Toʻgʻridan-toʻgʻri") : `${tariff.flight.stops} ${tr("aktarish")}`}
            </span>
            <span className="mt-1 text-[11px] text-ink-400">
              {tariff.makkahHotel.distanceM}{' '}{tr("m Haramgacha")}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-primary-700">{tr("Tafsilot")}<ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>)}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-ink-400">{tr("Narxlar yangilangan:")}{formatDateDots(PRICE_UPDATED_AT)}{' '}{tr("· 2 kishi, 5+4 tun")}</p>
        <PriceNote />
      </div>
    </Reveal>;
}
function GuideTeaser() {
  const items = [tr("Yagona Haj va Umra portalida roʻyxatdan oʻtish"), tr("Umra vizasi va chipta"), tr("Mehmonxona va sugʻurta"), tr("Nusuk ruxsatnomalari va hujjatlar")];
  return <section className="relative overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-br from-primary-50 via-white to-sand-100 p-4 sm:rounded-[32px] sm:p-8">
      <div className="pointer-events-none absolute inset-0 pattern-emerald opacity-[0.05]" aria-hidden="true" />
      <StarMotif className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 text-gold-400/20" />
      <div className="relative grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/40 bg-gold-100/60">
              <Landmark className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gold-700">{tr("8 qadam")}</span>
          </div>
          <h2 className="title-serif h2-fluid mt-3 text-ink-900">{tr("Yoʻriqnoma")}</h2>
          <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-500">{tr("Mustaqil umra safariga tayyorgarlikni qadamma-qadam bajaring. Har bir qadamda rasmiy havola va belgilash uchun checkbox bor.")}</p>
          <Link to="/yoriqnoma" className="btn-primary mt-5 w-full sm:w-auto">
            <CheckCircle2 className="h-4 w-4" />{tr("Yoʻriqnomani ochish")}</Link>
        </div>
        <ol className="space-y-2">
          {items.map((item, index) => <li key={item} className="flex items-start gap-3 rounded-2xl border border-white bg-white/85 px-4 py-3 text-[13px] font-semibold text-ink-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-[10px] font-extrabold text-primary-700">
                {index + 1}
              </span>
              {item}
            </li>)}
        </ol>
      </div>
    </section>;
}
function FirmsTeaser() {
  return <section className="grid gap-4 md:grid-cols-2">
      <div className="relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-5">
        <BadgeCheck className="h-8 w-8 text-primary-700" />
        <h3 className="mt-3 font-serif text-xl font-semibold text-ink-900">{tr("Firmani tekshir")}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">{tr("Litsenziya raqami yoki nom boʻyicha operatorning holatini tekshiring.")}</p>
        <Link to="/firmani-tekshir" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gold-700 hover:text-gold-600">{tr("Tekshirish")}<ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-5">
        <ShieldCheck className="h-8 w-8 text-gold-600" />
        <h3 className="mt-3 font-serif text-xl font-semibold text-ink-900">{tr("Litsenziyali firmalar")}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">{tr("Tayyor paket afzal koʻrsangiz — tasdiqlangan operatorlar roʻyxati.")}</p>
        <Link to="/litsenziyali-firmalar" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gold-700 hover:text-gold-600">{tr("Roʻyxatni koʻrish")}<ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>;
}
export function HomePage() {
  const {
    t
  } = useApp();
  return <>
      <Hero />

      <div className="container-page space-y-12 py-10 sm:space-y-16 sm:py-14">
        <Reveal as="section">
          <SectionHeader title={tr("Qanday ishlaydi")} subtitle={tr("Uch qadamda reja — Safardosh faqat hisoblaydi va solishtiradi")} />
          <ol className="grid gap-4 sm:grid-cols-3">
            {START_STEPS.map((step, index) => <li key={step.title} className="group relative flex flex-col gap-3 rounded-3xl border border-white bg-white/85 p-5 shadow-soft backdrop-blur-sm transition-all duration-[400ms] hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-night-700 to-night-900 text-gold-150">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-3xl font-semibold text-gold-400/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink-900">{tr(step.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{tr(step.text)}</p>
                </div>
              </li>)}
          </ol>
          <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-gold-400/25 bg-white/80 px-4 py-3 text-sm text-ink-600">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />{tr("Narxlar taxminiy va oxirgi yangilanish sanasi har bir narx blokida koʻrsatilgan.")}</p>
        </Reveal>

        <ReadyPreview />
        <GoldRule />
        <GuideTeaser />
        <FirmsTeaser />

        <p className="rounded-2xl border border-ink-100 bg-white px-4 py-4 text-[12px] leading-relaxed text-ink-500">
          {t('footer.disclaimerText')}
        </p>

        <div className="flex items-center justify-center gap-2 text-gold-700">
          <Lantern className="h-5 w-5" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">{tr("Safardosh · umra rejalashtiruvchisi")}</span>
          <Users className="h-4 w-4 text-ink-300" />
        </div>
      </div>
    </>;
}