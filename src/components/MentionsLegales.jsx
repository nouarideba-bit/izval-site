import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { MENTIONS } from '../data/contenu'

// Fenêtre des mentions légales, ouverte par le lien du pied de page ou l'adresse #mentions-legales.
export default function MentionsLegales() {
  const [ouvert, setOuvert] = useState(false)
  const fermer = useRef(null)
  useEffect(() => {
    const lire = () => setOuvert(window.location.hash === '#mentions-legales')
    lire()
    window.addEventListener('hashchange', lire)
    return () => window.removeEventListener('hashchange', lire)
  }, [])
  useEffect(() => {
    document.body.style.overflow = ouvert ? 'hidden' : ''
    if (ouvert) setTimeout(() => fermer.current?.focus(), 50)
    const echap = (e) => e.key === 'Escape' && quitter()
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [ouvert])
  const quitter = () => { history.replaceState(null, '', window.location.pathname + window.location.search); setOuvert(false) }
  const Bloc = ({ titre, children }) => (
    <section className="mt-7">
      <h3 className="font-display text-lg font-semibold text-white">{titre}</h3>
      <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-brume">{children}</div>
    </section>
  )
  return (
    <AnimatePresence>
      {ouvert && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={quitter}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="titre-mentions" onClick={(e) => e.stopPropagation()}
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3 }}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-nuit2 p-6 sm:p-10">
            <button ref={fermer} type="button" onClick={quitter} aria-label="Fermer les mentions légales"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"><X size={18} /></button>
            <h2 id="titre-mentions" className="font-display text-2xl font-semibold">Mentions légales</h2>
            <Bloc titre="Éditeur du site">{MENTIONS.editeur.map((l) => <p key={l}>{l}</p>)}</Bloc>
            <Bloc titre="Hébergement">{MENTIONS.hebergeur.map((l) => <p key={l}>{l}</p>)}</Bloc>
            <Bloc titre="Propriété intellectuelle"><p>{MENTIONS.propriete}</p></Bloc>
            <Bloc titre="Données personnelles"><p>{MENTIONS.donnees}</p></Bloc>
            <Bloc titre="Cookies"><p>{MENTIONS.cookies}</p></Bloc>
            <Bloc titre="Simulateur"><p>{MENTIONS.simulateur}</p></Bloc>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
