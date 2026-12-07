import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </M>
  )
}

export function EnTete({ eyebrow, titre, texte, centre = false, or = false }) {
  return (
    <div className={centre ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <span className={`eyebrow ${or ? '!text-or' : ''}`}>
          <span className={`h-px w-6 ${or ? 'bg-or' : 'bg-emeraude'}`} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="titre mt-4">{titre}</h2>
      </Reveal>
      {texte && (
        <Reveal delay={0.16}>
          <p className="texte mt-5">{texte}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Logo({ className = 'h-8' }) {
  return <img src="img/logo-dark.svg" alt="IZVAL" className={`${className} w-auto`} width="884" height="272" />
}

export const euros = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(n || 0))
export const nombre = (n, d = 0) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n || 0)
