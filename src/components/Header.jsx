import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV } from '../data/contenu'
import { Logo } from './ui'

export default function Header() {
  const [ouvert, setOuvert] = useState(false)
  const [defile, setDefile] = useState(false)
  const [actif, setActif] = useState('')

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => e.isIntersecting && setActif(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect() }
  }, [])

  useEffect(() => { document.body.style.overflow = ouvert ? 'hidden' : '' }, [ouvert])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className={`container-iz flex h-16 items-center justify-between rounded-2xl transition-all duration-500 ${defile || ouvert ? 'border border-white/10 bg-nuit/90 backdrop-blur-lg shadow-2xl shadow-black/40' : 'border border-transparent'}`}>
        <a href="#accueil" className="flex items-center" aria-label="IZVAL, retour en haut de page">
          <Logo className="h-8 sm:h-9" />
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="relative rounded-full px-4 py-2 text-sm font-medium text-brume transition hover:text-white">
              {actif === n.id && (
                <motion.span layoutId="nav-actif" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className="relative">{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-or hidden !px-5 !py-2.5 sm:inline-flex">
            Demander ma démo <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            onClick={() => setOuvert((o) => !o)}
            aria-expanded={ouvert}
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {ouvert ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {ouvert && (
          <motion.nav
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="glass container-iz mt-2 rounded-2xl p-3 lg:hidden"
          >
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOuvert(false)} className="block rounded-xl px-4 py-3.5 font-display text-lg text-white hover:bg-white/10">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOuvert(false)} className="btn-or mt-2 w-full">
              Demander ma démo <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
