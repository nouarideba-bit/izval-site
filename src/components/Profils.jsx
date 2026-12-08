import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Landmark, Plug, Store, TrendingUp } from 'lucide-react'
import { PROFILS } from '../data/contenu'
import { EnTete } from './ui'

const ICONES = { Landmark, Store, Plug, TrendingUp }

export default function Profils({ onChoisir }) {
  const [id, setId] = useState(PROFILS[0].id)
  const p = PROFILS.find((x) => x.id === id)
  return (
    <section id="profils" className="clair relative py-24 sm:py-32">
      <div className="container-iz">
        <EnTete eyebrow="Votre Profil" titre="Ce qu’IZVAL change pour vous." texte="Quatre profils, quatre manières de tirer parti du procédé." centre />
        <div role="tablist" aria-label="Profils" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2 rounded-3xl border border-white/10 bg-white/[0.03] p-2">
          {PROFILS.map((x) => {
            const I = ICONES[x.icone]
            const on = x.id === id
            return (
              <button key={x.id} role="tab" aria-selected={on} onClick={() => setId(x.id)}
                className={`relative flex flex-1 basis-[46%] items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium transition sm:basis-0 ${on ? 'text-nuit' : 'text-brume hover:text-white'}`}>
                {on && <motion.span layoutId="profil-actif" className="absolute inset-0 rounded-2xl bg-gradient-to-r from-or via-amber-200 to-platine" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
                <I size={16} className="relative shrink-0" />
                <span className="relative text-center leading-tight">{x.nom}</span>
              </button>
            )
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}
            className="glass mx-auto mt-6 max-w-5xl rounded-3xl p-6 sm:p-10">
            <h3 className="max-w-3xl font-display text-2xl font-semibold leading-snug sm:text-3xl">{p.titre}</h3>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {p.points.map((pt, i) => (
                <motion.div key={pt.titre} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emeraude/15 text-emeraude"><Check size={16} /></span>
                  <div className="mt-4 font-display font-semibold">{pt.titre}</div>
                  <p className="mt-2 text-sm leading-relaxed text-brume">{pt.texte}</p>
                </motion.div>
              ))}
            </div>
            <a href="#contact" onClick={() => onChoisir(p.court)} className="btn-em mt-8">{p.cta} <ArrowRight size={16} /></a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
