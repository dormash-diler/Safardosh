import { tr } from "@/lib/tr";
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GUIDE_STEPS } from '@/data/guide';
import { useGuideStore } from '@/store/guideStore';
import { GoldRule } from '@/components/common';
import { Lantern, Orb, StarMotif } from '@/components/decor';
import { PriceNote } from '@/components/pricing/PriceNote';
import { Check, ChevronDown, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
export function GuidePage() {
  const {
    done,
    toggle,
    reset
  } = useGuideStore();
  const [open, setOpen] = useState<string | null>(GUIDE_STEPS[0]?.id ?? null);
  const progress = Math.round(done.length / GUIDE_STEPS.length * 100);
  return <div className="pb-12">
      <section className="relative overflow-hidden bg-night-950 pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_100%_at_20%_0%,#0F5132_0%,#06281C_45%,#041D14_100%)]" />
        <div className="pointer-events-none absolute inset-0 pattern-stars opacity-[0.07]" aria-hidden="true" />
        <Orb className="-right-16 -top-20 h-72 w-72" />
        <StarMotif className="pointer-events-none absolute -bottom-10 -left-8 h-40 w-40 text-gold-300/10" />

        <div className="container-page relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-150">
            <Lantern className="h-3.5 w-3.5" />{tr("8 qadam")}</span>
          <h1 className="title-serif h2-fluid mt-4 text-sand-50 sm:mt-5">{tr("Yoʻriqnoma")}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sand-200/75">{tr("Mustaqil umra safariga tayyorgarlik. Har bir qadamni bajargach belgilang — holat brauzeringizda saqlanadi.")}</p>

          <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-sand-200/60">
              <span>{tr("Tayyorgarlik")}</span>
              <span className="text-gold-150">
                {done.length} / {GUIDE_STEPS.length} · {progress}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500" animate={{
              width: `${progress}%`
            }} transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }} />
            </div>
            {done.length > 0 && <button type="button" onClick={reset} className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-sand-200/60 hover:text-gold-150">
                <RefreshCw className="h-3 w-3" />{tr("Belgilarni tozalash")}</button>}
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 mt-6 max-w-3xl sm:mt-8">
        <div className="space-y-2.5 sm:space-y-3">
          {GUIDE_STEPS.map((step, index) => {
          const isOpen = open === step.id;
          const isDone = done.includes(step.id);
          return <div key={step.id} className={`overflow-hidden rounded-2xl border bg-white transition-all duration-[400ms] sm:rounded-3xl ${isOpen ? 'border-gold-400/50 shadow-ringgold' : 'border-ink-100 shadow-soft hover:border-gold-400/30'}`}>
                <h2>
                  <button type="button" onClick={() => setOpen(isOpen ? null : step.id)} aria-expanded={isOpen} aria-controls={`guide-panel-${step.id}`} className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-3 text-left sm:px-5">
                    <span className="flex min-w-0 items-start gap-3">
                      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isDone ? 'bg-primary-700 text-sand-50' : isOpen ? 'bg-gradient-to-br from-gold-150 via-gold-400 to-gold-600 text-night-900' : 'bg-primary-50 text-primary-700'}`}>
                        {isDone ? <Check className="h-4 w-4" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-bold leading-snug text-ink-900">
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-ink-500">
                          {step.summary}
                        </span>
                      </span>
                    </span>
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gold-600' : 'text-ink-400'}`} />
                  </button>
                </h2>

                <AnimatePresence initial={false}>
                  {isOpen && <motion.div key="panel" initial={{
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
                      <div id={`guide-panel-${step.id}`} className="px-4 pb-5 sm:px-5">
                        <GoldRule className="mb-4" />
                        <div className="sm:pl-11">
                          <p className="text-[14px] leading-relaxed text-ink-600">{step.body}</p>
                          {step.tip && <p className="mt-3 rounded-xl border border-gold-400/25 bg-gold-50 px-3 py-2 text-[12px] leading-relaxed text-gold-800">
                              {step.tip}
                            </p>}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <a href={step.linkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-primary-700/20 bg-white px-4 text-[11px] font-extrabold uppercase tracking-wider text-primary-700 hover:bg-primary-50">
                              {step.linkLabel}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            <label className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 text-[12px] font-bold transition-colors ${isDone ? 'border-primary-600 bg-primary-50 text-primary-800' : 'border-ink-200 bg-white text-ink-600'}`}>
                              <input type="checkbox" checked={isDone} onChange={() => toggle(step.id)} className="h-5 w-5 rounded border-ink-300 accent-primary-700" />{tr("Bajarildi")}</label>
                          </div>
                        </div>
                      </div>
                    </motion.div>}
                </AnimatePresence>
              </div>;
        })}
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-gold-400/25 bg-gold-50 px-4 py-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
          <p className="text-[12px] leading-relaxed text-gold-800">{tr("Havolalar rasmiy manbalarga ishora qiladi (namuna). Safardosh viza, chipta yoki mehmonxona xizmatini koʻrsatmaydi.")}</p>
        </div>
        <PriceNote className="mt-3" />
      </div>
    </div>;
}