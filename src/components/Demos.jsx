import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Building2, Calculator, Database, FileCheck2, Lock, Printer, ShieldCheck, Sigma, X } from 'lucide-react'
import { DEMOS } from '../data/contenu'

// Fenêtres de démonstration ouvertes depuis les cartes « Un reporting prêt à l'emploi »
// et « Une preuve qui ouvre des portes ». Chiffres d'illustration, jamais présentés comme réels.

const fmt = (n) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const pct = (a, b) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(((a - b) / b) * 100)

function Fenetre({ ouvert, onFermer, titre, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ouvert) return
    const echap = (e) => e.key === 'Escape' && onFermer()
    document.addEventListener('keydown', echap)
    const avant = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    return () => { document.removeEventListener('keydown', echap); document.body.style.overflow = avant }
  }, [ouvert, onFermer])
  return (
    <AnimatePresence>
      {ouvert && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onFermer}>
          <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={titre}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="imprimable relative w-full max-w-4xl rounded-3xl bg-[#F7F8F5] text-[#0B1215] shadow-2xl outline-none">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 rounded-t-3xl border-b border-black/10 bg-[#F7F8F5]/95 px-5 py-3 backdrop-blur sm:px-8 print:hidden">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">{titre}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold hover:border-black/30">
                  <Printer size={14} /> Imprimer ou PDF
                </button>
                <button onClick={onFermer} aria-label="Fermer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white hover:border-black/30"><X size={16} /></button>
              </div>
            </div>
            <div className="px-5 py-6 sm:px-8 sm:py-8">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Bandeau({ children }) {
  return <p className="rounded-xl border border-[#B45309]/30 bg-[#FEF3C7] px-4 py-2.5 text-xs font-medium text-[#92400E]">{children}</p>
}

export function ModeleReporting({ ouvert, onFermer }) {
  const R = DEMOS.reporting
  const totRef = R.postes.reduce((s, p) => s + p.ref, 0)
  const totMois = R.postes.reduce((s, p) => s + p.mois, 0)
  const brute = totRef - totMois
  const prouvee = brute - R.incertitude
  return (
    <Fenetre ouvert={ouvert} onFermer={onFermer} titre="Modèle de rapport mensuel IZVAL">
      <Bandeau>{R.avertissement}</Bandeau>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-5">
        <div>
          <div className="font-display text-2xl font-semibold sm:text-3xl">Rapport de réduction carbone</div>
          <div className="mt-1 text-sm text-slate-600">{R.site} · {R.periode}</div>
        </div>
        <div className="text-right text-xs text-slate-600">
          <div>Méthode : Base Empreinte de l’ADEME</div>
          <div>Référence du site scellée le {R.scelle}</div>
          <div>Rapport n° {R.numero}</div>
        </div>
      </div>

      <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">1. Synthèse du mois</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-4">
        {[
          ['Référence mensuelle', `${fmt(totRef)} t CO₂e`],
          ['Émissions du mois', `${fmt(totMois)} t CO₂e`],
          ['Incertitude décomptée', `− ${fmt(R.incertitude)} t CO₂e`],
          ['Réduction prouvée', `${fmt(prouvee)} t CO₂e (${pct(totRef - prouvee, totRef)} %)`],
        ].map(([l, v], i) => (
          <div key={l} className={`rounded-2xl border p-4 ${i === 3 ? 'border-[#047857]/40 bg-[#ECFDF5]' : 'border-black/10 bg-white'}`}>
            <div className="text-xs text-slate-600">{l}</div>
            <div className={`mt-1 font-display text-lg font-semibold ${i === 3 ? 'text-[#047857]' : ''}`}>{v}</div>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">2. Détail par poste, avec sa source</h3>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-black/10 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-black/10 text-xs text-slate-600">
            <tr><th className="px-4 py-3 font-semibold">Poste</th><th className="px-4 py-3 font-semibold">Source de la donnée</th><th className="px-4 py-3 font-semibold">Scope</th><th className="px-4 py-3 text-right font-semibold">Référence</th><th className="px-4 py-3 text-right font-semibold">Mois</th><th className="px-4 py-3 text-right font-semibold">Écart</th></tr>
          </thead>
          <tbody>
            {R.postes.map((p) => (
              <tr key={p.poste} className="border-b border-black/5 last:border-0">
                <td className="px-4 py-3 font-semibold">{p.poste}</td>
                <td className="px-4 py-3 text-slate-600">{p.source}<div className="text-xs text-slate-500">{p.releves}</div></td>
                <td className="px-4 py-3 text-slate-600">{p.scope}</td>
                <td className="px-4 py-3 whitespace-nowrap text-right tabular-nums">{fmt(p.ref)} t</td>
                <td className="px-4 py-3 whitespace-nowrap text-right tabular-nums">{fmt(p.mois)} t</td>
                <td className="px-4 py-3 whitespace-nowrap text-right font-semibold tabular-nums text-[#047857]">− {fmt(p.ref - p.mois)} t</td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-semibold"><td className="px-4 py-3" colSpan={3}>Total</td><td className="px-4 py-3 whitespace-nowrap text-right tabular-nums">{fmt(totRef)} t</td><td className="px-4 py-3 whitespace-nowrap text-right tabular-nums">{fmt(totMois)} t</td><td className="px-4 py-3 whitespace-nowrap text-right tabular-nums text-[#047857]">− {fmt(brute)} t</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">Réduction brute {fmt(brute)} t, moins l’incertitude de mesure ({fmt(R.incertitude)} t) : seule la réduction prouvée de {fmt(prouvee)} t est retenue et valorisée.</p>

      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">3. Correspondance avec vos référentiels</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {R.referentiels.map((r) => (
          <div key={r.nom} className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="font-semibold">{r.nom}</div>
            <div className="mt-1 text-sm text-slate-600">{r.texte}</div>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">4. Pièces jointes au rapport</h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {R.pieces.map((p) => (
          <li key={p} className="flex gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm"><FileCheck2 size={16} className="mt-0.5 shrink-0 text-[#047857]" />{p}</li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-start gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <p className="text-sm text-slate-600">Ce rapport arrive chaque mois, sans aucune saisie, pour chacun de vos sites.</p>
        <a href="#contact" onClick={onFermer} className="inline-flex items-center gap-2 rounded-full bg-[#0B1215] px-5 py-2.5 text-sm font-semibold text-white">Recevoir ce rapport sur mes sites <ArrowDown size={15} className="-rotate-90" /></a>
      </div>
    </Fenetre>
  )
}

const ICONES_PREUVE = [Database, Lock, Calculator, Sigma, ShieldCheck]

export function DemoPreuve({ ouvert, onFermer }) {
  const P = DEMOS.preuve
  return (
    <Fenetre ouvert={ouvert} onFermer={onFermer} titre="Comment la preuve est construite">
      <div className="font-display text-2xl font-semibold sm:text-3xl">{P.titre}</div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{P.texte}</p>

      <ol className="mt-6 space-y-3">
        {P.etapes.map((e, i) => {
          const I = ICONES_PREUVE[i]
          return (
            <li key={e.titre} className="flex gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]"><I size={19} /></span>
              <div>
                <div className="font-semibold"><span className="mr-2 text-[#B45309]">{String(i + 1).padStart(2, '0')}</span>{e.titre}</div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{e.texte}</p>
                <p className="mt-2 text-xs font-medium text-[#047857]">Ce qui est conservé : {e.trace}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">Exemple : remonter un chiffre jusqu’à sa source</h3>
      <div className="mt-3"><Bandeau>{DEMOS.reporting.avertissement}</Bandeau></div>
      <div className="mt-3 rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
        {P.chaine.map((c, i) => (
          <div key={c.libelle} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className={`mt-1 h-3 w-3 rounded-full ${i === 0 ? 'bg-[#047857]' : 'border-2 border-[#047857] bg-white'}`} />
              {i < P.chaine.length - 1 && <span className="w-px flex-1 bg-[#047857]/30" />}
            </div>
            <div className="pb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">{c.libelle}</div>
              <div className="text-sm font-semibold">{c.valeur}</div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">Ce que reçoit votre interlocuteur, avec votre accord</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {P.destinataires.map((d) => (
          <div key={d.qui} className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="flex items-center gap-2 font-semibold"><Building2 size={16} className="text-[#047857]" />{d.qui}</div>
            <p className="mt-1 text-sm text-slate-600">{d.texte}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-500">{P.note}</p>

      <div className="mt-6 flex justify-end border-t border-black/10 pt-6 print:hidden">
        <a href="#contact" onClick={onFermer} className="inline-flex items-center gap-2 rounded-full bg-[#0B1215] px-5 py-2.5 text-sm font-semibold text-white">Voir la preuve sur mes propres sites <ArrowDown size={15} className="-rotate-90" /></a>
      </div>
    </Fenetre>
  )
}
