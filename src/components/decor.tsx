import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/** Hand-drawn fanus (lantern) — inline SVG, no photos. */
export function Lantern({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="lanternGold" x1="8" y1="4" x2="40" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E7B4" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A8821C" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#F6E7B4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="34" r="22" fill="url(#lanternGlow)" />
      <g stroke="url(#lanternGold)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 3.5v3" />
        <circle cx="24" cy="8" r="2" />
        <path d="M16.5 13h15l-2.5 4h-10z" />
        <path d="M18.5 17h11l3 21.5h-17z" />
        <path d="M22 17v21.5M26 17v21.5" strokeOpacity="0.55" />
        <path d="M15.5 38.5h17l-2.5 5h-12z" />
        <path d="M24 43.5v5" />
        <circle cx="24" cy="51" r="2.2" />
      </g>
      <circle cx="24" cy="27" r="3.4" fill="#F6E7B4" fillOpacity="0.75" />
    </svg>
  );
}

/** Crescent and star motif. */
export function CrescentStar({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="crescentGold" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E7B4" />
          <stop offset="1" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      <path
        d="M24.5 5.5a14.5 14.5 0 1 0 9 25.8A16.5 16.5 0 1 1 24.5 5.5Z"
        fill="url(#crescentGold)"
      />
      <path
        d="M30.5 8.2l1.2 3.1 3.1 1.2-3.1 1.2-1.2 3.1-1.2-3.1-3.1-1.2 3.1-1.2 1.2-3.1Z"
        fill="url(#crescentGold)"
      />
    </svg>
  );
}

/** Gold verified shield used for licensed firms. */
export function VerifiedShield({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="shieldGold" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E7B4" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A8821C" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.2l8 3.1v6.2c0 4.6-3.2 8.3-8 10.3-4.8-2-8-5.7-8-10.3V5.3l8-3.1z"
        fill="url(#shieldGold)"
      />
      <path
        d="M8.4 12.1l2.5 2.5 4.7-4.9"
        fill="none"
        stroke="#06281C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Decorative 8-point star used in card corners. */
export function StarMotif({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path
        d="M24 3l6.3 14.7L45 24l-14.7 6.3L24 45l-6.3-14.7L3 24l14.7-6.3L24 3Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M24 11l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}

/** Simple mini sparkline for firm cards. */
export function Sparkline({
  values,
  className = 'h-10 w-full',
}: {
  values: number[];
  className?: string;
}) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const step = 100 / Math.max(values.length - 1, 1);
  const points = values
    .map((v, i) => {
      const x = i * step;
      const y = 34 - ((v - min) / Math.max(max - min, 1)) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#D4AF37" stopOpacity="0.35" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,40 ${points} 100,40`} fill="url(#sparkFill)" />
      <polyline
        points={points}
        fill="none"
        stroke="#C9A227"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Scroll reveal wrapper (fade + rise), disabled for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li';
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

/** Animated number count-up that starts when scrolled into view. */
export function CountUp({
  to,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1400,
  className,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(to * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Ambient light orb used across dark sections. */
export function Orb({
  className = '',
  color = 'gold',
}: {
  className?: string;
  color?: 'gold' | 'emerald';
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${
        color === 'gold'
          ? 'bg-gold-400/20'
          : 'bg-primary-400/20'
      } ${className}`}
    />
  );
}
