import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Quote } from 'lucide-react'
import { MANIFESTE } from '../data/contenu'
import { EnTete, Reveal, ease } from './ui'

export default function Manifeste() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const largeur = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="manifeste" ref={ref} className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-or/40 to-transparent" />
      <div className="container-iz">
        <EnTete eyebrow={MANIFESTE.eyebrow} titre={MANIFESTE.titre} texte={MANIFESTE.intro} or />
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 md:block" />
          <motion.div className="absolute left-0 top-[27px] hidden h-px bg-gradient-to-r from-slate-500 via-or to-emeraude md:block" style={{ width: largeur }} />
          <div className="grid gap-5 md:grid-cols-3">
            {MANIFESTE.temps.map((t, i) => (
              <motion.div key={t.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.15, ease }}>
                <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border font-display text-sm font-semibold ${i === 2 ? 'border-emeraude bg-emeraude text-nuit shadow-halo' : i === 1 ? 'border-or/60 bg-nuit text-or' : 'border-white/20 bg-nuit text-brume'}`}>
                  0{i + 1}
                </div>
                <div className={`glass mt-5 rounded-2xl p-6 ${i === 2 ? 'border-emeraude/40' : ''}`}>
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brume">{t.label}</div>
                  <div className={`mt-2 font-display text-3xl font-semibold ${i === 2 ? 'grad-em' : i === 1 ? 'text-or' : 'text-slate-400 line-through decoration-slate-600'}`}>{t.titre}</div>
                  <p className="mt-3 text-sm leading-relaxed text-brume">{t.texte}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <Reveal className="mx-auto mt-16 max-w-4xl text-center">
          <Quote className="mx-auto text-or" size={30} />
          <p className="mt-5 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">{MANIFESTE.citation}</p>
          <p className="texte mx-auto mt-6 max-w-2xl">{MANIFESTE.conclusion}</p>
        </Reveal>
      </div>
    </section>
  )
}
