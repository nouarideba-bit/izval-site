import { NAV, CONTACT_EMAIL } from '../data/contenu'
import { Logo } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-iz flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="h-8" />
          <p className="mt-4 text-sm leading-relaxed text-brume">La donnée carbone de chaque activité, captée à la source, calculée selon la méthode ADEME, transformée en valeur.</p>
        </div>
        <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className="text-brume hover:text-white">{n.label}</a>)}
          <a href="#gains" className="text-brume hover:text-white">Vos gains</a>
          <a href="#simulateur" className="text-brume hover:text-white">Simulateur</a>
          <a href="restauration/" className="text-brume hover:text-white">IZVAL pour les restaurants</a>
          <a href="#contact" className="text-brume hover:text-white">Contact</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-brume hover:text-white">{CONTACT_EMAIL}</a>
        </nav>
      </div>
      <div className="container-iz mt-10 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} IZVAL. Tous droits réservés. · <a href="#mentions-legales" className="underline-offset-2 hover:text-white hover:underline">Mentions légales</a></span>
        <span>Demande de brevet déposée à l’INPI (brevet non encore délivré). Les montants du simulateur dépendent des chiffres saisis.</span>
      </div>
    </footer>
  )
}
