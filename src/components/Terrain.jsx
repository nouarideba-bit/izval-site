import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TERRAIN } from '../data/contenu'
import { EnTete, Reveal } from './ui'

// Vidéo avec sous-titres synchronisés : le processus et le gain, mot pour mot.
function Clip({ c, i }) {
  const v = useRef(null)
  const [cap, setCap] = useState(c.caps[0])
  const [prete, setPrete] = useState(false)
  const [erreur, setErreur] = useState(false)
  useEffect(() => {
    const el = v.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!el.src) { el.src = `video/${c.id}.mp4` } el.play().catch(() => {}) } else el.pause()
    }, { threshold: 0.35 })
    obs.observe(el)
    const maj = () => { const t = el.currentTime; const k = c.caps.find(([a, b]) => t >= a && t < b); if (k) setCap(k) }
    el.addEventListener('timeupdate', maj)
    return () => { obs.disconnect(); el.removeEventListener('timeupdate', maj) }
  }, [c])
  return (
    <Reveal delay={i * 0.1}>
      <figure className="glass group overflow-hidden rounded-3xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-nuit2">
          <img src={`img/${c.id}.jpg`} alt={c.caps[0][3]} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          {!erreur && (
            <video ref={v} muted loop playsInline preload="none" poster={`img/${c.id}.jpg`} onLoadedData={() => setPrete(true)} onError={() => setErreur(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${prete ? 'opacity-100' : 'opacity-0'}`} aria-label={`Vidéo : ${c.titre}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/30 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-or/40 bg-nuit/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-or backdrop-blur">{c.gain}</span>
          <div className="absolute inset-x-4 bottom-4" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={cap[2]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}
                className="rounded-2xl border border-white/10 bg-nuit/75 p-3.5 backdrop-blur-md">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emeraude">{cap[2]}</div>
                <div className="mt-1 text-sm leading-snug text-white">{cap[3]}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <figcaption className="px-5 py-4 font-display text-lg font-semibold">{c.titre}</figcaption>
      </figure>
    </Reveal>
  )
}

export default function Terrain() {
  return (
    <section id="terrain" className="relative py-24 sm:py-32">
      <div className="container-iz">
        <EnTete eyebrow={TERRAIN.eyebrow} titre={TERRAIN.titre} texte={TERRAIN.texte} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TERRAIN.clips.map((c, i) => <Clip key={c.id} c={c} i={i} />)}
        </div>
      </div>
    </section>
  )
}
