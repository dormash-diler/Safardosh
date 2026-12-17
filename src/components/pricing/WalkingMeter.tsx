import { Footprints } from 'lucide-react';
import { distanceLabel } from '@/lib/pricing/distance';

export function WalkingMeter({
  distanceM,
  label = 'Haramgacha',
  className = '',
}: {
  distanceM: number;
  label?: string;
  className?: string;
}) {
  // Closer to the masjid fills the meter, so shorter walks read as better.
  const ratio = Math.max(0.05, Math.min(1, 1 - distanceM / 3200));
  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-ink-500">
        <span className="inline-flex items-center gap-1">
          <Footprints className="h-3 w-3 text-primary-600" />
          {label}
        </span>
        <span className="font-extrabold tabular-nums text-ink-800">{distanceLabel(distanceM)}</span>
      </div>
      <div
        className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-ink-100"
        role="img"
        aria-label={`${label} ${distanceLabel(distanceM)}`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-600 via-primary-500 to-gold-400"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
}
