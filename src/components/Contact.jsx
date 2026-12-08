import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, FileLock2, Send } from 'lucide-react'
import { CONTACT, CONTACT_EMAIL, PROFILS } from '../data/contenu'
import { EnTete } from './ui'

// Site statique : la demande est transmise par FormSubmit (formsubmit.co), qui la relaie par e-mail
// à CONTACT_EMAIL. Au tout premier envoi, FormSubmit écrit à cette adresse pour faire confirmer
// l'activation. En cas d'échec, on retombe sur la messagerie du visiteur (mailto).
export default function Contact({ profil, setProfil }) {
  const [f, setF] = useState({ nom: '', societe: '', email: '', demande: CONTACT.demandes[0], message: '', accord: false })
  const [erreurs, setErreurs] = useState({})
  const [envoye, setEnvoye] = useState(false) // false | 'envoi' | 'ok' | 'mail'
  useEffect(() => { setEnvoye(false) }, [profil])
  const maj = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const envoyer = async (e) => {
    e.preventDefault()
    const er = {}
    if (!f.nom.trim()) er.nom = 'Indiquez votre nom.'
    if (!f.societe.trim()) er.societe = 'Indiquez votre organisation.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = 'Adresse e-mail invalide.'
    if (!f.accord) er.accord = 'Votre accord est nécessaire pour vous répondre.'
    setErreurs(er)
    if (Object.keys(er).length) return
    const sujet = `IZVAL · ${f.demande} · ${profil}`
    const corps = [`Profil : ${profil}`, `Demande : ${f.demande}`, `Nom : ${f.nom}`, `Organisation : ${f.societe}`, `E-mail : ${f.email}`, '', f.message].join('\n')
    setEnvoye('envoi')
    try {
      const rep = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: sujet, _template: 'table', _captcha: 'false', Profil: profil, Demande: f.demande, Nom: f.nom, Organisation: f.societe, email: f.email, Contexte: f.message || '—' }),
      })
      const json = await rep.json().catch(() => ({}))
      if (!rep.ok || json.success === 'false' || json.success === false) throw new Error('envoi')
      setEnvoye('ok')
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`
      setEnvoye('mail')
    }
  }

  const Err = ({ k }) => (erreurs[k] ? <span className="mt-1 block text-xs text-izorange">{erreurs[k]}</span> : null)

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-or/10"
        animate={{ scale: [0.9, 1.05, 0.9], opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emeraude/15"
        animate={{ scale: [1.05, 0.92, 1.05] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="container-iz relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <EnTete eyebrow={CONTACT.eyebrow} titre={CONTACT.titre} texte={CONTACT.texte} or />
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-or/30 bg-or/[0.06] p-4 text-sm text-platine">
            <FileLock2 size={18} className="mt-0.5 shrink-0 text-or" />
            Procédé breveté&nbsp;: demande déposée à l’INPI en octobre 2026. Le détail est présenté sous accord de confidentialité.
          </div>
        </div>
        <form onSubmit={envoyer} noValidate className="glass rounded-3xl p-6 sm:p-8">
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-brume">Vous êtes</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {PROFILS.map((p) => (
                <label key={p.id} className={`cursor-pointer rounded-xl border px-3 py-3 text-center text-sm font-medium transition ${profil === p.court ? 'border-emeraude bg-emeraude/10 text-white' : 'border-white/10 bg-white/[0.03] text-brume hover:border-white/25'}`}>
                  <input type="radio" name="profil" value={p.court} checked={profil === p.court} onChange={() => setProfil(p.court)} className="sr-only" />
                  {p.court}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brume">Votre demande</span>
            <select value={f.demande} onChange={maj('demande')} className="champ mt-2">
              {CONTACT.demandes.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="text-xs text-brume">Nom et prénom</span><input className="champ mt-1.5" value={f.nom} onChange={maj('nom')} autoComplete="name" /><Err k="nom" /></label>
            <label className="block"><span className="text-xs text-brume">Organisation</span><input className="champ mt-1.5" value={f.societe} onChange={maj('societe')} autoComplete="organization" /><Err k="societe" /></label>
          </div>
          <label className="mt-4 block"><span className="text-xs text-brume">E-mail professionnel</span><input type="email" className="champ mt-1.5" value={f.email} onChange={maj('email')} autoComplete="email" /><Err k="email" /></label>
          <label className="mt-4 block"><span className="text-xs text-brume">Votre contexte (facultatif)</span><textarea rows={4} className="champ mt-1.5 resize-y" value={f.message} onChange={maj('message')} placeholder="Nombre de sites, secteur, échéance…" /></label>
          <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-brume">
            <input type="checkbox" checked={f.accord} onChange={maj('accord')} className="mt-0.5 h-4 w-4 accent-emeraude" />
            J’accepte qu’IZVAL utilise ces informations pour répondre à ma demande. Elles ne sont ni revendues ni utilisées à d’autres fins.
          </label>
          <Err k="accord" />
          <button type="submit" disabled={envoye === 'envoi'} className="btn-or mt-6 w-full !py-3.5 disabled:opacity-60"><Send size={16} /> {envoye === 'envoi' ? 'Envoi en cours…' : 'Recevoir ma démonstration'}</button>
          <AnimatePresence>
            {(envoye === 'ok' || envoye === 'mail') && (
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-start gap-2 text-sm text-platine" role="status">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emeraude" />
                {envoye === 'ok'
                  ? 'Merci, votre demande est bien partie. Nous vous répondons sous 48 heures ouvrées.'
                  : `Votre messagerie s’ouvre avec la demande prête à partir. Si rien ne s’ouvre, écrivez-nous à ${CONTACT_EMAIL}.`}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  )
}
