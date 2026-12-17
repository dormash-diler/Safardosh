import { tr } from "@/lib/tr";
import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '@/lib/router';
import { useApp } from '@/context/AppContext';
import { LogoMark } from '@/components/common';
const navItems = [{
  path: '/',
  key: 'nav.home'
}, {
  path: '/oz-tarifim',
  key: 'nav.plan'
}, {
  path: '/tayyor-tariflar',
  key: 'nav.ready'
}, {
  path: '/yoriqnoma',
  key: 'nav.guide'
}, {
  path: '/firmani-tekshir',
  key: 'nav.check'
}, {
  path: '/savol-javob',
  key: 'nav.faq'
}];
export function Header() {
  const {
    t,
    lang,
    setLang
  } = useApp();
  const {
    path
  } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the active link visible in the scrollable mobile nav row.
  useEffect(() => {
    const nav = mobileNavRef.current;
    if (!nav) return;
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;
    const target = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, target),
      behavior: 'smooth'
    });
  }, [path]);
  const isHome = path === '/';
  const dark = isHome && !scrolled;
  const glass = dark || isHome;
  const isActive = (p: string) => p === '/' ? path === '/' : path.startsWith(p);
  const linkClass = (active: boolean) => `group relative whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors md:text-[13px] ${glass ? active ? 'text-gold-150' : 'text-sand-100/90 hover:text-sand-50' : active ? 'text-primary-700' : 'text-ink-600 hover:text-primary-700'}`;
  const underlineClass = (active: boolean) => `absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-gold-300 via-gold-400 to-transparent transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`;
  return <header className={`fixed inset-x-0 top-0 z-50 pt-safe transition-all duration-500 print:hidden ${dark ? 'border-b border-gold-400/15 bg-gradient-to-b from-night-950/95 via-night-900/90 to-night-900/85 shadow-[0_18px_40px_-30px_rgba(4,29,20,0.9)] backdrop-blur-xl' : isHome ? 'border-b border-gold-400/15 bg-night-950/90 shadow-[0_18px_40px_-30px_rgba(4,29,20,0.9)] backdrop-blur-xl' : 'border-b border-ink-100/80 bg-sand-50/85 shadow-[0_10px_30px_-26px_rgba(20,32,26,0.5)] backdrop-blur-xl'}`}>
      <div className="container-page">
        <div className="flex h-[56px] items-center justify-between gap-3 md:h-[68px] lg:h-20">
          <Link to="/" className="flex min-h-[44px] items-center gap-2.5 lg:gap-3" aria-label={tr("Safardosh")}>
            <LogoMark className="h-8 w-8 md:h-9 md:w-9 lg:h-11 lg:w-11" />
            <span className="flex flex-col leading-none">
              <span className={`font-serif text-[18px] font-semibold tracking-tight md:text-[19px] lg:text-2xl ${glass ? 'text-sand-50' : 'text-ink-900'}`}>{tr("Safardosh")}</span>
              <span className={`mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] md:text-[9px] md:tracking-[0.24em] lg:tracking-[0.28em] ${glass ? 'text-gold-150/80' : 'text-gold-700'}`}>
                {t('brand.tagline')}
              </span>
            </span>
          </Link>

          {/* Desktop: links live in the same row as the logo. */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map(item => {
            const active = isActive(item.path);
            return <Link key={item.path} to={item.path} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                  {t(item.key)}
                  <span className={underlineClass(active)} />
                </Link>;
          })}
          </nav>

          <div className={`flex items-center gap-0.5 rounded-full border p-0.5 ${glass ? 'border-white/15 bg-white/5 backdrop-blur-md' : 'border-ink-100 bg-white/80'}`} role="group" aria-label={t('header.lang')}>
            {(['uz', 'ru', 'en'] as const).map(l => {
            const active = lang === l;
            return <button key={l} onClick={() => setLang(l)} className={`min-h-[34px] rounded-full px-2.5 text-[10px] font-extrabold uppercase tracking-wider transition-all duration-300 md:min-h-[36px] md:px-3 md:text-[11px] ${active ? 'bg-gradient-to-br from-gold-150 via-gold-400 to-gold-600 text-night-900 shadow-[0_4px_14px_-6px_rgba(212,175,55,0.8)]' : glass ? 'text-sand-200/70 hover:text-gold-150' : 'text-ink-400 hover:text-primary-700'}`} aria-pressed={active}>
                  {l}
                </button>;
          })}
          </div>
        </div>

        {/* Phone and tablet: the same links in a swipeable row. */}
        <nav ref={mobileNavRef} aria-label={t('header.menu')} className="no-scrollbar -mx-4 flex h-11 items-center gap-1 overflow-x-auto px-4 lg:hidden">
          {navItems.map(item => {
          const active = isActive(item.path);
          return <Link key={item.path} to={item.path} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                {t(item.key)}
                <span className={underlineClass(active)} />
              </Link>;
        })}
        </nav>
      </div>
    </header>;
}