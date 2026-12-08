import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowDown, CalendarDays, Camera, Check, Scale, Sparkles, X } from 'lucide-react'
import { COUT_MESURE, PRIX_IZVAL_MOIS, PRIX_PUBLIC } from '../data/contenu'
import { EnTete, ease, euros, nombre } from './ui'

// Comparatif par type d'entreprise : coût annuel d'un bilan carbone classique face à IZVAL.
export default function CoutMesure() {
  const [id, setId] = useState(COUT_MESURE.types[1].id)
  const type = COUT_MESURE.types.find((t) => t.id === id)
  const [sites, setSites] = useState({})
  const n = sites[id] ?? type.sites
  const c = useMemo(() => {
    const izval = n * PRIX_IZVAL_MOIS * 12
    return { izval, ratio: type.bilan / Math.max(izval, 1), parMesureBilan: type.bilan, parMesureIz: izval / 12 }
  }, [n, type])

  return (
    <div className="mt-20">
      <EnTete eyebrow={COUT_MESURE.eyebrow} titre={COUT_MESURE.titre} texte={COUT_MESURE.texte} or />
      <div role="tablist" aria-label="Type d’entreprise" className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {COUT_MESURE.types.map((t) => {
          const on = t.id === id
          return (
            <button key={t.id} role="tab" aria-selected={on} onClick={() => setId(t.id)}
              className={`relative rounded-2xl border px-4 py-3.5 text-sm font-medium transition ${on ? 'border-or/60 text-white' : 'border-white/10 bg-white/[0.03] text-brume hover:text-white'}`}>
              {on && <motion.span layoutId="type-cout" className="absolute inset-0 rounded-2xl bg-or/10 shadow-or" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
              <span className="relative">{t.nom}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-brume">
        <label htmlFor="nb-sites">Nombre de sites ou d’établissements</label>
        <input id="nb-sites" type="number" min="1" max="5000" value={n} inputMode="numeric"
          onChange={(e) => setSites((s) => ({ ...s, [id]: Math.max(1, Math.min(5000, Number(e.target.value) || 1)) }))}
          className="champ !w-28 !py-2 text-center" />
      </div>

      <AnimatePresence mode="wait">
        <motion.section key={`loi-${id}`} aria-label="Vos obligations légales" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}
          className="mt-5 rounded-3xl border border-or/40 bg-or/[0.06] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-or"><Scale size={15} /> Ce que la loi vous impose, et ce que vous risquez</div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {type.obligations.map((o) => (
              <div key={o.titre} className="rounded-2xl border border-white/10 bg-nuit/60 p-5">
                <div className="font-display text-lg font-semibold leading-snug text-white">{o.titre}</div>
                <p className="mt-2 text-sm leading-relaxed text-brume">{o.detail}</p>
                <p className="mt-3 flex gap-2 text-sm font-medium leading-snug text-or"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{o.sanction}</p>
                <p className="mt-3 flex gap-2 border-t border-white/10 pt-3 text-sm leading-snug text-platine"><Check size={16} className="mt-0.5 shrink-0 text-emeraude" /><span><span className="font-semibold text-emeraude">Avec IZVAL : </span>{o.izval}</span></p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-platine"><Check size={18} className="mt-0.5 shrink-0 text-emeraude" /><span><span className="font-semibold text-emeraude">Avec IZVAL, chaque mois et sans saisie, vous avez les documents et les données que ces obligations exigent.</span></span></p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-slate-500 sm:max-w-2xl">{COUT_MESURE.obligationsNote}</p>
            <a href="#contact" className="btn-ghost shrink-0 !py-2.5 text-xs">Faire le point sur mes obligations en démo <ArrowDown size={14} className="-rotate-90" /></a>
          </div>
        </motion.section>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}
          className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"><Camera size={15} /> Bilan carbone classique</div>
            <div className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Comment vous faites aujourd’hui</div>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              {type.aujourdhui.map((t) => (
                <li key={t} className="flex gap-2.5"><X size={16} className="mt-0.5 shrink-0 text-slate-600" />{t}</li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/10 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Ce que ça coûte</div>
            <div className="mt-2 font-display text-4xl font-semibold text-slate-200 sm:text-5xl">{euros(type.bilan)}</div>
            <div className="mt-1 text-sm text-slate-500">{type.libelle || 'par bilan, au prix le plus bas du marché'}</div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">{type.repere} <span className="italic">Source : {type.source}.</span></p>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-or/30 bg-or/10 px-5 py-4 text-center lg:py-6">
              <ArrowDown className="text-or lg:-rotate-90" size={20} />
              {PRIX_PUBLIC ? (
                <>
                  <div className="font-display text-3xl font-semibold text-or">{c.ratio >= 1 ? `÷ ${nombre(c.ratio, c.ratio < 10 ? 1 : 0)}` : '≈'}</div>
                  <div className="max-w-[9rem] text-xs text-platine">sur le coût de la mesure</div>
                </>
              ) : (
                <div className="max-w-[9rem] text-xs text-platine">12 mesures au lieu d’une</div>
              )}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-emeraude/40 bg-emeraude/[0.06] p-6 shadow-halo sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emeraude"><Sparkles size={15} /> Avec IZVAL</div>
            <p className="mt-4 font-display text-xl font-semibold leading-snug text-white">{type.accroche}</p>
            <div className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-emeraude">Ce qu’IZVAL change, concrètement</div>
            <ul className="mt-3 space-y-2.5 text-sm text-platine">
              <li className="flex gap-2.5"><CalendarDays size={16} className="mt-0.5 shrink-0 text-emeraude" />Une mesure chaque mois : 12 par an au lieu d’une photo annuelle</li>
              {type.izval.map((t) => (
                <li key={t} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-emeraude" />{t}</li>
              ))}
            </ul>
            <div className="mt-6 border-t border-emeraude/20 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-emeraude">Ce que ça coûte</div>
            {PRIX_PUBLIC ? (
              <>
                <div className="mt-2 font-display text-4xl font-semibold sm:text-5xl"><span className="grad-em">{euros(c.izval)}</span></div>
                <div className="mt-1 text-sm text-brume">par an pour {nombre(n)} {n > 1 ? 'sites' : 'site'}, soit {euros(PRIX_IZVAL_MOIS)} HT par mois et par site</div>
              </>
            ) : (
              <>
                <div className="mt-2 font-display text-4xl font-semibold sm:text-5xl"><span className="grad-em">Sur devis</span></div>
                <div className="mt-1 text-sm text-brume">un abonnement mensuel, sans mission de conseil</div>
              </>
            )}
            {PRIX_PUBLIC && (
              <p className="mt-4 text-xs text-brume">
                Coût par mesure : <span className="font-semibold text-white">{euros(c.parMesureIz)}</span> avec IZVAL, contre <span className="font-semibold text-white">{euros(c.parMesureBilan)}</span> pour une photo annuelle.
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <p className="max-w-3xl text-xs leading-relaxed text-slate-500">{COUT_MESURE.avertissement}</p>
        <a href="#simulateur" className="btn-em">Et maintenant, ce que ça rapporte <ArrowDown size={16} /></a>
      </div>
    </div>
  )
}
