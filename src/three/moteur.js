import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export const FOND = 0x090c0e
export const EMERAUDE = new THREE.Color('#00E676')
export const CYAN = new THREE.Color('#00B0FF')
export const OR = new THREE.Color('#FBBF24')

// Texture ronde et douce pour les particules (générée, aucun fichier externe).
export function textureDouce(dur = 0.0) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, 'rgba(255,255,255,1)')
  r.addColorStop(Math.max(0.01, dur), 'rgba(255,255,255,.85)')
  r.addColorStop(0.45, 'rgba(255,255,255,.25)')
  r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Moteur commun : rendu, bloom, environnement studio, boucle qui s'arrête hors écran.
export function creerMoteur(conteneur, { bloom = 0.9, rayon = 0.6, seuil = 0.15, fov = 40, z = 10 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(FOND, 1)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  conteneur.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(FOND)
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.45

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200)
  camera.position.set(0, 0, z)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const passeBloom = new UnrealBloomPass(new THREE.Vector2(256, 256), bloom, rayon, seuil)
  composer.addPass(passeBloom)
  composer.addPass(new OutputPass())

  const majTaille = () => {
    const w = conteneur.clientWidth || 1
    const h = conteneur.clientHeight || 1
    renderer.setSize(w, h, false)
    composer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  majTaille()
  const ro = new ResizeObserver(majTaille)
  ro.observe(conteneur)

  let anim = null
  let actif = false
  let rafId = 0
  const horloge = new THREE.Clock()
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const boucle = () => {
    const dt = Math.min(horloge.getDelta(), 0.05)
    anim && anim(dt, horloge.elapsedTime)
    composer.render()
    if (actif && !reduit) rafId = requestAnimationFrame(boucle)
  }
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !actif) { actif = true; horloge.getDelta(); rafId = requestAnimationFrame(boucle) }
    else if (!e.isIntersecting) { actif = false; cancelAnimationFrame(rafId) }
  })
  io.observe(conteneur)

  return {
    THREE, scene, camera, renderer,
    surAnimation: (f) => { anim = f },
    detruire: () => {
      actif = false
      cancelAnimationFrame(rafId)
      io.disconnect(); ro.disconnect()
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { x.map?.dispose?.(); x.dispose?.() }) })
      pmrem.dispose(); composer.dispose?.(); renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
