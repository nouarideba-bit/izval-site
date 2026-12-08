import { ChevronDown } from 'lucide-react'
import { FAQ } from '../data/contenu'
import { EnTete, Reveal } from './ui'

export default function Faq() {
  return (
    <section id="faq" className="clair relative py-24 sm:py-28">
      <div className="container-iz">
        <EnTete eyebrow={FAQ.eyebrow} titre={FAQ.titre} />
        <div className="mt-10 grid max-w-3xl gap-3">
          {FAQ.questions.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.05}>
              <details className="glass group rounded-2xl p-5 open:border-emeraude/40">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold">{item.q}</h3>
                  <ChevronDown size={20} className="mt-1 shrink-0 text-emeraude transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-brume">{item.r}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
