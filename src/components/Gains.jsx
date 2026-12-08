import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'
import { ArrowRight, Clock, FileCheck2, Gem, PiggyBank, Play, RotateCcw, ShieldCheck, Users } from 'lucide-react'
import { GAINS } from '../data/contenu'
import { EnTete, Reveal, ease, euros, nombre } from './ui'
import CoutMesure from './CoutMesure'
import { DemoPreuve, ModeleReporting } from './Demos'
import { PRIX_IZVAL_MOIS, PRIX_PUBLIC } from '../data/contenu'

const ICONES = { PiggyBank, Clock, FileCheck2, Users, ShieldCheck, Gem }

// Montée en charge : la réduction s'installe sur les premiers mois (référence scellée au mois 1).
const RAMPE = [0, 0.35, 0.6, 0.8, 0.9, 1, 1, 1, 1, 1, 1, 1]
const JALONS = {
  1: 'Référence du site scellée',
  2: 'Données captées, zéro saisie',
  3: 'Première réduction prouvée',
  6: 'Les clients récompensés reviennent',
  9: 'Rapport de durabilité alimenté automatiquement',
  12: 'Une année de réduction prouvée',
}

function Champ({ label, suffixe, valeur, onChange, pas = 1000 }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-brume">{label}</span>
      <div className="relative mt-1.5">
        <input type="number" inputMode="numeric" min="0" step={pas} value={valeur}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className="champ pr-16" />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-500">{suffixe}</span>
      </div>
    </label>
  )
}

function Curseur({ label, valeur, onChange, max = 30 }) {
  return (
    <label className="block">
      <div className="flex items-center justify-between text-xs"><span className="font-medium text-brume">{label}</span><span className="font-display font-semibold text-emeraude">{valeur} %</span></div>
      <input type="range" min="0" max={max} value={valeur} onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full" style={{ '--p': `${(valeur / max) * 100}%` }} aria-label={label} />
    </label>
  )
}

function Compteur({ valeur, format = euros, className = '' }) {
  const ref = useRef(null)
  const prec = useRef(0)
  useEffect(() => {
    const ctrl = animate(prec.current, valeur, { duration: 0.6, ease: 'easeOut', onUpdate: (v) => { if (ref.current) ref.current.textContent = format(v) } })
    prec.current = valeur
    return () => ctrl.stop()
  }, [valeur, format])
  return <span ref={ref} className={className}>{format(valeur)}</span>
}

// Graphique « une année avec IZVAL » : coût mensuel sans / avec, la zone dorée = gains.
function Annee({ mensuelSans, gainMensuel, mois }) {
  const W = 640, Hh = 230, px = 36, py = 22
  // Échelle centrée sur l'écart : on voit les gains, pas seulement la masse des dépenses.
  const g = gainMensuel || mensuelSans * 0.05 || 1
  const max = mensuelSans + g * 0.45
  const min = Math.max(0, mensuelSans - g * 1.35)
  const x = (i) => px + (i * (W - px * 2)) / 11
  const y = (v) => py + (1 - (v - min) / (max - min || 1)) * (Hh - py * 2)
  const avec = RAMPE.map((r) => mensuelSans - gainMensuel * r)
  const visibles = Math.max(1, mois)
  const ligneSans = RAMPE.map((_, i) => `${i ? 'L' : 'M'}${x(i)},${y(mensuelSans)}`).join(' ')
  const pts = avec.slice(0, visibles)
  const ligneAvec = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  const zone = `${ligneAvec} L${x(visibles - 1)},${y(mensuelSans)} L${x(0)},${y(mensuelSans)} Z`
  return (
    <svg viewBox={`0 0 ${W} ${Hh + 24}`} className="h-auto w-full" role="img" aria-label="Coût mensuel sans IZVAL et avec IZVAL sur douze mois ; l'écart représente les gains.">
      <defs>
        <linearGradient id="zoneOr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FBBF24" stopOpacity=".35" /><stop offset="100%" stopColor="#FBBF24" stopOpacity=".04" /></linearGradient>
      </defs>
      {[0, 1, 2, 3].map((k) => <line key={k} x1={px} x2={W - px} y1={py + (k * (Hh - py * 2)) / 3} y2={py + (k * (Hh - py * 2)) / 3} stroke="rgba(255,255,255,.06)" />)}
      <path d={ligneSans} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
      {mois > 1 && <path d={zone} fill="url(#zoneOr)" />}
      <path d={ligneAvec} fill="none" stroke="#00E676" strokeWidth="3" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 6px rgba(0,230,118,.6))' }} />
      {pts.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === visibles - 1 ? 6 : 3.5} fill="#00E676" stroke="#090C0E" strokeWidth="2" />)}
      {RAMPE.map((_, i) => <text key={i} x={x(i)} y={Hh + 14} textAnchor="middle" fontSize="12" fill={i < visibles ? '#E2E8F0' : '#475569'} fontFamily="Manrope">M{i + 1}</text>)}
      <text x={W - px} y={y(mensuelSans) - 8} textAnchor="end" fontSize="11" fill="#94A3B8" fontFamily="Manrope">Sans IZVAL</text>
    </svg>
  )
}

export default function Gains() {
  const [demo, setDemo] = useState(null)
  const fermerDemo = useCallback(() => setDemo(null), [])
  const [energie, setEnergie] = useState(60000)
  const [achats, setAchats] = useState(400000)
  const [dechets, setDechets] = useState(12000)
  const [heures, setHeures] = useState(120)
  const [tauxH, setTauxH] = useState(45)
  const [nbSites, setNbSites] = useState(1)
  const [rE, setRE] = useState(10)
  const [rA, setRA] = useState(3)
  const [rD, setRD] = useState(15)
  const [mois, setMois] = useState(12)
  const [lecture, setLecture] = useState(false)
  const zone = useRef(null)
  const vue = useInView(zone, { once: true, margin: '-30% 0px' })

  const r = useMemo(() => {
    const ecoE = (energie * rE) / 100, ecoA = (achats * rA) / 100, ecoD = (dechets * rD) / 100
    const temps = heures * tauxH
    const factures = ecoE + ecoA + ecoD
    const cout = nbSites * PRIX_IZVAL_MOIS * 12
    return { ecoE, ecoA, ecoD, temps, factures, total: factures + temps, mensuelSans: (energie + achats + dechets) / 12, cout, roi: (factures + temps) / Math.max(cout, 1) }
  }, [energie, achats, dechets, heures, tauxH, rE, rA, rD, nbSites])

  const cumul = RAMPE.slice(0, mois).reduce((s, k) => s + (r.factures / 12) * k + r.temps / 12, 0)

  const jouer = () => {
    if (lecture) return
    setLecture(true)
    setMois(1)
    let m = 1
    const t = setInterval(() => { m += 1; setMois(m); if (m >= 12) { clearInterval(t); setLecture(false) } }, 650)
  }
  useEffect(() => { if (vue) jouer() }, [vue]) // eslint-disable-line react-hooks/exhaustive-deps

  const jalon = [...Object.keys(JALONS)].map(Number).filter((k) => k <= mois).pop()

  return (
    <section id="gains" className="relative py-24 sm:py-32">
      <div className="container-iz">
        <EnTete eyebrow={GAINS.eyebrow} titre={GAINS.titre} texte={GAINS.texte} or />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAINS.cartes.map((c, i) => {
            const I = ICONES[c.icone]
            return (
              <Reveal key={c.titre} delay={(i % 3) * 0.08}>
                {c.demo ? (
                  <button type="button" onClick={() => setDemo(c.demo)} aria-haspopup="dialog"
                    className="glass group flex h-full w-full flex-col rounded-2xl p-6 text-left transition hover:-translate-y-1 hover:border-emeraude/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-or/10 text-or transition group-hover:bg-or group-hover:text-nuit"><I size={20} /></span>
                    <h3 className="mt-5 font-display text-lg font-semibold">{c.titre}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brume">{c.texte}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emeraude">{c.lien} <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
                  </button>
                ) : (
                  <div className="glass group h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-or/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-or/10 text-or transition group-hover:bg-or group-hover:text-nuit"><I size={20} /></span>
                    <h3 className="mt-5 font-display text-lg font-semibold">{c.titre}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brume">{c.texte}</p>
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>

        <ModeleReporting ouvert={demo === 'reporting'} onFermer={fermerDemo} />
        <DemoPreuve ouvert={demo === 'preuve'} onFermer={fermerDemo} />

        <CoutMesure />

        <div id="simulateur" className="mt-20 scroll-mt-24">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow"><span className="h-px w-6 bg-emeraude" />Simulateur</span>
              <h3 className="titre mt-4 !text-3xl sm:!text-4xl">{GAINS.calcul.titre}</h3>
              <p className="texte mx-auto mt-4 max-w-2xl">{GAINS.calcul.texte}</p>
            </div>
          </Reveal>

          <div ref={zone} className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.4fr]">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brume">Vos dépenses annuelles</div>
              <p className="mt-1 text-xs text-slate-500">Valeurs d’exemple&nbsp;: remplacez-les par les vôtres.</p>
              <div className="mt-5 grid gap-4">
                <Champ label="Énergie (électricité, gaz, carburant)" suffixe="€ / an" valeur={energie} onChange={setEnergie} />
                <Champ label="Achats de matières ou marchandises" suffixe="€ / an" valeur={achats} onChange={setAchats} pas={10000} />
                <Champ label="Collecte et traitement des déchets" suffixe="€ / an" valeur={dechets} onChange={setDechets} />
                <Champ label="Nombre de sites ou d’établissements" suffixe="sites" valeur={nbSites} onChange={(v) => setNbSites(Math.max(1, v))} pas={1} />
                <div className="grid grid-cols-2 gap-3">
                  <Champ label="Heures de collecte carbone" suffixe="h / an" valeur={heures} onChange={setHeures} pas={10} />
                  <Champ label="Coût d’une heure" suffixe="€" valeur={tauxH} onChange={setTauxH} pas={5} />
                </div>
              </div>
              <div className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-brume">Vos objectifs de réduction</div>
              <div className="mt-5 grid gap-5">
                <Curseur label="Énergie" valeur={rE} onChange={setRE} />
                <Curseur label="Pertes et gaspillage sur les achats" valeur={rA} onChange={setRA} max={15} />
                <Curseur label="Déchets" valeur={rD} onChange={setRD} max={40} />
              </div>
            </div>

            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-or">Une année avec IZVAL</div>
                  <div className="mt-2 font-display text-4xl font-semibold sm:text-5xl"><Compteur valeur={cumul} className="grad-or" /></div>
                  <div className="mt-1 text-sm text-brume">gagnés à la fin du mois {mois}</div>
                </div>
                <button type="button" onClick={jouer} disabled={lecture} className="btn-ghost !px-4 !py-2 disabled:opacity-50">
                  {mois >= 12 && !lecture ? <RotateCcw size={15} /> : <Play size={15} />} {mois >= 12 && !lecture ? 'Rejouer l’année' : 'Lecture…'}
                </button>
              </div>
              <div className="mt-6"><Annee mensuelSans={r.mensuelSans} gainMensuel={r.factures / 12} mois={mois} /></div>
              <div className="mt-2 h-10">
                <AnimatePresence mode="wait">
                  {jalon && (
                    <motion.div key={jalon} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}
                      className="inline-flex items-center gap-2 rounded-full border border-emeraude/40 bg-emeraude/10 px-4 py-2 text-sm text-platine">
                      <span className="font-display font-semibold text-emeraude">Mois {jalon}</span> {JALONS[jalon]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Énergie', r.ecoE], ['Achats', r.ecoA], ['Déchets', r.ecoD], ['Temps rendu', r.temps],
                ].map(([l, v]) => (
                  <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="text-xs text-brume">{l}</div>
                    <div className="mt-1 font-display text-lg font-semibold text-white"><Compteur valeur={v} /></div>
                    <div className="text-[11px] text-slate-500">par an</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-or/30 bg-or/[0.07] p-4">
                <span className="text-sm text-platine">Gain annuel en rythme de croisière</span>
                <span className="font-display text-2xl font-semibold text-or"><Compteur valeur={r.total} /></span>
              </div>
              {PRIX_PUBLIC && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emeraude/40 bg-emeraude/[0.07] p-4">
                  <span className="text-sm text-platine">Pour un abonnement IZVAL de <span className="font-semibold text-white">{euros(r.cout)}</span> par an, chaque euro investi rapporte</span>
                  <span className="font-display text-2xl font-semibold text-emeraude"><Compteur valeur={r.roi} format={(v) => `${nombre(v, v < 10 ? 1 : 0)} €`} /></span>
                </div>
              )}
              <p className="mt-2 text-xs text-slate-500">Soit {nombre(r.mensuelSans ? (r.factures / (r.mensuelSans * 12)) * 100 : 0, 1)} % de vos dépenses, plus {nombre(heures)} heures rendues à vos équipes.</p>
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-slate-500">{GAINS.calcul.avertissement}</p>
        </div>
      </div>
    </section>
  )
}
