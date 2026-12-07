import { useEffect, useRef, useState } from 'react'

const SCENES = {
  prisme: () => import('../three/prisme.js'),
  globe: () => import('../three/globe.js'),
  puce: () => import('../three/puce.js'),
}

function webglDisponible() {
  try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) } catch { return false }
}

// Charge la scène 3D seulement quand elle approche de l'écran (le reste du site reste léger).
// Sans WebGL, on affiche `secours` à la place.
export default function Scene3D({ nom, className = '', secours = null, label }) {
  const ref = useRef(null)
  const [ok, setOk] = useState(true)
  const [prete, setPrete] = useState(false)
  useEffect(() => {
    if (!webglDisponible()) { setOk(false); return }
    let detruire = null, annule = false
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      try {
        const mod = await SCENES[nom]()
        if (annule || !ref.current) return
        detruire = mod.default(ref.current)
        requestAnimationFrame(() => setPrete(true))
      } catch (err) { console.error('Scène 3D', nom, err); setOk(false) }
    }, { rootMargin: '300px' })
    io.observe(ref.current)
    return () => { annule = true; io.disconnect(); detruire && detruire() }
  }, [nom])
  if (!ok) return secours
  return <div ref={ref} role="img" aria-label={label} className={`${className} transition-opacity duration-1000 ${prete ? 'opacity-100' : 'opacity-0'}`} />
}
