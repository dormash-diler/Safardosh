import { tr } from "@/lib/tr";
import { useEffect, useState } from 'react';
import { SlidersHorizontal, Star, X } from 'lucide-react';
import { RangeField } from '@/components/plan/controls';
export type DistanceBand = 'any' | '300' | '800' | '1500';
export interface HotelFilters {
  maxPrice: number;
  distance: DistanceBand;
  stars: number[];
}
export const defaultHotelFilters: HotelFilters = {
  maxPrice: 250,
  distance: 'any',
  stars: []
};
const DISTANCE_OPTIONS: {
  value: DistanceBand;
  label: string;
}[] = [{
  value: 'any',
  label: 'Barchasi'
}, {
  value: '300',
  label: '<300 m'
}, {
  value: '800',
  label: '<800 m'
}, {
  value: '1500',
  label: '<1.5 km'
}];
export function HotelFilterSheet({
  open,
  onClose,
  value,
  onApply,
  resultCount,
  maxDistanceLabel
}: {
  open: boolean;
  onClose: () => void;
  value: HotelFilters;
  onApply: (v: HotelFilters) => void;
  resultCount: number;
  maxDistanceLabel: string;
}) {
  const [draft, setDraft] = useState<HotelFilters>(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);
  if (!open) return null;
  const toggleStar = (star: number) => setDraft(d => ({
    ...d,
    stars: d.stars.includes(star) ? d.stars.filter(s => s !== star) : [...d.stars, star].sort()
  }));
  return <div className="fixed inset-0 z-[60] flex items-end bg-night-950/70 backdrop-blur-md sm:items-center sm:justify-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={tr("Mehmonxona filtrlari")}>
      <div className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-gold-400/20 bg-sand-50 shadow-[0_40px_120px_-40px_rgba(4,29,20,0.9)] sm:max-w-md sm:rounded-[28px]" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 border-b border-ink-100 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold-400/35 bg-gold-100/60">
              <SlidersHorizontal className="h-5 w-5 text-gold-700" />
            </span>
            <div>
              <h2 className="title-serif text-lg text-ink-900">{tr("Filtrlar")}</h2>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                {maxDistanceLabel}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100" aria-label={tr("Yopish")}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4">
          <RangeField label={tr("Narx (1 kishi, $)")} value={draft.maxPrice} min={25} max={700} step={5} suffix="$" onChange={v => setDraft(d => ({
          ...d,
          maxPrice: v
        }))} />

          <div>
            <span className="mb-2 block text-sm font-semibold text-ink-700">{tr("Masofa")}</span>
            <div className="grid grid-cols-2 gap-2">
              {DISTANCE_OPTIONS.map(option => <button key={option.value} type="button" onClick={() => setDraft(d => ({
              ...d,
              distance: option.value
            }))} aria-pressed={draft.distance === option.value} className={`min-h-[44px] rounded-xl border px-3 text-xs font-bold transition-colors ${draft.distance === option.value ? 'border-gold-400 bg-gold-100 text-gold-800' : 'border-ink-200 bg-white text-ink-600'}`}>
                  {tr(option.label)}
                </button>)}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-sm font-semibold text-ink-700">{tr("Yulduzlar")}</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => <button key={star} type="button" onClick={() => toggleStar(star)} aria-pressed={draft.stars.includes(star)} aria-label={`${star} ${tr("yulduzli")}`} className={`flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-xl border text-xs font-extrabold transition-colors ${draft.stars.includes(star) ? 'border-gold-400 bg-gold-100 text-gold-800' : 'border-ink-200 bg-white text-ink-500'}`}>
                  {star}
                  <Star className="h-3 w-3" />
                </button>)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-ink-100 bg-sand-50 px-4 py-3" style={{
        paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))'
      }}>
          <button type="button" onClick={() => setDraft(defaultHotelFilters)} className="btn-secondary !min-h-[48px] flex-1 text-xs">{tr("Tozalash")}</button>
          <button type="button" onClick={() => {
          onApply(draft);
          onClose();
        }} className="btn-gold !min-h-[48px] flex-1 text-xs">{tr("Qoʻllash (")}{resultCount})
          </button>
        </div>
      </div>
    </div>;
}