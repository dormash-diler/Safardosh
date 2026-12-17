import { tr } from "@/lib/tr";
import { Link } from '@/lib/router';
import { OPERATORS } from '@/data/umrah';
import { GoldRule } from '@/components/common';
import { Orb, StarMotif } from '@/components/decor';
import { PersonalLink } from '@/components/plan/PersonalLink';
import { PriceNote } from '@/components/pricing/PriceNote';
import { BadgeCheck, ShieldAlert, ShieldCheck } from 'lucide-react';
export function LicensedFirmsPage() {
  return <div className="pb-12">
      <section className="relative overflow-hidden bg-night-950 pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_20%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-20 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-10 -left-8 h-40 w-40 text-gold-300/10" />
        <div className="container-page relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <ShieldCheck className="h-3.5 w-3.5" />{tr("Tayyor paket")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{tr("Litsenziyali firmalar")}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sand-200/75">{tr("Oʻzingiz reja tuzishni xohlamasangiz, tayyor paket taklif qiladigan tasdiqlangan operatorlarga murojaat qilishingiz mumkin. Safardosh ular bilan shartnoma tuzmaydi va toʻlov qabul qilmaydi.")}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/firmani-tekshir" className="btn-gold !min-h-[44px] text-[11px]">{tr("Litsenziyani tekshirish")}</Link>
            <Link to="/oz-tarifim" className="btn-glass !min-h-[44px] text-[11px]">{tr("Avval reja tuzaman")}</Link>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 mt-6 max-w-3xl sm:mt-8">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-ink-900">{tr("Operatorlar (")}{OPERATORS.length})
          </h2>
          <PriceNote />
        </div>

        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {OPERATORS.map(operator => {
          const active = operator.status === 'active';
          return <li key={operator.id} className="flex flex-col rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 text-[13px] font-bold leading-snug text-ink-900">
                    {operator.name}
                  </p>
                  <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${active ? 'bg-primary-50 text-primary-700' : 'bg-error-50 text-error-700'}`}>
                    {active ? <BadgeCheck className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
                    {active ? tr("Faol") : tr("Toʻxtatilgan")}
                  </span>
                </div>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                  {operator.city} · {operator.since}{' '}{tr("yildan")}</p>
                <p className="mt-2 text-[11px] font-semibold text-ink-500">{tr("Litsenziya:")}<span className="font-extrabold text-ink-800">{operator.license}</span>
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink-100 pt-2">
                  <span className="text-[9px] text-ink-400">{tr("Namunaviy maʼlumot")}</span>
                  <PersonalLink href={operator.officialUrl} label={tr("Sayt")} />
                </div>
              </li>;
        })}
        </ul>

        <GoldRule className="mt-8" />

        <div className="mt-6 rounded-2xl border border-gold-400/25 bg-gold-50 p-4">
          <p className="text-[12px] leading-relaxed text-gold-800">{tr("Roʻyxat namunaviy. Haqiqiy litsenziyani rasmiy reyestrda tekshiring. Safardosh umra tashkil qilmaydi, chipta yoki mehmonxona sotmaydi va toʻlov qabul qilmaydi.")}</p>
        </div>
      </div>
    </div>;
}