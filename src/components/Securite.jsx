import { Fingerprint, Lock, ScanSearch, UserCheck } from 'lucide-react'
import { SECURITE } from '../data/contenu'
import { EnTete, Reveal } from './ui'

const ICONES = { Lock, Fingerprint, UserCheck, ScanSearch }

export default function Securite() {
  return (
    <section id="securite" className="relative py-24 sm:py-28">
      <div className="container-iz grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <EnTete eyebrow={SECURITE.eyebrow} titre={SECURITE.titre} />
        <div className="grid gap-4 sm:grid-cols-2">
          {SECURITE.points.map((p, i) => {
            const I = ICONES[p.icone]
            return (
              <Reveal key={p.titre} delay={i * 0.07}>
                <div className="glass h-full rounded-2xl p-5">
                  <I size={20} className="text-cyan" />
                  <div className="mt-3 font-display font-semibold">{p.titre}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-brume">{p.texte}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
