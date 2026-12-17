import type { ReactNode } from 'react';
import { tr } from '@/lib/tr';

export function Stepper({
  label,
  value,
  onChange,
  min,
  max,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-semibold text-ink-700">{label}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange(Math.max(min, value - 1))}
            disabled={value <= min}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 bg-sand-50 text-lg font-bold text-primary-700 transition-colors hover:border-gold-400 disabled:opacity-40"
            aria-label={`${tr("Kamaytirish:")} ${label}`}
          >
            −
          </button>
          <span className="w-7 text-center font-serif text-lg font-semibold text-ink-900">
            {value}
          </span>
          <button
            type="button"
            onClick={() => onChange(Math.min(max, value + 1))}
            disabled={value >= max}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 bg-sand-50 text-primary-700 transition-colors hover:border-gold-400 disabled:opacity-40"
            aria-label={`${tr("Koʻpaytirish:")} ${label}`}
          >
            +
          </button>
        </div>
      </div>
      {hint && <p className="mt-0.5 text-[10px] text-ink-400">{hint}</p>}
    </div>
  );
}

export function SortChips<T extends string>({
  options,
  value,
  onChange,
  label = tr('Saralash'),
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div>
      <span className="sr-only">{label}</span>
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className={`min-h-[44px] shrink-0 rounded-full border px-4 text-[11px] font-extrabold uppercase tracking-wider transition-colors ${
              value === option.value
                ? 'border-transparent bg-night-700 text-sand-50'
                : 'border-ink-200 bg-white text-ink-600 hover:border-gold-400/60'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RangeField({
  label,
  icon,
  value,
  min,
  max,
  step = 1,
  suffix,
  onChange,
}: {
  label: string;
  icon?: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-700">
          {icon}
          {label}
        </span>
        <span className="rounded-full bg-night-700 px-3 py-1 text-xs font-extrabold text-gold-150">
          {value.toLocaleString('ru-RU')}
          {suffix ? ` ${suffix}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
    </div>
  );
}

export function SkeletonRows({ rows = 3 }: { rows?: number }) {
  const shimmer =
    'animate-shimmer rounded-xl bg-gradient-to-r from-sand-200 via-sand-100 to-sand-200 bg-[length:200%_100%]';
  return (
    <div className="space-y-2" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="rounded-2xl border border-ink-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className={`${shimmer} h-10 w-10 rounded-xl`} />
            <div className="flex-1 space-y-2">
              <div className={`${shimmer} h-3.5 w-2/3`} />
              <div className={`${shimmer} h-3 w-1/3`} />
            </div>
            <div className={`${shimmer} h-6 w-16`} />
          </div>
        </div>
      ))}
    </div>
  );
}
