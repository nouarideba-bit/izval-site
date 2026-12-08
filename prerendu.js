// Version HTML du contenu, injectée dans index.html au moment du build.
// Les robots de Google et des moteurs d'IA (ChatGPT, Perplexity…) lisent ainsi tout le texte
// sans exécuter le JavaScript. React remplace ce contenu dès que la page est chargée.
import * as C from './src/data/contenu.js'

const SITE = 'https://izval.com/'
const e = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ul = (l) => `<ul>${l.map((x) => `<li>${e(x)}</li>`).join('')}</ul>`

export function htmlStatique() {
  const H = C.HERO
  const parts = [
    `<header><p>${e(H.badge)}</p><h1>${e(H.titre.join(' '))}</h1><p>${e(H.sousTitre)}</p>`,
    `<p><a href="#simulateur">Calculer mes économies</a> · <a href="#contact">Demander ma démo gratuite</a></p></header><main>`,
    `<section id="exclusivite"><h2>${e(C.EXCLUSIVITE.titre)}</h2><p>${e(C.EXCLUSIVITE.texte)}</p>`,
    ...C.EXCLUSIVITE.etapes.map((s) => `<h3>${e(s.titre)}</h3><p>${e(s.texte)}</p>`),
    `</section><p><a href="restauration/">IZVAL pour les restaurants, cafés et hôtels</a></p><section id="manifeste"><h2>${e(C.MANIFESTE.titre)}</h2><p>${e(C.MANIFESTE.intro)}</p>`,
    ...C.MANIFESTE.temps.map((t) => `<h3>${e(t.label)} : ${e(t.titre)}</h3><p>${e(t.texte)}</p>`),
    `<p>${e(C.MANIFESTE.conclusion)}</p></section><section id="secteurs"><h2>Tous les secteurs</h2>`,
    ...C.SECTEURS.map((s) => `<h3>${e(s.nom)}</h3><p>${e(s.accroche)} ${e(s.probleme)}</p>${ul(s.capte)}<p>${e(s.gain)}</p>`),
    `</section><section id="gains"><h2>${e(C.GAINS.titre)}</h2><p>${e(C.GAINS.texte)}</p>`,
    ...C.GAINS.cartes.map((c) => `<h3>${e(c.titre)}</h3><p>${e(c.texte)}</p>`),
    `<h3>${e(C.COUT_MESURE.titre)}</h3><p>${e(C.COUT_MESURE.texte)} IZVAL : dès ${C.PRIX_IZVAL_MOIS} € HT par mois et par établissement.</p>`,
    ul(C.COUT_MESURE.types.map((t) => `${t.nom} : ${t.repere}`)),
    `</section><section id="profils"><h2>Votre profil</h2>`,
    ...C.PROFILS.map((p) => `<h3>${e(p.nom)} : ${e(p.titre)}</h3>${ul(p.points.map((x) => `${x.titre}. ${x.texte}`))}`),
    `</section><section id="comparatif"><h2>${e(C.COMPARATIF.titre)}</h2><table><thead><tr><th>Critère</th><th>Bilan classique</th><th>IZVAL</th></tr></thead><tbody>`,
    ...C.COMPARATIF.lignes.map((l) => `<tr><td>${e(l.critere)}</td><td>${e(l.ancien)}</td><td>${e(l.nouveau)}</td></tr>`),
    `</tbody></table></section><section id="securite"><h2>${e(C.SECURITE.titre)}</h2>`,
    ul(C.SECURITE.points.map((p) => `${p.titre} : ${p.texte}`)),
    `</section><section id="faq"><h2>${e(C.FAQ.eyebrow)}</h2>`,
    ...C.FAQ.questions.map((q) => `<h3>${e(q.q)}</h3><p>${e(q.r)}</p>`),
    `</section><section id="contact"><h2>${e(C.CONTACT.titre)}</h2><p>${e(C.CONTACT.texte)}</p><p>Contact : <a href="mailto:${C.CONTACT_EMAIL}">${C.CONTACT_EMAIL}</a></p></section></main>`,
  ]
  return `<div class="prerendu">${parts.join('')}</div>`
}

export function donneesStructurees() {
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'IZVAL', url: SITE,
    logo: SITE + 'img/icon.svg', email: C.CONTACT_EMAIL,
    address: { '@type': 'PostalAddress', streetAddress: '58, rue de Ponthieu', postalCode: '75008', addressLocality: 'Paris', addressCountry: 'FR' },
  }
  const service = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'IZVAL, mesure et preuve de la réduction carbone',
    serviceType: 'Mesure automatique de l’empreinte carbone', provider: { '@type': 'Organization', name: 'IZVAL', url: SITE },
    areaServed: 'FR', description: C.HERO.sousTitre,
    offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(C.PRIX_IZVAL_MOIS),
      priceSpecification: { '@type': 'UnitPriceSpecification', price: String(C.PRIX_IZVAL_MOIS), priceCurrency: 'EUR', unitText: 'par mois et par établissement', valueAddedTaxIncluded: false } },
  }
  const faq = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: C.FAQ.questions.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.r } })),
  }
  return [org, service, faq].map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n    ')
}

export const STYLE = '<style>.prerendu{max-width:860px;margin:0 auto;padding:96px 20px;color:#d7dde2;background:#090C0E;font-family:system-ui,sans-serif;line-height:1.6}.prerendu h1,.prerendu h2,.prerendu h3{color:#fff}.prerendu a{color:#3ddc97}</style>'
