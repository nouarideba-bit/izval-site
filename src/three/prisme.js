import { creerMoteur, textureDouce, EMERAUDE, OR } from './moteur'

// « Le Cœur du Brevet » : une fumée chaotique entre à gauche dans un prisme de verre
// aux arêtes dorées ; elle ressort à droite en flux émeraude structurés, ponctués de nœuds de données.
export default function scenePrisme(el) {
  const m = creerMoteur(el, { bloom: 0.7, rayon: 0.45, seuil: 0.42, fov: 38, z: 11 })
  const { THREE, scene, camera } = m
  const etroit = () => el.clientWidth / Math.max(1, el.clientHeight) < 1.1

  // Prisme de verre
  const prisme = new THREE.Group()
  const geo = new THREE.CylinderGeometry(1.55, 1.55, 3.4, 3, 1)
  const verre = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, thickness: 1.6, ior: 1.52,
    iridescence: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 0.7,
  })
  prisme.add(new THREE.Mesh(geo, verre))
  const aretes = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: OR.clone().multiplyScalar(1.6) }))
  prisme.add(aretes)
  prisme.rotation.set(0.35, 0.4, Math.PI / 2)
  scene.add(prisme)

  // Cœur émeraude qui pulse
  const coeur = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), new THREE.MeshBasicMaterial({ color: EMERAUDE.clone().multiplyScalar(2.2), wireframe: true }))
  scene.add(coeur)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: textureDouce(), color: EMERAUDE, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55 }))
  halo.scale.setScalar(2.6)
  scene.add(halo)

  // Fumée : particules sombres, mouvement turbulent vers le prisme
  const N = 1400
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), vie = new Float32Array(N)
  const graine = new Float32Array(N)
  const reinit = (i, x0) => {
    pos[i * 3] = x0 ?? -9 - Math.random() * 3
    pos[i * 3 + 1] = (Math.random() - 0.5) * 6
    pos[i * 3 + 2] = (Math.random() - 0.5) * 3
    vie[i] = 0; graine[i] = Math.random() * 100
    const g = 0.18 + Math.random() * 0.22
    const orange = Math.random() < 0.12
    col[i * 3] = orange ? 0.9 : g; col[i * 3 + 1] = orange ? 0.45 : g; col[i * 3 + 2] = orange ? 0.15 : g * 1.08
  }
  for (let i = 0; i < N; i++) reinit(i, -12 + Math.random() * 11)
  const gFumee = new THREE.BufferGeometry()
  gFumee.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  gFumee.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const fumee = new THREE.Points(gFumee, new THREE.PointsMaterial({ size: 0.34, map: textureDouce(), vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }))
  scene.add(fumee)

  // Flux de sortie : lignes émeraude + particules alignées + nœuds de données
  const LIGNES = [-1.5, -0.5, 0.5, 1.5]
  const sortie = new THREE.Group()
  LIGNES.forEach((y, k) => {
    const pts = [new THREE.Vector3(0.9, y * 0.25, 0), new THREE.Vector3(3, y, 0), new THREE.Vector3(12, y * 1.15, 0)]
    const courbe = new THREE.CatmullRomCurve3(pts)
    const ligne = new THREE.Line(new THREE.BufferGeometry().setFromPoints(courbe.getPoints(60)), new THREE.LineBasicMaterial({ color: EMERAUDE, transparent: true, opacity: 0.45 }))
    ligne.userData.courbe = courbe
    sortie.add(ligne)
    for (let n = 0; n < 3; n++) {
      const t = 0.35 + n * 0.22 + k * 0.03
      const noeud = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), new THREE.MeshBasicMaterial({ color: EMERAUDE.clone().multiplyScalar(2) }))
      noeud.position.copy(courbe.getPoint(t))
      noeud.userData.base = t
      sortie.add(noeud)
    }
  })
  scene.add(sortie)
  const NP = 240
  const pPos = new Float32Array(NP * 3), pT = new Float32Array(NP), pL = new Uint8Array(NP)
  for (let i = 0; i < NP; i++) { pT[i] = Math.random(); pL[i] = i % LIGNES.length }
  const gFlux = new THREE.BufferGeometry()
  gFlux.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  const flux = new THREE.Points(gFlux, new THREE.PointsMaterial({ size: 0.13, color: EMERAUDE.clone().multiplyScalar(1.8), map: textureDouce(0.3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  scene.add(flux)
  const courbes = sortie.children.filter((o) => o.isLine).map((o) => o.userData.courbe)

  const v = new THREE.Vector3()
  m.surAnimation((dt, t) => {
    // cadrage : sur écran étroit, on recule la caméra
    camera.position.z = etroit() ? 17 : 11
    camera.position.x = Math.sin(t * 0.15) * 0.4
    camera.lookAt(0.5, 0, 0)
    prisme.rotation.y = 0.4 + Math.sin(t * 0.35) * 0.18
    prisme.rotation.x = 0.35 + t * 0.12
    const pulse = 1 + Math.sin(t * 2.4) * 0.12
    coeur.scale.setScalar(pulse); coeur.rotation.y += dt * 0.8; coeur.rotation.x += dt * 0.5
    halo.material.opacity = 0.28 + Math.sin(t * 2.4) * 0.1

    for (let i = 0; i < N; i++) {
      const ix = i * 3
      const x = pos[ix], s = graine[i]
      const d = Math.hypot(x, pos[ix + 1], pos[ix + 2])
      const vitesse = 1.1 + (1 / Math.max(d, 0.6)) * 1.6
      pos[ix] += dt * vitesse
      pos[ix + 1] += dt * (Math.sin(t * 1.3 + s + x * 0.8) * 0.9 - pos[ix + 1] * 0.35 * (x > -4 ? 1.2 : 0.15))
      pos[ix + 2] += dt * (Math.cos(t * 1.1 + s * 1.7) * 0.6 - pos[ix + 2] * 0.3)
      if (x > -0.4 || d < 0.9) reinit(i)
    }
    gFumee.attributes.position.needsUpdate = true

    for (let i = 0; i < NP; i++) {
      pT[i] += dt * 0.12
      if (pT[i] > 1) pT[i] -= 1
      courbes[pL[i]].getPoint(pT[i], v)
      pPos[i * 3] = v.x; pPos[i * 3 + 1] = v.y; pPos[i * 3 + 2] = v.z
    }
    gFlux.attributes.position.needsUpdate = true
    sortie.children.forEach((o) => { if (o.isMesh) { o.rotation.y += dt * 1.5; o.scale.setScalar(1 + Math.sin(t * 3 + o.userData.base * 20) * 0.25) } })
  })
  return m.detruire
}
