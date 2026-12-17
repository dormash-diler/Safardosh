import { tr } from "@/lib/tr";
import { useState, type ReactNode } from 'react';
import { Link } from '@/lib/router';
import { useApp } from '@/context/AppContext';
import { LogoMark } from '@/components/common';
import { Orb } from '@/components/decor';
import { ChevronDown, ExternalLink, MapPin, Phone, Send } from 'lucide-react';
function FooterGroup({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return <div className="border-b border-white/10 pb-2 lg:border-0 lg:pb-0">
      <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} className="flex min-h-[52px] w-full items-center justify-between gap-3 text-left lg:pointer-events-none lg:min-h-0 lg:cursor-default">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-150/80">
          {title}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-gold-150/60 transition-transform duration-300 lg:hidden ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`${open ? 'block' : 'hidden'} pb-4 lg:block lg:pb-0`}>{children}</div>
    </div>;
}
const pageLinks = [{
  to: '/',
  key: 'nav.home'
}, {
  to: '/oz-tarifim',
  key: 'nav.plan'
}, {
  to: '/tayyor-tariflar',
  key: 'nav.ready'
}, {
  to: '/yoriqnoma',
  key: 'nav.guide'
}];
const resourceLinks = [{
  to: '/firmani-tekshir',
  key: 'nav.check'
}, {
  to: '/litsenziyali-firmalar',
  key: 'nav.firms'
}, {
  to: '/savol-javob',
  key: 'nav.faq'
}];
export function Footer() {
  const {
    t
  } = useApp();
  return <footer className="relative mt-16 overflow-hidden bg-night-950 text-sand-100 sm:mt-24 print:hidden">
      <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.06]" aria-hidden="true" />
      <Orb className="-left-24 top-0 hidden h-72 w-72 md:block" />
      <Orb color="emerald" className="-right-16 bottom-0 h-80 w-80" />
      <div className="hairline absolute inset-x-0 top-0" />

      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-11 w-11 lg:h-12 lg:w-12" />
              <span className="font-serif text-3xl font-semibold tracking-tight text-sand-50 sm:text-4xl">{tr("Safar")}<span className="gold-text">{tr("dosh")}</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-200/70 sm:mt-5">
              {t('footer.about')}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-150 sm:mt-5 sm:text-[11px]">{tr("Bepul · sotmaymiz · toʻlov qabul qilmaymiz")}</p>
          </div>

          <FooterGroup title={t('footer.pages')}>
            <ul className="mt-2 space-y-1 text-sm font-semibold lg:mt-5 lg:space-y-3">
              {pageLinks.map(item => <li key={item.to}>
                  <Link to={item.to} className="group inline-flex min-h-[44px] items-center gap-2 text-sand-200/75 transition-colors hover:text-gold-150">
                    <span className="h-px w-4 bg-gold-400/40 transition-all duration-300 group-hover:w-6 group-hover:bg-gold-300" />
                    {t(item.key)}
                  </Link>
                </li>)}
            </ul>
          </FooterGroup>

          <FooterGroup title={t('footer.resources')}>
            <ul className="mt-2 space-y-1 text-sm font-semibold lg:mt-5 lg:space-y-3">
              {resourceLinks.map(item => <li key={item.to}>
                  <Link to={item.to} className="group inline-flex min-h-[44px] items-center gap-2 text-sand-200/75 transition-colors hover:text-gold-150">
                    <span className="h-px w-4 bg-gold-400/40 transition-all duration-300 group-hover:w-6 group-hover:bg-gold-300" />
                    {t(item.key)}
                  </Link>
                </li>)}
            </ul>
          </FooterGroup>

          <FooterGroup title={t('footer.contacts')}>
            <ul className="mt-2 space-y-3 text-sm text-sand-200/80 lg:mt-5 lg:space-y-4">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 bg-white/5">
                  <Phone className="h-4 w-4 text-gold-300" />
                </span>
                <a href="tel:+998712000000" className="flex min-h-[44px] items-center hover:text-gold-150">
                  +998 71 200 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 bg-white/5">
                  <Send className="h-4 w-4 text-gold-300" />
                </span>
                <a href="https://t.me/safardosh" className="flex min-h-[44px] items-center hover:text-gold-150">{tr("@safardosh")}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 bg-white/5">
                  <ExternalLink className="h-4 w-4 text-gold-300" />
                </span>
                <a href="https://haj-umra.gov.uz" target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold-150">{tr("haj-umra.gov.uz")}</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/25 bg-white/5">
                  <MapPin className="h-4 w-4 text-gold-300" />
                </span>
                <span className="pt-2.5">{tr("Toshkent, Amir Temur koʻchasi 108 (namuna)")}</span>
              </li>
            </ul>
          </FooterGroup>
        </div>

        <div className="mt-8 rounded-3xl border border-gold-400/20 bg-white/[0.04] p-4 backdrop-blur-md sm:mt-14 sm:p-6">
          <p className="text-center text-[12px] leading-relaxed text-sand-200/75 sm:text-sm">
            {t('footer.disclaimerText')}
          </p>
          <p className="mt-2 text-center text-[11px] leading-relaxed text-sand-200/50">{tr("© 2026 Safardosh ·")}{t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </footer>;
}