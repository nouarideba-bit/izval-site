import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Building2, CheckCircle2, Cpu, Factory, Gem, Radio, Store, Truck, UtensilsCrossed, Wheat } from 'lucide-react'
import { SECTEURS } from '../data/contenu'
import { EnTete } from './ui'
import Scene3D from './Scene3D'

export const ICONES_SECTEUR = { Factory, Truck, Cpu, Building2, Wheat, UtensilsCrossed, Gem, Store }

export default function Secteurs() {
  const [id, setId] = useState(SECTEURS[0].id)
  const s = SECTEURS.find((x) => x.id === id)
  const Icone = ICONES_SECTEUR[s.icone]
  return (
    <section id="secteurs" className="clair relative py-24 sm:py-32">
      <div className="container-iz">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.9fr]">
        <EnTete eyebrow="Tous les Secteurs" titre="Une seule infrastructure. Chaque activité, mesurée à sa source."
          texte="Choisissez un secteur : voici le problème d’aujourd’hui, et la donnée qu’IZVAL capte pour le résoudre." />
          <Scene3D nom="globe" label="Animation 3D : un globe sombre parcouru de fibres lumineuses émeraude et cyan qui relient des pôles d’activité du monde entier."
            className="mx-auto aspect-square w-full max-w-[460px] [mask-image:radial-gradient(circle_at_50%_50%,#000_52%,transparent_70%)]" />
        </div>
        <div role="tablist" aria-label="Secteurs" className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {SECTEURS.map((x) => {
            const I = ICONES_SECTEUR[x.icone]
            const on = x.id === id
            return (
              <button key={x.id} role="tab" aria-selected={on} aria-controls="panneau-secteur" onClick={() => setId(x.id)}
                className={`group relative flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${on ? 'border-emeraude/60 text-white' : 'border-white/10 bg-white/[0.03] text-brume hover:border-white/25 hover:text-white'}`}>
                {on && <motion.span layoutId="secteur-actif" className="absolute inset-0 rounded-2xl bg-emeraude/10 shadow-halo" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
                <I size={20} className={`relative shrink-0 ${on ? 'text-emeraude' : ''}`} />
                <span className="relative text-sm font-medium leading-tight">{x.nom}</span>
                {x.premier && <span className="absolute -top-2 right-3 rounded-full bg-or px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-nuit">1er terrain</span>}
              </button>
            )
          })}
        </div>

        <div id="panneau-secteur" role="tabpanel" className="glass mt-6 overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}
              className="grid gap-0 lg:grid-cols-[1fr_1.15fr]">
              <div className="border-b border-white/10 p-6 sm:p-10 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emeraude/10 text-emeraude"><Icone size={22} /></span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{s.nom}</h3>
                    <p className="text-sm text-or">{s.accroche}</p>
                  </div>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-izorange"><AlertTriangle size={15} /> Le problème aujourd’hui</div>
                <p className="mt-3 leading-relaxed text-brume">{s.probleme}</p>
              </div>
              <div className="p-6 sm:p-10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emeraude"><Radio size={15} /> Ce qu’IZVAL capte à la source</div>
                <ul className="mt-5 space-y-3">
                  {s.capte.map((c, i) => (
                    <motion.li key={c} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-platine">
                      <span className="relative mt-1.5 flex h-2 w-2 shrink-0"><span className="absolute h-full w-full animate-ping rounded-full bg-emeraude opacity-60" /><span className="relative h-2 w-2 rounded-full bg-emeraude" /></span>
                      {c}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-or/30 bg-or/[0.06] p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-or" />
                  <p className="text-sm text-platine"><span className="font-semibold text-or">Ce que ça change&nbsp;: </span>{s.gain}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {s.id === 'restauration' && <a href="restauration/" className="inline-flex items-center gap-2 text-sm font-semibold text-or hover:underline">Tout savoir pour les restaurants <ArrowRight size={15} /></a>}
                  <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-emeraude hover:underline">Voir une démonstration pour ce secteur <ArrowRight size={15} /></a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
