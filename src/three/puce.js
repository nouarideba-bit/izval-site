import { creerMoteur, textureDouce, EMERAUDE, OR } from './moteur'

// « La Certitude » : une micro-puce de silicium noir sous verre saphir, circuits émeraude
// parcourus d'impulsions, protégée par un champ de force doré.
export default function scenePuce(el) {
  const m = creerMoteur(el, { bloom: 0.7, rayon: 0.4, seuil: 0.45, fov: 34, z: 9 })
  const { THREE, scene, camera } = m
  const puce = new THREE.Group()
  scene.add(puce)

  const L = 3.2
  puce.add(new THREE.Mesh(new THREE.BoxGeometry(L, 0.28, L), new THREE.MeshPhysicalMaterial({ color: 0x050607, metalness: 0.6, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 })))
  const saphir = new THREE.Mesh(new THREE.BoxGeometry(L * 0.62, 0.12, L * 0.62), new THREE.MeshPhysicalMaterial({ color: 0x9fc7ff, transmission: 0.9, thickness: 0.4, roughness: 0.02, ior: 1.77, metalness: 0, transparent: true, opacity: 0.3, clearcoat: 1, envMapIntensity: 0.5 }))
  saphir.position.y = 0.21
  puce.add(saphir)
  const coeur = new THREE.Mesh(new THREE.BoxGeometry(L * 0.34, 0.04, L * 0.34), new THREE.MeshBasicMaterial({ color: EMERAUDE.clone().multiplyScalar(1.4) }))
  coeur.position.y = 0.16
  puce.add(coeur)

  // Broches dorées
  const or = new THREE.MeshPhysicalMaterial({ color: OR, metalness: 1, roughness: 0.3, envMapIntensity: 1.2 })
  const broche = new THREE.BoxGeometry(0.07, 0.05, 0.32)
  for (let s = 0; s < 4; s++) for (let i = 0; i < 14; i++) {
    const b = new THREE.Mesh(broche, or)
    const u = -L / 2 + 0.22 + (i * (L - 0.44)) / 13
    const ang = (s * Math.PI) / 2
    b.position.set(Math.cos(ang) * (L / 2 + 0.14) - Math.sin(ang) * u, -0.06, Math.sin(ang) * (L / 2 + 0.14) + Math.cos(ang) * u)
    b.rotation.y = -ang + Math.PI / 2
    puce.add(b)
  }

  // Circuits : pistes de Manhattan depuis le cœur vers les bords
  const traces = []
  const pistes = new THREE.Group(); puce.add(pistes)
  const matPiste = new THREE.LineBasicMaterial({ color: EMERAUDE, transparent: true, opacity: 0.7 })
  let graine = 7
  const alea = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647 }
  for (let k = 0; k < 44; k++) {
    const cote = k % 4, d = 0.55
    let x = cote === 0 ? -d : cote === 1 ? d : (alea() - 0.5) * 1.1
    let z = cote === 2 ? -d : cote === 3 ? d : (alea() - 0.5) * 1.1
    const p = [new THREE.Vector3(x, 0.145, z)]
    for (let s = 0; s < 4; s++) {
      const pas = 0.18 + alea() * 0.35
      if (s % 2 === 0) x += (cote === 1 ? 1 : cote === 0 ? -1 : alea() < 0.5 ? -1 : 1) * pas
      else z += (cote === 3 ? 1 : cote === 2 ? -1 : alea() < 0.5 ? -1 : 1) * pas
      x = Math.max(-L / 2 + 0.12, Math.min(L / 2 - 0.12, x)); z = Math.max(-L / 2 + 0.12, Math.min(L / 2 - 0.12, z))
      p.push(new THREE.Vector3(x, 0.145, z))
    }
    pistes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), matPiste))
    traces.push({ courbe: new THREE.CurvePath(), p })
  }
  traces.forEach((tr) => { for (let i = 0; i < tr.p.length - 1; i++) tr.courbe.add(new THREE.LineCurve3(tr.p[i], tr.p[i + 1])) })
  const tex = textureDouce(0.3)
  const impulsions = traces.map((tr, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: EMERAUDE.clone().multiplyScalar(3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    s.scale.setScalar(0.12); puce.add(s)
    return { tr, s, t: (i * 0.137) % 1, v: 0.35 + ((i * 37) % 10) / 25 }
  })

  // Champ de force doré (Fresnel) + fine géodésique
  const champ = new THREE.Mesh(new THREE.SphereGeometry(2.75, 64, 64), new THREE.ShaderMaterial({
    uniforms: { c: { value: OR }, t: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 c; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 3.2); float bande = 0.5+0.5*sin(vP.y*7.0 - t*2.2); gl_FragColor = vec4(c*0.85, f*(0.22+0.22*bande)); }',
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  }))
  scene.add(champ)
  const geode = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.8, 2)), new THREE.LineBasicMaterial({ color: OR, transparent: true, opacity: 0.18 }))
  scene.add(geode)

  puce.rotation.set(0.62, 0.6, 0)
  m.surAnimation((dt, t) => {
    camera.position.z = el.clientWidth / Math.max(1, el.clientHeight) < 1 ? 11.5 : 9
    puce.rotation.y += dt * 0.18
    puce.position.y = Math.sin(t * 0.8) * 0.08
    champ.material.uniforms.t.value = t
    geode.rotation.y -= dt * 0.05; geode.rotation.x += dt * 0.02
    coeur.material.color.copy(EMERAUDE).multiplyScalar(0.7 + Math.sin(t * 2.5) * 0.25)
    impulsions.forEach((p) => { p.t = (p.t + dt * p.v) % 1; p.s.position.copy(p.tr.courbe.getPoint(p.t)) })
  })
  return m.detruire
}
