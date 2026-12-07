import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { COMPARATIF } from '../data/contenu'
import { EnTete } from './ui'

export default function Comparatif() {
  return (
    <section id="comparatif" className="relative py-24 sm:py-32">
      <div className="container-iz">
        <EnTete eyebrow={COMPARATIF.eyebrow} titre={COMPARATIF.titre} centre or />
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-white/10">
          <div className="hidden grid-cols-[1fr_1.2fr_1.3fr] bg-white/[0.04] text-xs font-semibold uppercase tracking-[0.18em] md:grid">
            <div className="px-6 py-4 text-brume">Critère</div>
            <div className="px-6 py-4 text-slate-400">L’Ancien Monde</div>
            <div className="bg-emeraude/10 px-6 py-4 text-emeraude">La Révolution Brevetée</div>
          </div>
          {COMPARATIF.lignes.map((l, i) => (
            <motion.div key={l.critere} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="grid border-t border-white/10 md:grid-cols-[1fr_1.2fr_1.3fr]">
              <div className="px-6 pb-1 pt-5 font-display font-semibold text-white md:py-5">{l.critere}</div>
              <div className="flex items-start gap-3 px-6 py-2 text-sm text-slate-400 md:py-5"><X size={16} className="mt-0.5 shrink-0 text-slate-600" />{l.ancien}</div>
              <div className="flex items-start gap-3 bg-emeraude/[0.06] px-6 py-3 text-sm text-platine md:py-5"><Check size={16} className="mt-0.5 shrink-0 text-emeraude" />{l.nouveau}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
