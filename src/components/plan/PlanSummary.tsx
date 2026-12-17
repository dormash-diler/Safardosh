import { tr } from "@/lib/tr";
import { useMemo } from 'react';
import { CheckCircle2, ChevronRight, TrendingDown, TriangleAlert } from 'lucide-react';
import { usePlanStore } from '@/store/planStore';
import { computePlanCost } from '@/lib/planCost';
import { cheaperAlternatives } from '@/lib/alternatives';
import { formatMoney } from '@/lib/pricing/config';
import { PriceDonut, type DonutSegment } from '@/components/pricing/PriceDonut';
import { DONUT_COLORS } from '@/lib/pricing/donutPalette';
import { PriceNote } from '@/components/pricing/PriceNote';
import { Lantern, Orb, StarMotif } from '@/components/decor';
export function PlanSummary({
  className = ''
}: {
  className?: string;
}) {
  const plan = usePlanStore();
  const cost = useMemo(() => computePlanCost(plan), [plan]);
  const alternatives = useMemo(() => cheaperAlternatives(plan), [plan]);
  const over = cost.totalPerPerson - plan.budget;
  const segments: DonutSegment[] = [{
    key: 'reys',
    label: 'Reys',
    value: cost.flight,
    color: DONUT_COLORS.reys
  }, {
    key: 'makka',
    label: 'Makka',
    value: cost.makkah,
    color: DONUT_COLORS.makka
  }, {
    key: 'madina',
    label: 'Madina',
    value: cost.madinah,
    color: DONUT_COLORS.madina
  }, {
    key: 'transport',
    label: 'Transport',
    value: cost.transport,
    color: DONUT_COLORS.transport
  }, {
    key: 'boshqa',
    label: 'Boshqa',
    value: cost.extra,
    color: DONUT_COLORS.boshqa
  }];
  return <div className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br from-night-800 via-night-900 to-night-950 text-sand-50 shadow-[0_35px_80px_-45px_rgba(4,29,20,0.9)] ${className}`}>
      <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.08]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-150 via-gold-400 to-gold-600" />
      <Orb className="-right-12 -top-16 h-44 w-44" />
      <StarMotif className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 text-gold-300/10" />

      <div className="relative p-5">
        <div className="flex items-center gap-2.5">
          <Lantern className="h-6 w-6" />
          <h2 className="font-serif text-xl font-semibold text-gold-150">{tr("Mening tarifim")}</h2>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <PriceDonut segments={segments} total={cost.totalPerPerson} size={88} />
          <ul className="min-w-0 flex-1 space-y-1">
            {segments.map(segment => <li key={segment.key} className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold text-sand-200/70">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{
                backgroundColor: segment.color
              }} />
                  <span className="truncate">{segment.label}</span>
                </span>
                <span className="shrink-0 text-[10px] font-extrabold tabular-nums text-sand-50">
                  {formatMoney(segment.value, plan.currency)}
                </span>
              </li>)}
          </ul>
        </div>

        <div className="mt-4 border-t border-white/15 pt-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sand-200/60">{tr("1 kishi uchun")}</p>
          <p className="mt-0.5 font-serif text-2xl font-semibold tabular-nums text-gold-150">
            {formatMoney(cost.totalPerPerson, plan.currency)}
          </p>
          <p className="mt-1 text-[11px] text-sand-200/70">
            {cost.people} {tr("kishi uchun:")}{' '}
            <span className="font-bold text-sand-50">
              {formatMoney(cost.totalGroup, plan.currency)}
            </span>
          </p>

          <div className={`mt-3 flex items-start gap-2 rounded-xl border px-3 py-2 text-[11px] font-semibold ${over > 0 ? 'border-error-500/40 bg-error-500/10 text-[#F3B8B8]' : 'border-primary-400/40 bg-primary-500/10 text-[#B9E3C9]'}`}>
            {over > 0 ? <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
            <span>
              {over > 0 ? `${tr("Byudjetdan")} ${formatMoney(over, plan.currency)} ${tr("ortiqcha")}` : `${tr("Byudjetga sigʻadi")} · ${formatMoney(Math.abs(over), plan.currency)} ${tr("zaxira")}`}
            </span>
          </div>
        </div>

        {alternatives.length > 0 && <div className="mt-4 border-t border-white/15 pt-3">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-sand-200/60">
              <TrendingDown className="h-3.5 w-3.5" />{tr("Arzonroq variantlar")}</p>
            <ul className="mt-2 space-y-1.5">
              {alternatives.map(alternative => <li key={alternative.key}>
                  <button type="button" onClick={() => {
              const {
                patch
              } = alternative;
              if (patch.flightId) plan.setField('flightId', patch.flightId);
              if (patch.makkahId) plan.setField('makkahId', patch.makkahId);
              if (patch.madinahId) plan.setField('madinahId', patch.madinahId);
            }} className="flex w-full items-start justify-between gap-2 rounded-lg px-1 py-1 text-left text-[11px] leading-snug text-sand-200/80 transition-colors hover:text-sand-50">
                    <span className="min-w-0">
                      {alternative.label}{' '}
                      <span className="font-extrabold text-gold-150">
                        {formatMoney(alternative.save, plan.currency)}
                      </span>{' '}{tr("tejaysiz")}</span>
                    <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-150/60" />
                  </button>
                </li>)}
            </ul>
          </div>}

        <div className="mt-4 border-t border-white/15 pt-3">
          <PriceNote tone="dark" />
          <p className="mt-1.5 text-[10px] leading-relaxed text-sand-200/50">{tr("Safardosh xarid qilmaydi — reys va mehmonxonalarni rasmiy sotuvchilardan oʻzingiz band qilasiz.")}</p>
        </div>
      </div>
    </div>;
}