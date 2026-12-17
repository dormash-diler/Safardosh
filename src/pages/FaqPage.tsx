import { tr } from "@/lib/tr";
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { FAQ_ITEMS } from '@/data/faq';
import { GoldRule } from '@/components/common';
import { Lantern, Orb, StarMotif } from '@/components/decor';
import { PriceNote } from '@/components/pricing/PriceNote';
import { ChevronDown, ShieldCheck } from 'lucide-react';
export function FaqPage() {
    const { t } = useApp();
  const [open, setOpen] = useState<number | null>(0);
  return <div className="pb-12">
      <section className="relative z-0 overflow-hidden bg-night-950 pb-10 pt-8 sm:pb-16 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_20%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-20 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-10 -left-8 h-40 w-40 text-gold-300/10" />

        <div className="container-page relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <ShieldCheck className="h-3.5 w-3.5" />{tr("Ochiq javoblar")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{t('faq.title')}</h1>
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-sand-200/70 sm:mt-4">
            <Lantern className="mt-0.5 h-5 w-5 shrink-0" />{tr("Safardosh mustaqil umra sayohatchilari uchun bepul rejalashtiruvchi.")}</p>
          <PriceNote tone="dark" className="mt-4" />
        </div>
      </section>

      <div className="container-page relative z-10 mt-6 max-w-3xl sm:mt-8">
        <div className="space-y-2.5 sm:space-y-3">
          {FAQ_ITEMS.map((item, index) => {
          const isOpen = open === index;
          return <div key={item.q} className={`overflow-hidden rounded-2xl border bg-white transition-all duration-[400ms] sm:rounded-3xl ${isOpen ? 'border-gold-400/50 shadow-ringgold' : 'border-ink-100 shadow-soft hover:border-gold-400/30'}`}>
                <h2>
                  <button type="button" onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-6">
                    <span className="flex items-start gap-3 sm:gap-4">
                      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-sm font-semibold ${isOpen ? 'bg-gradient-to-br from-gold-150 via-gold-400 to-gold-600 text-night-900' : 'bg-primary-50 text-primary-700'}`}>
                        {index + 1}
                      </span>
                      <span className="text-[15px] font-bold leading-snug text-ink-900 sm:text-base">
                        {item.q}
                      </span>
                    </span>
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gold-600' : 'text-ink-400'}`} />
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isOpen && <motion.div initial={{
                height: 0,
                opacity: 0
              }} animate={{
                height: 'auto',
                opacity: 1
              }} exit={{
                height: 0,
                opacity: 0
              }} transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1]
              }}>
                      <div id={`faq-panel-${index}`} className="px-4 pb-5 sm:px-6">
                        <GoldRule className="mb-4" />
                        <p className="text-[15px] leading-relaxed text-ink-600 sm:pl-12 sm:text-base">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>}
                </AnimatePresence>
              </div>;
        })}
        </div>

        <p className="mt-6 rounded-2xl border border-gold-400/25 bg-gold-50 px-4 py-4 text-[12px] leading-relaxed text-gold-800 sm:mt-8 sm:rounded-3xl sm:px-5">
          {t('footer.disclaimerText')}
        </p>
      </div>
    </div>;
}