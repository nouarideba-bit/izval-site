import { motion } from 'framer-motion'

// Fond fixe : grille animée en CSS + halo émeraude qui respire.
export default function Fond() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-nuit">
      <div className="fond-grille absolute inset-0" />
      <motion.div
        className="absolute left-1/2 top-[-18%] h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,230,118,.20) 0%, rgba(0,230,118,.06) 38%, transparent 68%)' }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-30%] right-[-15%] h-[55vmax] w-[55vmax] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,.08) 0%, transparent 62%)' }}
        animate={{ scale: [1.05, 0.95, 1.05] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_40%,#090C0E_95%)]" />
    </div>
  )
}
