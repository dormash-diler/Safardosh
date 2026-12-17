import { tr } from '@/lib/tr';

export interface DonutSegment {
  key: string;
  label: string;
  value: number;
  color: string;
}

export function PriceDonut({
  segments,
  total,
  size = 92,
}: {
  segments: DonutSegment[];
  total: number;
  size?: number;
}) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const safeTotal = total > 0 ? total : 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      role="img"
      aria-label={`${tr("Narx taqsimoti:")} ${segments
        .map((s) => `${s.label} ${Math.round((s.value / safeTotal) * 100)}%`)
        .join(', ')}`}
      className="shrink-0"
    >
      <circle cx="44" cy="44" r={radius} fill="none" stroke="#EEEAE0" strokeWidth="12" />
      <g transform="rotate(-90 44 44)">
        {segments.map((segment) => {
          const fraction = segment.value / safeTotal;
          const dash = fraction * circumference;
          const node = (
            <circle
              key={segment.key}
              cx="44"
              cy="44"
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth="12"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return node;
        })}
      </g>
    </svg>
  );
}
