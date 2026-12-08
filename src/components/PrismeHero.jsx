import { motion } from 'framer-motion'
import { HERO } from '../data/contenu'
import NoyauSchema from './NoyauSchema'
import Scene3D from './Scene3D'

// Haut de page : le prisme 3D du brevet, avec les flux nommés en surimpression.
// Sans WebGL, le schéma vectoriel prend le relais.
export default function PrismeHero() {
  return (
    <Scene3DCadre />
  )
}

function Etiquette({ children, sortie, i }) {
  return (
    <motion.span initial={{ opacity: 0, x: sortie ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.12, duration: 0.6 }}
      className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md sm:px-3 sm:text-xs ${sortie ? 'border-emeraude/50 bg-emeraude/10 text-emerald-50' : 'border-white/15 bg-nuit/60 text-slate-300'}`}>
      {sortie && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emeraude align-middle shadow-[0_0_8px_#00E676]" />}
      {children}
    </motion.span>
  )
}

function Scene3DCadre() {
  return (
    <div className="relative">
      <Scene3D nom="prisme" label="Animation 3D : une fumée chaotique entre dans un prisme de verre aux arêtes dorées, le noyau du procédé (brevet en cours), et ressort en flux de données émeraude structurés."
        className="aspect-[4/5] w-full sm:aspect-[5/4] [mask-image:radial-gradient(closest-side,#000_70%,transparent_100%)]"
        secours={<NoyauSchema />} />
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <div className="absolute left-0 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500">Flux bruts</span>
          {HERO.entrees.map((e, i) => <Etiquette key={e} i={i}>{e}</Etiquette>)}
        </div>
        <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col items-end gap-2.5">
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-emeraude">Donnée carbone propre</span>
          {HERO.sorties.map((e, i) => <Etiquette key={e} i={i} sortie>{e}</Etiquette>)}
        </div>
        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.3em] text-or">Noyau · brevet en cours</div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-2 flex flex-wrap justify-center gap-1.5 sm:hidden">
        {HERO.entrees.map((e, i) => <Etiquette key={e} i={i}>{e}</Etiquette>)}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-wrap justify-center gap-1.5 sm:hidden">
        {HERO.sorties.map((e, i) => <Etiquette key={e} i={i} sortie>{e}</Etiquette>)}
      </div>
    </div>
  )
}
