import { useState } from 'react'
import Fond from './components/Fond'
import Header from './components/Header'
import Hero from './components/Hero'
import Exclusivite from './components/Exclusivite'
import Manifeste from './components/Manifeste'
import Secteurs from './components/Secteurs'
import Gains from './components/Gains'
import Terrain from './components/Terrain'
import Profils from './components/Profils'
import Comparatif from './components/Comparatif'
import Securite from './components/Securite'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MentionsLegales from './components/MentionsLegales'
import { PROFILS } from './data/contenu'

export default function App() {
  const [profil, setProfil] = useState(PROFILS[0].court)
  return (
    <>
      <a href="#exclusivite" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emeraude focus:px-4 focus:py-2 focus:text-nuit">Aller au contenu</a>
      <Fond />
      <Header />
      <main>
        <Hero />
        <Exclusivite />
        <Gains />
        <Terrain />
        <Profils onChoisir={setProfil} />
        <Comparatif />
        <Secteurs />
        <Manifeste />
        <Securite />
        <Faq />
        <Contact profil={profil} setProfil={setProfil} />
      </main>
      <Footer />
      <MentionsLegales />
    </>
  )
}
