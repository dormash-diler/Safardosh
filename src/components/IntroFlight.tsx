import { tr } from "@/lib/tr";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection } from 'geojson';
import world from 'world-atlas/countries-110m.json';
const REGION = {
  type: 'Polygon',
  // Clockwise ring: d3-geo reads the opposite winding as the whole globe.
  coordinates: [[[30, 15], [30, 46], [75, 46], [75, 15], [30, 15]]]
} as unknown as Feature;
const COUNTRIES = feature(world as never, (world as unknown as {
  objects: {
    countries: never;
  };
}).objects.countries) as unknown as FeatureCollection;
const TOSHKENT: [number, number] = [69.24, 41.3];
const MAKKAH: [number, number] = [39.83, 21.42];
const UZBEKISTAN = '860';
const SAUDI_ARABIA = '682';

// Timeline (ms after mount).
const FLIGHT_START = 1200;
const OUT_MS = 2400;
const HOLD_MS = 1000;
const RETURN_START = FLIGHT_START + OUT_MS + HOLD_MS; // 4600
const BACK_HOME = RETURN_START + OUT_MS; // 7000
const EXIT_AT = BACK_HOME + 380; // ~7.4s
const RETURN_CAPTION = 'Xush kelibsiz';

// Top-down plane pointing east (0deg), roughly centred on the origin.
const PLANE_D = 'M 22 0 C 22 -1.7 20 -3 17 -3.4 L 4 -3.4 L -6 -16 L -11 -16 L -5 -3.4 L -13 -3.4 L -17 -7.6 L -20 -7.6 L -18 -1.6 L -18 1.6 L -20 7.6 L -17 7.6 L -13 3.4 L -5 3.4 L -11 16 L -6 16 L 4 3.4 L 17 3.4 C 20 3 22 1.7 22 0 Z';
const PLANE_WIDTH_UNITS = 42;
function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(tr("(max-width: 767px)")).matches);
  useEffect(() => {
    const mq = window.matchMedia(tr("(max-width: 767px)"));
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return mobile;
}
function shortestAngle(from: number, to: number) {
  return ((to - from) % 360 + 540) % 360 - 180;
}
type IntroFlightProps = {
  onFinish: () => void;
  onExitStart?: () => void;
};
export function IntroFlight({
  onFinish,
  onExitStart
}: IntroFlightProps) {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
  const [exiting, setExiting] = useState(false);
  const [returned, setReturned] = useState(false);
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const width = isMobile ? 700 : 1000;
  const height = isMobile ? 920 : 620;
  const projection = useMemo(() => geoMercator().fitExtent([[26, 26], [width - 26, height - 26]], REGION), [width, height]);
  const countryPaths = useMemo(() => {
    const path = geoPath(projection);
    return COUNTRIES.features.map(country => ({
      id: String(country.id ?? ''),
      d: path(country) ?? ''
    }));
  }, [projection]);
  const toshkent = useMemo(() => projection(TOSHKENT) ?? [0, 0], [projection]);
  const makkah = useMemo(() => projection(MAKKAH) ?? [0, 0], [projection]);
  const routes = useMemo(() => {
    const [ax, ay] = toshkent;
    const [bx, by] = makkah;
    const dx = bx - ax;
    const dy = by - ay;
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const distance = Math.hypot(dx, dy) || 1;

    // Outbound bows up (negative y), return bows down, so the two never overlap.
    const outX = mx + dx * 0.1;
    const outY = my - distance * 0.42;
    const backX = bx + (ax - bx) * 0.45;
    const backY = by + (ay - by) * 0.45 + distance * 0.34;
    return {
      out: `M ${ax} ${ay} Q ${outX} ${outY} ${bx} ${by}`,
      back: `M ${bx} ${by} Q ${backX} ${backY} ${ax} ${ay}`
    };
  }, [toshkent, makkah]);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const outPathRef = useRef<SVGPathElement | null>(null);
  const backPathRef = useRef<SVGPathElement | null>(null);
  const outRevealRef = useRef<SVGPathElement | null>(null);
  const backRevealRef = useRef<SVGPathElement | null>(null);
  const planeRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);

  // Lock the page while the intro plays.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    try {
      sessionStorage.setItem('safardosh_intro_seen', '1');
    } catch {
      // storage can be blocked — the intro then simply replays
    }
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  const startExit = useCallback(() => {
    setExiting(true);
    onExitStart?.();
  }, [onExitStart]);
  useEffect(() => {
    const delay = reduce ? 900 : EXIT_AT;
    const timer = window.setTimeout(startExit, delay);
    return () => window.clearTimeout(timer);
  }, [reduce, startExit]);
  useEffect(() => {
    const timer = window.setTimeout(() => setReturned(true), BACK_HOME);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(onFinish, reduce ? 220 : 760);
    return () => window.clearTimeout(timer);
  }, [exiting, onFinish, reduce]);

  // One loop drives both legs: path reveal, plane pose, shadow and trail.
  useEffect(() => {
    if (reduce) return;
    const out = outPathRef.current;
    const back = backPathRef.current;
    const outReveal = outRevealRef.current;
    const backReveal = backRevealRef.current;
    const plane = planeRef.current;
    const shadow = shadowRef.current;
    const trail = trailRef.current;
    const svg = svgRef.current;
    if (!out || !back || !outReveal || !backReveal || !plane || !shadow || !trail || !svg) return;
    const outLength = out.getTotalLength();
    const backLength = back.getTotalLength();
    const outRevealLength = outReveal.getTotalLength();
    const backRevealLength = backReveal.getTotalLength();
    outReveal.style.strokeDasharray = `${outRevealLength} ${outRevealLength}`;
    backReveal.style.strokeDasharray = `${backRevealLength} ${backRevealLength}`;
    outReveal.style.strokeDashoffset = `${outRevealLength}`;
    backReveal.style.strokeDashoffset = `${backRevealLength}`;
    const unit = svg.getBoundingClientRect().width / width || 1;
    const baseScale = 36 / (PLANE_WIDTH_UNITS * unit);
    const startAt = performance.now() + FLIGHT_START;
    const outEndAngle = (() => {
      const at = out.getPointAtLength(Math.max(0, outLength - 1));
      const ahead = out.getPointAtLength(outLength);
      return Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180 / Math.PI;
    })();
    const backStartAngle = (() => {
      const at = back.getPointAtLength(0);
      const ahead = back.getPointAtLength(Math.min(backLength, 1));
      return Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180 / Math.PI;
    })();
    const turn = shortestAngle(outEndAngle, backStartAngle);
    let frame = 0;
    const pose = (point: {
      x: number;
      y: number;
    }, angle: number, altitude: number) => {
      const scale = baseScale * (1 + 0.25 * altitude);
      plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle}) scale(${scale})`);
      plane.style.opacity = '1';
      shadow.setAttribute('cx', String(point.x + 2 * altitude));
      shadow.setAttribute('cy', String(point.y + 9 * altitude));
      shadow.setAttribute('rx', String(15 * (1 + 0.5 * altitude) * unit * 1.4));
      shadow.setAttribute('ry', String(6 * (1 + 0.4 * altitude) * unit * 1.4));
      shadow.style.opacity = String(0.32 + 0.25 * altitude);
    };
    const writeTrail = (path: SVGPathElement, length: number, progress: number) => {
      const back0 = Math.max(0, progress - 0.1);
      let d = '';
      for (let i = 0; i <= 7; i += 1) {
        const point = path.getPointAtLength(length * (back0 + (progress - back0) * i / 7));
        d += `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y} `;
      }
      trail.setAttribute('d', d);
      trail.style.opacity = String(0.65 * Math.min(1, progress * 5) * (1 - progress * 0.25));
    };
    const tick = (time: number) => {
      const t = time - startAt;
      if (t < 0) {
        outReveal.style.strokeDashoffset = `${outRevealLength}`;
        backReveal.style.strokeDashoffset = `${backRevealLength}`;
        plane.style.opacity = '0';
        trail.style.opacity = '0';
      } else if (t < OUT_MS) {
        const p = t / OUT_MS;
        outReveal.style.strokeDashoffset = `${outRevealLength * (1 - p)}`;
        const point = out.getPointAtLength(outLength * p);
        const ahead = out.getPointAtLength(Math.min(outLength, outLength * p + 1));
        const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
        pose(point, angle, Math.sin(Math.PI * p));
        writeTrail(out, outLength, p);
      } else if (t < OUT_MS + HOLD_MS) {
        const u = (t - OUT_MS) / HOLD_MS;
        outReveal.style.strokeDashoffset = '0';
        const point = out.getPointAtLength(outLength);
        pose(point, outEndAngle + turn * u, 0);
        trail.style.opacity = '0';
      } else if (t < OUT_MS + HOLD_MS + OUT_MS) {
        const q = (t - OUT_MS - HOLD_MS) / OUT_MS;
        backReveal.style.strokeDashoffset = `${backRevealLength * (1 - q)}`;
        const point = back.getPointAtLength(backLength * q);
        const ahead = back.getPointAtLength(Math.min(backLength, backLength * q + 1));
        const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
        pose(point, angle, Math.sin(Math.PI * q));
        writeTrail(back, backLength, q);
      } else {
        backReveal.style.strokeDashoffset = '0';
        const point = back.getPointAtLength(backLength);
        const behind = back.getPointAtLength(Math.max(0, backLength - 1));
        const angle = Math.atan2(point.y - behind.y, point.x - behind.x) * 180 / Math.PI;
        pose(point, angle, 0);
        trail.style.opacity = '0';
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce, routes, isMobile, width, height]);
  return <motion.div className="fixed inset-0 z-[9999] overflow-hidden bg-[linear-gradient(180deg,#06281C_0%,#093524_55%,#0B3D2B_100%)]" initial={{
    opacity: 1
  }} animate={exiting ? {
    opacity: 0,
    scale: 1.05,
    y: -26
  } : {
    opacity: 1,
    scale: 1,
    y: 0
  }} transition={{
    duration: reduce ? 0.2 : 0.75,
    ease: 'easeInOut'
  }}>
      <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.06]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16),transparent_62%)]" aria-hidden="true" />

      {!reduce && [{
      left: '18%',
      top: '24%',
      size: 3,
      delay: 0.4
    }, {
      left: '76%',
      top: '18%',
      size: 2,
      delay: 1.3
    }, {
      left: '64%',
      top: '72%',
      size: 2,
      delay: 2.1
    }].map(star => <motion.span key={star.delay} className="pointer-events-none absolute rounded-full bg-gold-200" style={{
      left: star.left,
      top: star.top,
      width: star.size,
      height: star.size
    }} initial={{
      opacity: 0
    }} animate={{
      opacity: [0, 0.7, 0.2, 0.6],
      y: [0, -8, -2, -10]
    }} transition={{
      duration: 7,
      delay: star.delay,
      repeat: Infinity,
      repeatType: 'mirror',
      ease: 'easeInOut'
    }} aria-hidden="true" />)}

      <div className="relative flex h-full flex-col items-center justify-between px-4 pb-20 pt-8 sm:pb-16 sm:pt-12">
        <motion.div className="relative z-10 text-center" initial={{
        opacity: 0,
        y: 14
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.9,
        ease: 'easeOut'
      }}>
          <p className="gold-text font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{tr("Safardosh")}</p>
          <motion.p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.42em] text-sand-100/55 sm:text-xs" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.6,
          delay: 0.25
        }}>{tr("Umra platformasi")}</motion.p>
        </motion.div>

        {reduce ? <div /> : <div className="relative -mx-4 flex w-[100vw] flex-1 items-center justify-center sm:mx-0 sm:w-full">
            <motion.svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} className="h-auto max-h-[60dvh] w-full max-w-[900px] sm:max-h-[62dvh]" initial={{
          opacity: 0,
          scale: 0.985
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 1,
          delay: 0.4,
          ease: 'easeOut'
        }} aria-hidden="true">
              <defs>
                <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F6E7B4" />
                  <stop offset="55%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#A8821C" />
                </linearGradient>
                <radialGradient id={`${uid}-glow`}>
                  <stop offset="0%" stopColor="rgba(212,175,55,0.75)" />
                  <stop offset="100%" stopColor="rgba(212,175,55,0)" />
                </radialGradient>
                <filter id={`${uid}-plane-glow`} x="-120%" y="-120%" width="340%" height="340%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id={`${uid}-plane-shadow`} x="-100%" y="-100%" width="300%" height="300%">
                  <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#D4AF37" floodOpacity="0.8" />
                </filter>
                <filter id={`${uid}-soft`} x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <mask id={`${uid}-out`} maskUnits="userSpaceOnUse">
                  <path ref={outRevealRef} d={routes.out} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeDasharray="0 1" />
                </mask>
                <mask id={`${uid}-back`} maskUnits="userSpaceOnUse">
                  <path ref={backRevealRef} d={routes.back} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeDasharray="0 1" />
                </mask>
              </defs>

              <motion.g initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            duration: 1,
            delay: 0.4
          }}>
                {countryPaths.map(country => {
              const highlightedUz = country.id === UZBEKISTAN;
              const highlightedSa = country.id === SAUDI_ARABIA;
              return <path key={country.id} d={country.d} fill={highlightedUz ? "rgba(120,185,150,0.34)" : highlightedSa ? 'rgba(212,175,55,0.24)' : 'rgba(255,255,255,0.05)'} stroke={highlightedUz ? "rgba(246,231,180,0.9)" : highlightedSa ? 'rgba(246,231,180,0.55)' : 'rgba(255,255,255,0.14)'} strokeWidth={highlightedUz ? 1.6 : highlightedSa ? 1.2 : 0.6} strokeLinejoin="round" />;
            })}
              </motion.g>

              {/* routes (measurement paths + dotted overlays) */}
              <path ref={outPathRef} d={routes.out} fill="none" stroke="none" />
              <path ref={backPathRef} d={routes.back} fill="none" stroke="none" />
              <path d={routes.out} fill="none" stroke={`url(#${uid}-gold)`} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="0.6 9" mask={`url(#${uid}-out)`} opacity={0.95} />
              <path d={routes.back} fill="none" stroke={`url(#${uid}-gold)`} strokeWidth={2.2} strokeLinecap="round" strokeDasharray="0.6 9" mask={`url(#${uid}-back)`} opacity={0.5} />

              {/* Toshkent */}
              <motion.circle cx={toshkent[0]} cy={toshkent[1]} r={isMobile ? 8 : 6} fill={`url(#${uid}-gold)`} initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            duration: 0.4,
            delay: 1.2
          }} />
              <motion.circle cx={toshkent[0]} cy={toshkent[1]} r={10} fill="none" stroke="#E4C878" strokeWidth={1.2} initial={{
            opacity: 0
          }} animate={{
            opacity: [0, 0.55, 0],
            scale: [0.7, 1.7, 1.7]
          }} transition={{
            duration: 2.2,
            delay: 1.2,
            repeat: Infinity,
            ease: 'easeOut'
          }} style={{
            transformOrigin: `${toshkent[0]}px ${toshkent[1]}px`
          }} />
              <motion.text x={toshkent[0] - 14} y={toshkent[1] - 14} fill="#F6E7B4" fontSize={isMobile ? 30 : 20} fontWeight={700} letterSpacing="0.06em" textAnchor="end" initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            duration: 0.5,
            delay: 1.2
          }}>{tr("Toshkent")}</motion.text>

              {/* Makkah arrival */}
              <motion.circle cx={makkah[0]} cy={makkah[1]} r={70} fill={`url(#${uid}-glow)`} initial={{
            opacity: 0,
            scale: 0.4
          }} animate={{
            opacity: [0, 0.9, 0.35],
            scale: [0.4, 1.15, 1.25]
          }} transition={{
            duration: 1.4,
            delay: 3.6,
            ease: 'easeOut'
          }} style={{
            transformOrigin: `${makkah[0]}px ${makkah[1]}px`
          }} />
              {[0, 0.35].map(offset => <motion.circle key={offset} cx={makkah[0]} cy={makkah[1]} r={12} fill="none" stroke="#E4C878" strokeWidth={1.6} initial={{
            opacity: 0,
            scale: 0.5
          }} animate={{
            opacity: [0.85, 0],
            scale: [0.5, 3.6]
          }} transition={{
            duration: 1.8,
            delay: 3.6 + offset,
            ease: 'easeOut',
            repeat: Infinity,
            repeatDelay: 0.6
          }} style={{
            transformOrigin: `${makkah[0]}px ${makkah[1]}px`
          }} />)}
              <motion.g initial={{
            opacity: 0,
            scale: 0.6
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 3.7
          }} style={{
            transformOrigin: `${makkah[0]}px ${makkah[1]}px`
          }}>
                <circle cx={makkah[0]} cy={makkah[1]} r={6.5} fill={`url(#${uid}-gold)`} />
                <path d={`M ${makkah[0] + 24} ${makkah[1] - 34} a 10 10 0 1 0 0 16 a 7.4 7.4 0 1 1 0 -16 Z`} fill={`url(#${uid}-gold)`} opacity={0.92} />
                <text x={makkah[0] - 8} y={makkah[1] - 16} fill="#F6E7B4" fontSize={isMobile ? 30 : 21} fontWeight={700} letterSpacing="0.06em" textAnchor="end">{tr("Makka")}</text>
              </motion.g>

              {/* soft shadow and trail sit under the plane */}
              <ellipse ref={shadowRef} cx={toshkent[0]} cy={toshkent[1]} rx={10} ry={4} fill="rgba(3,16,10,0.55)" filter={`url(#${uid}-soft)`} opacity={0} />
              <path ref={trailRef} d="" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth={4} strokeLinecap="round" opacity={0} />

              {/* plane stays above ripples and the crescent */}
              <g ref={planeRef} opacity={0} filter={`url(#${uid}-plane-shadow)`}>
                <path d={PLANE_D} fill={`url(#${uid}-gold)`} filter={`url(#${uid}-plane-glow)`} opacity={0.55} />
                <path d={PLANE_D} fill={`url(#${uid}-gold)`} stroke="#041D14" strokeWidth={1.1} strokeLinejoin="round" />
              </g>

              {/* welcome pulse on Toshkent when the plane is back */}
              <motion.circle cx={toshkent[0]} cy={toshkent[1]} r={14} fill="none" stroke="#E4C878" strokeWidth={1.6} initial={{
            opacity: 0,
            scale: 0.5
          }} animate={{
            opacity: [0.9, 0],
            scale: [0.5, 3.2]
          }} transition={{
            duration: 1.6,
            delay: 7,
            ease: 'easeOut',
            repeat: Infinity
          }} style={{
            transformOrigin: `${toshkent[0]}px ${toshkent[1]}px`
          }} />
            </motion.svg>
          </div>}

        <motion.p className="relative z-10 max-w-md text-center font-serif text-sm text-sand-100/75 sm:text-lg" initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: reduce ? 0 : 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: reduce ? 0 : returned ? 0 : 3.75
      }}>
          {returned ? tr(RETURN_CAPTION) : tr("Umra safaringiz shu yerdan boshlanadi")}
        </motion.p>
      </div>

      <button type="button" onClick={startExit} className="absolute right-4 z-20 inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-sand-100/70 transition-colors hover:border-gold-400/60 hover:text-gold-150 sm:bottom-5 sm:right-5" style={{
      bottom: 'calc(1rem + env(safe-area-inset-bottom))'
    }}>{tr("Oʻtkazib yuborish")}</button>
    </motion.div>;
}