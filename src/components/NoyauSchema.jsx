import { motion } from 'framer-motion'
import { HERO } from '../data/contenu'

// Schéma vivant : des flux bruts entrent dans le noyau du procédé (brevet en cours) et ressortent en donnée carbone propre.
// Deux mises en page : horizontale (ordinateur) et verticale (mobile), mêmes éléments.
const H = {
  vb: '0 0 900 520', c: [440, 260],
  ins: [[90, 80], [90, 200], [90, 320], [90, 440]],
  outs: [[775, 150], [775, 260], [775, 370]],
  inW: 160, outW: 230,
}
const V = {
  vb: '0 0 400 700', c: [200, 345],
  ins: [[100, 60], [300, 60], [100, 130], [300, 130]],
  outs: [[200, 555], [200, 612], [200, 669]],
  inW: 160, outW: 240,
}

function chemin(a, b, vertical) {
  const [x1, y1] = a, [x2, y2] = b
  if (vertical) { const my = (y1 + y2) / 2; return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}` }
  const mx = (x1 + x2) / 2
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
}

function Pastille({ x, y, w, texte, sortie }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={22}
        fill={sortie ? 'rgba(0,230,118,.10)' : 'rgba(255,255,255,.05)'}
        stroke={sortie ? 'rgba(0,230,118,.55)' : 'rgba(255,255,255,.14)'} />
      {sortie && <circle cx={x - w / 2 + 20} cy={y} r={4.5} fill="#00E676" />}
      <text x={sortie ? x + 8 : x} y={y + 5} textAnchor="middle" fontSize="17" fontWeight="500"
        fill={sortie ? '#E8FFF2' : '#CBD5E1'} fontFamily="Inter, sans-serif">{texte}</text>
    </g>
  )
}

function Schema({ L, vertical }) {
  const [cx, cy] = L.c
  const entrees = L.ins.map(([x, y]) => (vertical ? [x, y + 22] : [x + L.inW / 2, y]))
  const sorties = L.outs.map(([x, y]) => (vertical ? [x, y - 22] : [x - L.outW / 2, y]))
  const cIn = vertical ? [cx, cy - 92] : [cx - 92, cy]
  const cOut = vertical ? [cx, cy + 92] : [cx + 92, cy]
  return (
    <svg viewBox={L.vb} className="h-auto w-full" role="img"
      aria-label="Schéma : les flux bruts de l'industrie, du transport, du numérique et du bâtiment entrent dans le noyau du procédé (brevet en cours) et ressortent en donnée carbone mesurée à la source, comparée à sa référence et calculée selon la méthode ADEME.">
      <defs>
        <radialGradient id={`gc${vertical}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity=".35" />
          <stop offset="60%" stopColor="#00E676" stopOpacity=".08" />
          <stop offset="100%" stopColor="#00E676" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`go${vertical}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBF24" /><stop offset="55%" stopColor="#FDE68A" /><stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>

      {entrees.map((p, i) => {
        const d = chemin(p, cIn, vertical)
        return (
          <g key={`in${i}`}>
            <path d={d} fill="none" stroke="rgba(148,163,184,.22)" strokeWidth="1.5" strokeDasharray="4 6" />
            {[0, 1, 2].map((k) => (
              <circle key={k} r={k === 1 ? 2.4 : 3.2} fill={k === 2 ? '#EF8025' : '#94A3B8'} opacity=".9">
                <animateMotion dur={`${2.6 + i * 0.35}s`} begin={`${k * 0.9 + i * 0.2}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        )
      })}

      {sorties.map((p, i) => {
        const d = chemin(cOut, p, vertical)
        return (
          <g key={`out${i}`}>
            <path d={d} fill="none" stroke="rgba(0,230,118,.35)" strokeWidth="1.6" />
            {[0, 1].map((k) => (
              <circle key={k} r="3.4" fill="#00E676" style={{ filter: 'drop-shadow(0 0 5px #00E676)' }}>
                <animateMotion dur="2.2s" begin={`${k * 1.1 + i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        )
      })}

      <circle cx={cx} cy={cy} r="150" fill={`url(#gc${vertical})`} />
      <motion.g style={{ originX: `${cx}px`, originY: `${cy}px` }} animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
        <circle cx={cx} cy={cy} r="92" fill="none" stroke="rgba(251,191,36,.35)" strokeDasharray="2 10" strokeWidth="2" />
      </motion.g>
      <motion.g style={{ originX: `${cx}px`, originY: `${cy}px` }} animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
        <circle cx={cx} cy={cy} r="74" fill="none" stroke="rgba(0,230,118,.45)" strokeDasharray="60 22" strokeWidth="1.5" />
      </motion.g>
      <motion.polygon
        points={[0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return `${cx + 58 * Math.cos(a)},${cy + 58 * Math.sin(a)}` }).join(' ')}
        fill="rgba(9,12,14,.92)" stroke={`url(#go${vertical})`} strokeWidth="2.2"
        animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: `${cx}px`, originY: `${cy}px` }}
      />
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize="13" fontWeight="600" letterSpacing="2" fill="#FBBF24" fontFamily="'Space Grotesk', sans-serif">NOYAU</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.5" fill="#E2E8F0" fontFamily="'Space Grotesk', sans-serif">BREVET</text>
      <text x={cx} y={cy + 21} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.5" fill="#E2E8F0" fontFamily="'Space Grotesk', sans-serif">EN COURS</text>

      {L.ins.map(([x, y], i) => <Pastille key={i} x={x} y={y} w={L.inW} texte={HERO.entrees[i]} />)}
      {L.outs.map(([x, y], i) => <Pastille key={i} x={x} y={y} w={L.outW} texte={HERO.sorties[i]} sortie />)}

      <text x={vertical ? 200 : 90} y={vertical ? 22 : 30} textAnchor="middle" fontSize="11" letterSpacing="2.5" fill="#64748B" fontFamily="Inter, sans-serif">FLUX BRUTS</text>
      <text x={vertical ? 200 : 775} y={vertical ? 512 : 100} textAnchor="middle" fontSize="11" letterSpacing="2.5" fill="#00E676" fontFamily="Inter, sans-serif">DONNÉE CARBONE PROPRE</text>
    </svg>
  )
}

export default function NoyauSchema() {
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-3 sm:p-6">
      <div className="hidden sm:block"><Schema L={H} vertical={false} /></div>
      <div className="sm:hidden"><Schema L={V} vertical /></div>
    </div>
  )
}
