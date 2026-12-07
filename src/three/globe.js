import { creerMoteur, textureDouce, EMERAUDE, CYAN } from './moteur'

// « L'Universalité » : un globe d'obsidienne parcouru de fibres émeraude et cyan
// qui relient des pôles d'activité ; une atmosphère émeraude respire autour.
export default function sceneGlobe(el) {
  const m = creerMoteur(el, { bloom: 0.75, rayon: 0.4, seuil: 0.45, fov: 36, z: 9.5 })
  const { THREE, scene, camera } = m
  const R = 2.4
  const monde = new THREE.Group()
  scene.add(monde)

  monde.add(new THREE.Mesh(new THREE.SphereGeometry(R, 96, 96), new THREE.MeshPhysicalMaterial({ color: 0x06080a, metalness: 0.7, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.35 })))

  // Atmosphère (effet de bord, Fresnel)
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.13, 64, 64), new THREE.ShaderMaterial({
    uniforms: { c: { value: EMERAUDE }, t: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 c; uniform float t; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.0); gl_FragColor = vec4(c*(0.75+0.2*sin(t*1.6)), f*0.55); }',
    side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  }))
  scene.add(atmo)

  // Grille de points (sphère de Fibonacci)
  const NP = 2600, pts = new Float32Array(NP * 3)
  for (let i = 0; i < NP; i++) {
    const y = 1 - (i / (NP - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963
    pts.set([Math.cos(th) * r * R * 1.003, y * R * 1.003, Math.sin(th) * r * R * 1.003], i * 3)
  }
  const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.BufferAttribute(pts, 3))
  monde.add(new THREE.Points(gp, new THREE.PointsMaterial({ size: 0.025, color: 0x2a6b52, transparent: true, opacity: 0.8 })))

  // Pôles d'activité et fibres
  const surSphere = (lat, lon, r = R) => { const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180; return new THREE.Vector3(Math.cos(a) * Math.cos(b) * r, Math.sin(a) * r, Math.cos(a) * Math.sin(b) * r) }
  const poles = [[48.8, 2.3], [51.5, -0.1], [40.7, -74], [37.8, -122.4], [35.7, 139.7], [1.3, 103.8], [-23.5, -46.6], [25.2, 55.3], [52.5, 13.4], [45.5, -73.6], [-33.9, 151.2], [19.4, -99.1], [6.5, 3.4], [-26.2, 28], [28.6, 77.2], [59.3, 18.1], [41.9, 12.5], [55.7, 37.6], [-34.6, -58.4], [30, 31.2]]
  const tex = textureDouce(0.25)
  const vp = poles.map(([la, lo]) => surSphere(la, lo))
  vp.forEach((p, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: i === 0 ? EMERAUDE.clone().multiplyScalar(2.5) : CYAN.clone().multiplyScalar(1.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    s.position.copy(p).multiplyScalar(1.01); s.scale.setScalar(i === 0 ? 0.42 : 0.24); monde.add(s)
  })
  const arcs = []
  const relier = (a, b, c) => {
    const pa = vp[a], pb = vp[b]
    const mil = pa.clone().add(pb).multiplyScalar(0.5)
    const h = R + pa.distanceTo(pb) * 0.38
    mil.normalize().multiplyScalar(h)
    const courbe = new THREE.QuadraticBezierCurve3(pa, mil, pb)
    monde.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(courbe.getPoints(64)), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending })))
    const comete = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: c.clone().multiplyScalar(2.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    comete.scale.setScalar(0.17); monde.add(comete)
    arcs.push({ courbe, comete, t: Math.random(), v: 0.18 + Math.random() * 0.2 })
  }
  for (let i = 1; i < vp.length; i++) relier(0, i, i % 3 === 0 ? CYAN : EMERAUDE)
  ;[[2, 3], [4, 5], [6, 18], [7, 14], [8, 17], [9, 2], [10, 5], [12, 13], [15, 8], [11, 3]].forEach(([a, b], k) => relier(a, b, k % 2 ? CYAN : EMERAUDE))

  // Anneaux holographiques
  const anneau = (r, c, inc) => { const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 200), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.5 })); a.rotation.x = Math.PI / 2 + inc; scene.add(a); return a }
  const a1 = anneau(R * 1.35, EMERAUDE, 0.25), a2 = anneau(R * 1.5, CYAN, -0.35)

  monde.rotation.set(0.35, -1.9, 0)
  m.surAnimation((dt, t) => {
    camera.position.z = el.clientWidth / Math.max(1, el.clientHeight) < 1 ? 12.5 : 9.5
    monde.rotation.y += dt * 0.09
    atmo.material.uniforms.t.value = t
    a1.rotation.z += dt * 0.12; a2.rotation.z -= dt * 0.08
    arcs.forEach((a) => { a.t = (a.t + dt * a.v) % 1; a.comete.position.copy(a.courbe.getPoint(a.t)) })
  })
  return m.detruire
}
