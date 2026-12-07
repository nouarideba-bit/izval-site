/* IZVAL · interactions du site (aucune dépendance externe) */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmt = (n, d = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* ---------- Navigation ---------- */
  const nav = $('.nav');
  const burger = $('.nav__burger');
  const links = $('#nav-links');
  addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 40), { passive: true });
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- Vidéos : chargées à l'approche, seulement si le fichier existe ---------- */
  const videoObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) {
          v.addEventListener('loadeddata', () => v.classList.add('is-ready'), { once: true });
          v.addEventListener('error', () => v.remove(), { once: true });
          v.src = v.dataset.clip;
        }
        if (!reduce) v.play().catch(() => {});
      } else if (v.getAttribute('src')) v.pause();
    });
  }, { rootMargin: '200px' });
  $$('video[data-clip]').forEach(v => videoObs.observe(v));

  /* ---------- Sous-titres du processus sur les vidéos ---------- */
  $$('.cap').forEach(cap => {
    const fig = cap.closest('.clip'), v = $('video', fig);
    if (!v) return;
    const caps = JSON.parse(cap.dataset.caps), k = $('.cap__k', cap), t = $('.cap__t', cap);
    let cur = -1;
    const set = i => {
      if (i === cur) return;
      const first = cur === -1; cur = i;
      cap.classList.add('is-swap');
      setTimeout(() => { k.textContent = caps[i][2]; t.textContent = caps[i][3]; cap.classList.remove('is-swap'); }, first ? 0 : 250);
    };
    set(0);
    v.addEventListener('playing', () => fig.classList.add('is-playing'));
    v.addEventListener('timeupdate', () => {
      const tm = v.currentTime, i = Math.max(0, caps.findIndex(c => tm >= c[0] && tm < c[1]));
      set(i);
      cap.style.setProperty('--p', (tm / (v.duration || 10) * 100) + '%');
    });
  });

  /* ---------- Révélations au défilement ---------- */
  const revObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); }
  }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; revObs.observe(el); });

  /* ---------- Compteurs ---------- */
  const countObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
    countObs.unobserve(el);
    if (reduce || end === 0) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* ---------- Flux chaotique → prisme → données ordonnées ---------- */
  function prismScene(canvas, opts = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, px, py, running = true;
    const mouse = { x: -1e4, y: -1e4 };
    const N = opts.count || 260, lanes = 9, parts = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      px = opts.cx ? opts.cx * W : (W > 900 ? W * .72 : W * .5);
      py = opts.cy ? opts.cy * H : (W > 900 ? H * .5 : H * .8);
    };
    const spawn = (p, init) => {
      p.x = init ? Math.random() * px : -20 - Math.random() * 200;
      p.y = py + (Math.random() - .5) * H * .9;
      p.vx = .6 + Math.random() * 1.4; p.vy = (Math.random() - .5) * 1.2;
      p.ph = Math.random() * 6.28; p.out = false;
      p.lane = Math.floor(Math.random() * lanes);
      p.c = Math.random() < .5 ? 'rgba(138,150,163,' : 'rgba(239,128,37,';
      p.s = 1 + Math.random() * 2.2;
    };
    resize();
    for (let i = 0; i < N; i++) { const p = {}; spawn(p, true); parts.push(p); }
    addEventListener('resize', resize);
    canvas.parentElement.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4; });
    new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) requestAnimationFrame(loop); }).observe(canvas);
    function drawPrism(t) {
      const s = Math.min(W, H) * (W > 900 ? .16 : .12);
      const glow = ctx.createRadialGradient(px, py, 0, px, py, s * 2.4);
      glow.addColorStop(0, 'rgba(0,230,118,.12)'); glow.addColorStop(1, 'rgba(0,230,118,0)');
      ctx.fillStyle = glow; ctx.fillRect(px - s * 2.4, py - s * 2.4, s * 4.8, s * 4.8);
      const g = ctx.createLinearGradient(px - s, py, px + s, py);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(0,230,118,.95)');
      ctx.save();
      ctx.translate(px, py); ctx.rotate(Math.sin(t * .0006) * .06);
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .87, s * .5); ctx.lineTo(-s * .87, s * .5); ctx.closePath();
      ctx.shadowColor = 'rgba(0,230,118,.6)'; ctx.shadowBlur = 40;
      ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = g; ctx.stroke();
      ctx.restore();
      return s;
    }
    function loop(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      const s = opts.hidePrism ? Math.min(W, H) * .14 : drawPrism(t || 0);
      ctx.lineWidth = 1;
      for (let l = 0; l < lanes; l++) {
        const y = py + (l - (lanes - 1) / 2) * (s * .32);
        ctx.strokeStyle = 'rgba(0,176,255,.07)';
        ctx.beginPath(); ctx.moveTo(px + s * .6, y); ctx.lineTo(W, y); ctx.stroke();
      }
      for (const p of parts) {
        if (!p.out) {
          p.ph += .03;
          p.vy += Math.sin(p.ph) * .04;
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          if (dx * dx + dy * dy < 9000) { p.vx += dx / 900; p.vy += dy / 900; }
          p.vy += (py - p.y) * .0009 * Math.max(0, p.x / px);
          p.vx = Math.max(.4, Math.min(2.4, p.vx)); p.vy *= .985;
          p.x += p.vx; p.y += p.vy;
          ctx.fillStyle = p.c + (.35 + .4 * Math.min(1, Math.max(0, p.x / px))) + ')';
          ctx.fillRect(p.x, p.y, p.s, p.s);
          if (p.x > px - s * .3 && Math.abs(p.y - py) < s * .6) {
            p.out = true; p.x = px + s * .5; p.y = py;
            p.ty = py + (p.lane - (lanes - 1) / 2) * (s * .32); p.vx = 2.4 + Math.random() * 1.6;
          } else if (p.x > px + s) spawn(p);
        } else {
          p.y += (p.ty - p.y) * .08; p.x += p.vx;
          const a = Math.max(0, 1 - (p.x - px) / (W - px + 40));
          const col = p.lane % 3 === 0 ? '0,176,255' : '0,230,118';
          ctx.fillStyle = `rgba(${col},${.25 + a * .7})`;
          ctx.fillRect(p.x, p.y - 1, 10 + p.vx * 4, 2);
          if (p.x > W + 20) spawn(p);
        }
      }
      if (!reduce) requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  prismScene($('#prism'));
  prismScene($('#final-canvas'), { count: 180, cx: .5, cy: .5, hidePrism: true });

  /* ---------- Scrollytelling ---------- */
  const stage = $('.stage');
  const steps = $$('.step');
  const stepObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      steps.forEach(s => s.classList.toggle('is-on', s === e.target));
      stage.dataset.active = e.target.dataset.step;
    }
  }), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => stepObs.observe(s));

  /* ---------- Données sectorielles (ordres de grandeur illustratifs) ---------- */
  const SECTORS = {
    resto:     { name: 'Restauration', unit: 'couvert', ref: 2.39, vol: 6000, desc: 'Le restaurant est mesuré, jamais l\'assiette. Tout vient de pièces qu\'il produit déjà.',
      src: ['Couverts via la caisse certifiée', 'Achats alimentaires et boissons via les factures électroniques', 'Électricité et gaz via Linky et Gazpar', 'Biodéchets via la balance connectée Wi-Fi', 'Eau via les relevés'],
      out: ['Intensité carbone par couvert', 'Réduction vérifiée chaque mois', 'Unités de fidélité pour les clients', 'Label de l\'établissement'],
      posts: [['Achats', .62], ['Énergie', .24], ['Biodéchets', .09], ['Eau', .05]], reward: true },
    hotel:     { name: 'Hôtellerie', unit: 'nuitée', ref: 18.0, vol: 2400, desc: 'Chaque nuitée devient l\'unité de compte, corrigée de la météo pour ne mesurer que l\'effort réel.',
      src: ['Nuitées via le logiciel de réservation', 'Énergie via les compteurs communicants', 'Blanchisserie via les factures', 'Restauration et biodéchets', 'Eau'],
      out: ['Intensité par nuitée', 'Correction par les degrés-jours', 'Réduction vérifiée', 'Unités de fidélité pour les clients'],
      posts: [['Énergie', .66], ['Achats', .2], ['Blanchisserie', .09], ['Eau', .05]], reward: true },
    industrie: { name: 'Industrie', unit: 'tonne', ref: 410, vol: 800, desc: 'Le site est rapporté à ce qu\'il fabrique : une baisse de production n\'est jamais comptée comme une réduction.',
      src: ['Tonnes produites via l\'ERP ou la GPAO', 'Énergie et fluides via les compteurs et capteurs', 'Matières premières via les factures', 'Déchets via les bordereaux de suivi'],
      out: ['Intensité par tonne', 'Réduction vérifiée par ligne ou par site', 'Preuve partageable avec vos clients', 'Données prêtes pour le reporting'],
      posts: [['Énergie', .48], ['Matières', .38], ['Déchets', .08], ['Fluides', .06]] },
    tech:      { name: 'Numérique & IT', unit: 'utilisateur', ref: 1.9, vol: 120000, desc: 'Serveurs, postes et services cloud rapportés à l\'usage réel de vos produits.',
      src: ['Utilisateurs actifs via vos outils d\'analyse', 'Consommation des serveurs via les API d\'hébergement', 'Parc matériel via les factures et l\'inventaire', 'Énergie des bureaux via les compteurs'],
      out: ['Intensité par utilisateur actif', 'Réduction vérifiée par service', 'Arguments chiffrés pour vos clients', 'Données prêtes pour l\'audit'],
      posts: [['Hébergement', .44], ['Matériel', .36], ['Bureaux', .14], ['Achats', .06]] },
    immo:      { name: 'Bâtiment & immobilier', unit: 'm²', ref: 14.5, vol: 12000, desc: 'Chaque bâtiment est comparé à lui-même, corrigé du climat, mètre carré par mètre carré.',
      src: ['Surface occupée via la gestion locative', 'Électricité, gaz et réseau de chaleur via les compteurs', 'Eau via les relevés', 'Capteurs de température et de présence'],
      out: ['Intensité par m² occupé', 'Correction climatique', 'Réduction vérifiée par actif', 'Suivi du patrimoine en temps réel'],
      posts: [['Chauffage', .55], ['Électricité', .33], ['Eau', .07], ['Entretien', .05]] },
    agro:      { name: 'Agriculture & agroalimentaire', unit: 'tonne', ref: 620, vol: 500, desc: 'De la parcelle à l\'usine, la production réelle sert d\'unité, avec ses intrants et son énergie.',
      src: ['Tonnes récoltées ou produites via la gestion d\'exploitation', 'Intrants via les factures', 'Énergie et froid via les compteurs', 'Coproduits et déchets via les pesées'],
      out: ['Intensité par tonne', 'Réduction vérifiée par site', 'Preuve transmise aux acheteurs', 'Données prêtes pour le reporting'],
      posts: [['Intrants', .46], ['Énergie', .28], ['Froid', .16], ['Déchets', .10]] },
    commerce:  { name: 'Commerce', unit: 'ticket', ref: 3.1, vol: 30000, desc: 'Chaque passage en caisse est l\'unité : la mesure suit l\'activité réelle du magasin.',
      src: ['Tickets via la caisse', 'Énergie et froid commercial via les compteurs', 'Achats via les factures électroniques', 'Déchets via les pesées'],
      out: ['Intensité par ticket', 'Réduction vérifiée par magasin', 'Unités de fidélité pour les clients', 'Comparaison de chaque magasin à lui-même'],
      posts: [['Achats', .58], ['Froid', .2], ['Énergie', .15], ['Déchets', .07]], reward: true },
    finance:   { name: 'Services & finance', unit: 'collaborateur', ref: 210, vol: 250, desc: 'Pour les métiers de bureau, l\'unité est le collaborateur : bâtiments, numérique et achats de services.',
      src: ['Effectif via le logiciel de paie', 'Énergie des bureaux via les compteurs', 'Numérique via les factures et API', 'Achats de services via les factures électroniques'],
      out: ['Intensité par collaborateur', 'Réduction vérifiée par site', 'Données prêtes pour l\'audit', 'Suivi en temps réel pour la direction'],
      posts: [['Achats', .41], ['Bureaux', .29], ['Numérique', .22], ['Déchets', .08]] },
  };

  /* ---------- Bento ---------- */
  const panel = $('#sector-panel');
  const tiles = $$('.tile');
  const showSector = (key, anim = true) => {
    const s = SECTORS[key];
    tiles.forEach(t => { const on = t.dataset.sector === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    panel.innerHTML = `<div><h3>${s.name}</h3><p>${s.desc}</p><p class="mt-3.5 text-emeraude">Unité d'activité : par ${s.unit}</p></div>
      <div><h4>Ce qu'IZVAL capte</h4><ul>${s.src.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div><h4>Ce que vous obtenez</h4><ul>${s.out.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    if (anim) { panel.classList.remove('anim'); void panel.offsetWidth; panel.classList.add('anim'); }
  };
  tiles.forEach(t => {
    t.addEventListener('click', () => { showSector(t.dataset.sector); $('#sim-sector').value = t.dataset.sector; renderSim(); });
    t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  showSector('resto', false);

  /* ---------- Simulateur ---------- */
  const sel = $('#sim-sector'), eff = $('#sim-effort'), effOut = $('#sim-effort-out');
  const canvas = $('#sim-chart'), cx = canvas.getContext('2d');
  const anim = { cur: null, target: null, from: null, t0: 0 };
  const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const seasonal = i => 1 + .08 * Math.cos(i / 12 * 2 * Math.PI);

  function series(s, effort) {
    const ref = MONTHS.map((_, i) => s.ref * seasonal(i));
    const real = ref.map((r, i) => r * (1 - effort * Math.min(1, (i + 1) / 6) + Math.sin(i * 2.3 + s.ref) * .012));
    return { ref, real };
  }

  function renderSim() {
    const s = SECTORS[sel.value];
    const size = +$('input[name=size]:checked').value;
    effOut.textContent = eff.value + ' %';
    eff.style.setProperty('--p', (eff.value / 30 * 100) + '%');
    const { ref, real } = series(s, +eff.value / 100);
    const pct = (ref[11] - real[11]) / ref[11];
    const certPct = Math.max(0, pct - .035); // décote d'incertitude (illustrative)
    const co2kg = ref[11] * certPct * s.vol * size;
    const d = v => v < 10 ? 2 : 0;
    $('#dash-title').textContent = `${s.name} · ${size === 1 ? '1 site' : size + ' sites'} · décembre`;
    $('#k-unit').textContent = s.unit;
    $('#k-int').textContent = fmt(real[11], d(real[11])) + ' kg';
    $('#k-int-ref').textContent = `référence : ${fmt(ref[11], d(ref[11]))} kg`;
    $('#k-red').textContent = (certPct > 0 ? '−' : '') + fmt(certPct * 100, 1) + ' %';
    $('#k-co2').textContent = co2kg >= 1000 ? fmt(co2kg / 1000, 1) + ' t' : fmt(co2kg) + ' kg';
    if (s.reward) {
      $('#k-reward-label').textContent = 'Unités de fidélité';
      $('#k-reward').textContent = fmt(Math.round(co2kg * 8));
      $('#k-reward-sub').textContent = 'créditées aux clients';
    } else {
      $('#k-reward-label').textContent = 'Complétude des données';
      $('#k-reward').textContent = (size === 1 ? 98 : size === 10 ? 97 : 96) + ' %';
      $('#k-reward-sub').textContent = 'niveau vérifié dès 95 %';
    }
    $('#dash-posts').innerHTML = s.posts.map(([n, w]) => {
      const pr = certPct * (0.6 + w);
      return `<div class="post"><span>${n} · ${fmt(w * 100)} % de l'empreinte</span><b>${pr > 0 ? '−' : ''}${fmt(pr * 100, 1)} %</b><div class="meter"><i style="width:${Math.min(100, pr * 300)}%"></i></div></div>`;
    }).join('');
    if (!anim.cur) anim.cur = { ref: ref.slice(), real: ref.slice() };
    anim.from = { ref: anim.cur.ref.slice(), real: anim.cur.real.slice() };
    anim.target = { ref, real }; anim.t0 = performance.now();
    requestAnimationFrame(drawChart);
  }

  function drawChart(now) {
    const p = reduce ? 1 : Math.min(1, Math.max(0, (now - anim.t0) / 700));
    const e = 1 - Math.pow(1 - p, 3);
    ['ref', 'real'].forEach(k => { anim.cur[k] = anim.target[k].map((v, i) => anim.from[k][i] + (v - anim.from[k][i]) * e); });
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    const all = [...anim.cur.ref, ...anim.cur.real];
    const max = Math.max(...all) * 1.08, min = Math.min(...all) * .85;
    const L = 46, R = 12, T = 10, B = 26;
    const X = i => L + i * (W - L - R) / 11, Y = v => T + (1 - (v - min) / (max - min)) * (H - T - B);
    cx.font = '11px Inter, system-ui, sans-serif'; cx.fillStyle = 'rgba(255,255,255,.4)'; cx.strokeStyle = 'rgba(255,255,255,.06)'; cx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const v = min + (max - min) * g / 4, y = Y(v);
      cx.beginPath(); cx.moveTo(L, y); cx.lineTo(W - R, y); cx.stroke();
      cx.textAlign = 'right'; cx.fillText(fmt(v, v < 10 ? 1 : 0), L - 8, y + 4);
    }
    cx.textAlign = 'center';
    MONTHS.forEach((m, i) => { if (W > 500 || i % 2 === 0) cx.fillText(m, X(i), H - 6); });
    const path = arr => arr.forEach((v, i) => i ? cx.lineTo(X(i), Y(v)) : cx.moveTo(X(i), Y(v)));
    cx.beginPath(); path(anim.cur.ref);
    for (let i = 11; i >= 0; i--) cx.lineTo(X(i), Y(anim.cur.real[i]));
    cx.closePath();
    const ga = cx.createLinearGradient(0, 0, W, 0); ga.addColorStop(0, 'rgba(0,230,118,.05)'); ga.addColorStop(1, 'rgba(0,176,255,.2)');
    cx.fillStyle = ga; cx.fill();
    cx.setLineDash([5, 5]); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 1.5;
    cx.beginPath(); path(anim.cur.ref); cx.stroke(); cx.setLineDash([]);
    const gl = cx.createLinearGradient(L, 0, W, 0); gl.addColorStop(0, '#00E676'); gl.addColorStop(1, '#00B0FF');
    cx.strokeStyle = gl; cx.lineWidth = 3; cx.lineJoin = 'round';
    cx.beginPath(); path(anim.cur.real); cx.stroke();
    const lx = X(11), ly = Y(anim.cur.real[11]);
    cx.fillStyle = '#00B0FF'; cx.beginPath(); cx.arc(lx, ly, 5, 0, 7); cx.fill();
    cx.strokeStyle = 'rgba(0,176,255,.35)'; cx.lineWidth = 6; cx.beginPath(); cx.arc(lx, ly, 10, 0, 7); cx.stroke();
    if (p < 1) requestAnimationFrame(drawChart);
  }

  sel.addEventListener('change', () => { renderSim(); showSector(sel.value); });
  eff.addEventListener('input', renderSim);
  $$('input[name=size]').forEach(r => r.addEventListener('change', renderSim));
  addEventListener('resize', () => requestAnimationFrame(drawChart));
  renderSim();
})();
