import { tr } from "@/lib/tr";
import { useMemo, useState } from 'react';
import { OPERATORS, type Operator } from '@/data/umrah';
import { GoldRule } from '@/components/common';
import { Orb, StarMotif } from '@/components/decor';
import { PersonalLink } from '@/components/plan/PersonalLink';
import { PriceNote } from '@/components/pricing/PriceNote';
import { AlertTriangle, BadgeCheck, CheckCircle2, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
function StatusBadge({
  status
}: {
  status: Operator['status'];
}) {
  const active = status === 'active';
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider ${active ? 'bg-primary-50 text-primary-700' : 'bg-error-50 text-error-700'}`}>
      {active ? <BadgeCheck className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
      {active ? tr("Faol litsenziya") : tr("Toʻxtatilgan")}
    </span>;
}
export function CheckFirmPage() {
  const [query, setQuery] = useState('');
  const [report, setReport] = useState({
    name: '',
    phone: '',
    description: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return OPERATORS;
    return OPERATORS.filter(operator => operator.name.toLowerCase().includes(term) || operator.license.toLowerCase().includes(term));
  }, [query]);
  return <div className="pb-12">
      <section className="relative overflow-hidden bg-night-950 pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_20%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-20 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-10 -left-8 h-40 w-40 text-gold-300/10" />
        <div className="container-page relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <ShieldCheck className="h-3.5 w-3.5" />{tr("Litsenziya tekshiruvi")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{tr("Firmani tekshir")}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sand-200/75">{tr("Operator nomi yoki litsenziya raqami boʻyicha qidiring. Roʻyxat namunaviy — rasmiy reyestr bilan solishtirib tekshiring.")}</p>
          <div className="mt-5">
            <label htmlFor="firm-search" className="sr-only">{tr("Operator nomi yoki litsenziya raqami")}</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-300" />
              <input id="firm-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={tr("Masalan: UZ-UM-0001 yoki firma nomi")} className="field-dark h-14 pl-11 text-base" />
            </div>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 mt-6 max-w-3xl sm:mt-8">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-ink-900">{tr("Natijalar (")}{results.length})
          </h2>
          <PriceNote />
        </div>

        <ul className="mt-3 space-y-2">
          {results.map(operator => <li key={operator.id} className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-ink-900">{operator.name}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                    {operator.city} · {operator.since}{' '}{tr("yildan")}</p>
                </div>
                <StatusBadge status={operator.status} />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-2">
                <p className="text-[11px] font-semibold text-ink-500">{tr("Litsenziya:")}<span className="font-extrabold text-ink-800">{operator.license}</span>
                </p>
                <PersonalLink href={operator.officialUrl} label={tr("Rasmiy reyestr (namuna)")} />
              </div>
            </li>)}
          {results.length === 0 && <li className="rounded-2xl border border-ink-100 bg-sand-50 p-6 text-center">
              <p className="text-sm font-semibold text-ink-700">{tr("Hech narsa topilmadi")}</p>
              <p className="mt-1 text-[12px] text-ink-500">{tr("Litsenziya raqamini toʻliq kiriting (masalan UZ-UM-0001) yoki nomni qisqartiring.")}</p>
            </li>}
        </ul>

        <GoldRule className="mt-8" />

        <section className="mt-6 rounded-2xl border border-gold-400/25 bg-gold-50 p-5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-gold-700" />
            <h2 className="font-serif text-lg font-semibold text-ink-900">{tr("Qanday qilib firibgarlikdan saqlanish mumkin")}</h2>
          </div>
          <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-700">
            {[tr("Litsenziya raqamini rasmiy reyestrda tekshiring."), tr("Toʻlovni faqat rasmiy hisob raqamiga oʻtkazing — shaxsiy kartaga emas."), tr("Shartnomani har bir band bilan oʻqing va nusxasini oling."), tr("Chek, toʻlov tasdiqnomasi va yozishmalarni saqlang."), tr("Juda past narx va “bugun toʻlang” bosimidan ehtiyot boʻling.")].map(tip => <li key={tip} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                {tip}
              </li>)}
          </ul>
        </section>

        <section className="mt-6 rounded-3xl border border-ink-100 bg-white p-5 shadow-soft">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-error-500" />
            <h2 className="font-serif text-xl font-semibold text-ink-900">{tr("Firibgarlik haqida xabar berish")}</h2>
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-ink-500">{tr("Ism va telefon ixtiyoriy. Xabar namunaviy tarzda qabul qilinadi (demo).")}</p>

          {sent ? <div role="status" className="mt-4 flex items-start gap-2 rounded-2xl border border-primary-600/25 bg-primary-50 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" />
              <div>
                <p className="text-sm font-bold text-primary-800">{tr("Xabar qabul qilindi")}</p>
                <p className="mt-0.5 text-[12px] text-ink-600">{tr("Rahmat. Holat tekshirilgach, kerak boʻlsa siz bilan bogʻlanamiz.")}</p>
                <button type="button" onClick={() => {
              setSent(false);
              setReport({
                name: '',
                phone: '',
                description: ''
              });
            }} className="mt-2 text-[11px] font-extrabold uppercase tracking-wider text-primary-700 underline underline-offset-4">{tr("Yangi xabar")}</button>
              </div>
            </div> : <form className="mt-4 space-y-3" onSubmit={event => {
          event.preventDefault();
          if (report.description.trim().length < 10) {
            setError(tr("Tavsif kamida 10 belgidan iborat boʻlishi kerak."));
            return;
          }
          setError(null);
          setSent(true);
        }}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="report-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">{tr("Ism (ixtiyoriy)")}</label>
                  <input id="report-name" type="text" value={report.name} onChange={e => setReport(r => ({
                ...r,
                name: e.target.value
              }))} className="field" placeholder={tr("Ismingiz")} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="report-phone" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">{tr("Telefon (ixtiyoriy)")}</label>
                  <input id="report-phone" type="tel" inputMode="tel" value={report.phone} onChange={e => setReport(r => ({
                ...r,
                phone: e.target.value
              }))} className="field" placeholder="+998 __ ___ __ __" autoComplete="tel" />
                </div>
              </div>
              <div>
                <label htmlFor="report-text" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">{tr("Nima sodir boʻldi?")}</label>
                <textarea id="report-text" rows={4} value={report.description} onChange={e => setReport(r => ({
              ...r,
              description: e.target.value
            }))} className="field min-h-[120px] py-3" placeholder={tr("Firma nomi, sana va holat tavsifi")} required aria-describedby={error ? "report-error" : undefined} />
              </div>
              {error && <p id="report-error" role="alert" className="text-[12px] font-semibold text-error-600">
                  {error}
                </p>}
              <button type="submit" className="btn-gold w-full !min-h-[48px] text-xs">{tr("Xabar yuborish")}</button>
              <p className="text-[11px] leading-relaxed text-ink-400">{tr("Safardosh toʻlov qabul qilmaydi va pul qaytarmaydi. Rasmiy shikoyat uchun litsenziya bergan organlarga murojaat qiling.")}</p>
            </form>}
        </section>
      </div>
    </div>;
}