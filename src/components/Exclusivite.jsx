import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { BadgeCheck, Database, Lock, Scale, Sparkles } from 'lucide-react'
import { EXCLUSIVITE } from '../data/contenu'
import { EnTete, ease } from './ui'

const ICONES = [Database, Scale, BadgeCheck, Sparkles]

function Etape({ e, i, onActive }) {
  const ref = useRef(null)
  const vu = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => { if (vu) onActive(i) }, [vu, i, onActive])
  return (
    <div ref={ref} className="flex items-center py-5 lg:min-h-[62vh] lg:py-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease }}>
        <span className="font-display text-sm font-semibold tracking-[0.25em] text-or">{e.n}</span>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">{e.titre}</h3>
        <p className="texte mt-4 max-w-lg">{e.texte}</p>
      </motion.div>
    </div>
  )
}

// Visuel sticky : 12 barres de référence (grises) puis la mesure (émeraude) selon l'étape.
function Visuel({ actif }) {
  const Icone = ICONES[actif]
  const ref = [70, 64, 72, 80, 76, 68, 74, 82, 78, 70, 66, 73]
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <AnimatePresence mode="wait">
          <motion.div key={actif} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
            className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emeraude/40 bg-emeraude/10 text-emeraude"><Icone size={20} /></span>
            <span className="font-display text-lg font-semibold">{EXCLUSIVITE.etapes[actif].titre}</span>
          </motion.div>
        </AnimatePresence>
        <span className="shrink-0 whitespace-nowrap font-display text-sm text-brume">{actif + 1} / 4</span>
      </div>
      <div className="mt-8 flex h-56 items-end gap-1.5 sm:gap-2">
        {ref.map((h, i) => {
          const mesure = h * (1 - 0.06 - (i / 11) * 0.12)
          const hauteur = actif === 0 ? h * (0.35 + ((i * 37) % 50) / 100) : actif === 1 ? h : mesure
          return (
            <div key={i} className="relative flex h-full flex-1 items-end">
              {actif >= 1 && <div className="absolute inset-x-0 bottom-0 rounded-t-md border border-dashed border-or/50" style={{ height: `${h}%` }} />}
              <motion.div className="w-full rounded-t-md"
                animate={{ height: `${hauteur}%`, backgroundColor: actif === 0 ? 'rgba(148,163,184,.45)' : actif === 1 ? 'rgba(251,191,36,.25)' : '#00E676', opacity: actif === 3 ? 1 : 0.9 }}
                transition={{ duration: 0.8, delay: i * 0.03, ease }} />
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex justify-between text-[11px] uppercase tracking-widest text-slate-500"><span>Mois 1</span><span>Mois 12</span></div>
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-brume">Référence propre au site</div>
          <div className="mt-1 font-display font-semibold text-or">{actif >= 1 ? 'Scellée' : 'En cours'}</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-brume">Réduction</div>
          <div className="mt-1 font-display font-semibold text-emeraude">{actif === 3 ? 'Valorisée' : actif === 2 ? 'Calculée selon l’ADEME' : 'À démontrer'}</div>
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">Illustration du principe, sans données réelles.</p>
    </div>
  )
}

export default function Exclusivite() {
  const [actif, setActif] = useState(0)
  const [grand, setGrand] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const maj = () => setGrand(mq.matches)
    maj(); mq.addEventListener('change', maj)
    return () => mq.removeEventListener('change', maj)
  }, [])
  // Sur mobile, le visuel n'est pas collant : il enchaîne seul les quatre étapes.
  useEffect(() => {
    if (grand) return
    const t = setInterval(() => setActif((a) => (a + 1) % 4), 3200)
    return () => clearInterval(t)
  }, [grand])
  const surEtape = useCallback((i) => { if (grand) setActif(i) }, [grand])
  return (
    <section id="exclusivite" className="clair relative py-24 sm:py-32">
      <div className="container-iz">
        <EnTete eyebrow={EXCLUSIVITE.eyebrow} titre={EXCLUSIVITE.titre} texte={EXCLUSIVITE.texte} or />
        <div className="mt-10 grid gap-10 lg:mt-4 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            {EXCLUSIVITE.etapes.map((e, i) => <Etape key={e.n} e={e} i={i} onActive={surEtape} />)}
          </div>
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-[18vh]"><Visuel actif={actif} /></div>
          </div>
        </div>
        <div className="glass mt-10 flex items-start gap-4 rounded-2xl border-or/25 p-5 sm:items-center">
          <Lock className="mt-0.5 shrink-0 text-or" size={20} />
          <p className="text-sm text-platine">{EXCLUSIVITE.confidentiel}</p>
        </div>
      </div>
    </section>
  )
}
