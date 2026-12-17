import type { ReactNode } from 'react';
import { Lantern, StarMotif } from '@/components/decor';

export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logoEmerald" x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F5132" />
          <stop offset="1" stopColor="#06281C" />
        </linearGradient>
        <linearGradient id="logoGold" x1="10" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E7B4" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A8821C" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="40" height="40" rx="13" fill="url(#logoEmerald)" />
      <rect
        x="2.75"
        y="2.75"
        width="38.5"
        height="38.5"
        rx="12.4"
        fill="none"
        stroke="url(#logoGold)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M22 9l5.6 12.4L40 27l-12.4 5.6L22 45l-5.6-12.4L4 27l12.4-5.6L22 9Z"
        transform="translate(0 -5) scale(0.92)"
        fill="url(#logoGold)"
      />
      <path
        d="M22 15.5l3.4 6.9 6.9 3.4-6.9 3.4-3.4 6.9-3.4-6.9-6.9-3.4 6.9-3.4 3.4-6.9Z"
        fill="none"
        stroke="#FBF7EE"
        strokeOpacity="0.65"
        strokeWidth="0.9"
      />
      <circle cx="22" cy="25.8" r="2" fill="#06281C" />
    </svg>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  tone = 'light',
  lantern = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  tone?: 'light' | 'dark';
  lantern?: boolean;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div className="max-w-2xl min-w-0">
        {(eyebrow || lantern) && (
          <div className="mb-3 flex items-center gap-2.5">
            {lantern && (
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                  tone === 'dark'
                    ? 'border-gold-400/30 bg-gold-400/10'
                    : 'border-gold-400/40 bg-gold-100/60'
                }`}
              >
                <Lantern className="h-5 w-5" />
              </span>
            )}
            {eyebrow && (
              <span
                className={`text-[11px] font-extrabold uppercase tracking-[0.2em] ${
                  tone === 'dark' ? 'text-gold-150' : 'text-gold-700'
                }`}
              >
                {eyebrow}
              </span>
            )}
          </div>
        )}
        <h2
          className={`title-serif h2-fluid text-balance ${
            tone === 'dark' ? 'text-sand-50' : 'text-ink-900'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-2.5 text-[15px] leading-relaxed sm:mt-3 sm:text-base ${
              tone === 'dark' ? 'text-sand-200/80' : 'text-ink-500'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-sm font-extrabold text-gold-700 ${className}`}>
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
        <defs>
          <linearGradient id="starGold" x1="2" y1="2" x2="18" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F6E7B4" />
            <stop offset="0.6" stopColor="#D4AF37" />
            <stop offset="1" stopColor="#A8821C" />
          </linearGradient>
        </defs>
        <path
          d="M10 1.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.8l5.9-.9L10 1.6z"
          fill="url(#starGold)"
        />
      </svg>
      {rating.toFixed(1)}
    </span>
  );
}

export function SkeletonCard({ tall = false }: { tall?: boolean }) {
  const shimmer =
    'rounded-xl bg-gradient-to-r from-sand-200 via-sand-100 to-sand-200 bg-[length:200%_100%] animate-shimmer';
  return (
    <div className="card-surface flex min-w-0 flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <div className={`${shimmer} h-11 w-11 rounded-full`} />
        <div className="flex-1 space-y-2">
          <div className={`${shimmer} h-4 w-2/3`} />
          <div className={`${shimmer} h-3 w-1/3`} />
        </div>
      </div>
      <div className={`${shimmer} h-16 w-full rounded-2xl`} />
      <div className={`${shimmer} h-3 w-full`} />
      <div className={`${shimmer} h-3 w-4/5`} />
      {tall && <div className={`${shimmer} h-10 w-full rounded-2xl`} />}
    </div>
  );
}

export function CornerMotif({ tone = 'gold' }: { tone?: 'gold' | 'emerald' }) {
  return (
    <StarMotif
      className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 ${
        tone === 'gold' ? 'text-gold-400/20' : 'text-primary-900/10'
      }`}
    />
  );
}

export function GoldRule({ className = '' }: { className?: string }) {
  return <div className={`hairline w-full ${className}`} aria-hidden="true" />;
}
