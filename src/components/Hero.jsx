import { motion } from 'framer-motion'
import { ArrowRight, FileLock2, Gauge } from 'lucide-react'
import { HERO } from '../data/contenu'
import PrismeHero from './PrismeHero'
import { ease } from './ui'

export default function Hero() {
  return (
    <section id="accueil" className="relative pt-32 sm:pt-40">
      <div className="container-iz grid items-center gap-12 lg:grid-cols-[1fr_1.12fr] lg:gap-10">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-or/40 bg-or/10 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-or shadow-or sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-or opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-or" />
            </span>
            {HERO.badge}
          </motion.div>
          <h1 className="mt-7 font-display text-[2.35rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[3.3rem] xl:text-[3.7rem]">
            {HERO.titre.map((l, i) => (
              <motion.span key={l} className={`block ${i === 1 ? 'grad-em' : i === 2 ? 'grad-or' : 'text-white'}`}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.18, ease }}>
                {l}
              </motion.span>
            ))}
          </h1>
          <motion.p className="texte mt-7 max-w-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.75 }}>
            {HERO.sousTitre}
          </motion.p>
          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9, ease }}>
            <a href="#simulateur" className="btn-or"><Gauge size={17} /> Calculer mes économies</a>
            <a href="#contact" className="btn-ghost"><FileLock2 size={17} /> Demander ma démo gratuite <ArrowRight size={16} /></a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.3, ease }}>
          <PrismeHero />
        </motion.div>
      </div>

      <div className="container-iz mt-16 grid gap-3 sm:mt-20 sm:grid-cols-3">
        {HERO.preuves.map((p, i) => (
          <motion.div key={p.titre} className="glass rounded-2xl px-5 py-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.1 + i * 0.1, ease }}>
            <div className="font-display text-base font-semibold text-white">{p.titre}</div>
            <div className="mt-1 text-sm text-brume">{p.texte}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
