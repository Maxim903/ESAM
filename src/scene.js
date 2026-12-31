/* Rotonde de bibliothèque juridique en 3D. Regroupé dans js/scene.js (voir README). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Color, Vector2, Vector3, Raycaster, Fog,
  BoxGeometry, CylinderGeometry, PlaneGeometry, SphereGeometry, CircleGeometry, LatheGeometry, TorusGeometry, ExtrudeGeometry, Shape, BufferGeometry, Float32BufferAttribute,
  MeshStandardMaterial, MeshBasicMaterial, PointsMaterial, Points, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap,
  HemisphereLight, SpotLight, PointLight, PMREMGenerator, BackSide, DoubleSide, AdditiveBlending, RepeatWrapping
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const BLOC = { 0: 0x83560d, 1: 0x1b7a40, 2: 0xb3223a, 3: 0x0d6ba1, 4: 0x7434ad };
const css = n => '#' + n.toString(16).padStart(6, '0');
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const hasard = (g => () => (g = (g * 16807) % 2147483647) / 2147483647)(4068);
const doux = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function creer(canvas) {
  const R = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = .86;
  R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap;
  const sc = new Scene(); sc.background = new Color(0x0b1230); sc.fog = new Fog(0x0b1230, 16, 46);
  const cam = new PerspectiveCamera(42, 1, .1, 80);
  const pm = new PMREMGenerator(R); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .36; pm.dispose();

  /* matières */
  const M = (color, roughness = .6, metalness = 0, o = {}) => new MeshStandardMaterial({ color, roughness, metalness, ...o });
  const marbre = M(0xe9ecf5, .42), nuit = M(0x16224f, .7), bois = M(0x2a1d1a, .62), or = M(0xe2ab3c, .24, 1), page = M(0xf6f1e3, .9);
  const ombre = (m, c = true, r = true) => { m.castShadow = c; m.receiveShadow = r; return m; };
  const pose = (g, m, x, y, z, p) => { const o = ombre(new Mesh(g, m)); o.position.set(x, y, z); p.add(o); return o; };
  const toile = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
  const police = (g, p, t, f = 'Familjen Grotesk') => { g.font = `${p} ${t}px "${f}", system-ui, sans-serif`; };
  const lignes = (g, t, w) => { const o = []; let l = ''; for (const m of t.split(' ')) { if (l && g.measureText(l + ' ' + m).width > w) { o.push(l); l = m; } else l = l ? l + ' ' + m : m; } return [...o, l]; };

  /* --- rotonde --- */
  const N = 16, d = new Object3D(), rond = new Group(); sc.add(rond);
  const sol = new Mesh(new CircleGeometry(16, 96), new MeshStandardMaterial({ roughness: .2, metalness: .15, map: toile(2048, 2048, (g, w) => {
    const c = w / 2; g.fillStyle = '#101a40'; g.fillRect(0, 0, w, w); g.translate(c, c);
    for (let r = 7; r > 0; r--) for (let i = 0; i < 32; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 140, i * Math.PI / 16, (i + 1) * Math.PI / 16); g.fillStyle = (i + r) % 2 ? '#1b2a63' : '#e3e7f3'; if (r > 5) g.fillStyle = (i + r) % 2 ? '#16224f' : '#22336f'; g.fill(); }
    g.beginPath(); g.arc(0, 0, 330, 0, 7); g.fillStyle = '#131e49'; g.fill(); g.lineWidth = 14; g.strokeStyle = '#d9a43a'; for (const r of [330, 705, 985]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } }) }));
  sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; rond.add(sol);

  const cote = new Shape(); for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, r = .36 - .035 * Math.abs(Math.sin(a * 10)); i ? cote.lineTo(Math.cos(a) * r, Math.sin(a) * r) : cote.moveTo(r, 0); }
  const fut = new ExtrudeGeometry(cote, { depth: 6.2, bevelEnabled: false }); fut.rotateX(-Math.PI / 2);
  const inst = (g, m, n, f) => { const o = new InstancedMesh(g, m, n); for (let i = 0; i < n; i++) { d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); f(i); d.updateMatrix(); o.setMatrixAt(i, d.matrix); } o.receiveShadow = true; rond.add(o); return o; };
  const cercle = (i, r, y) => { const a = (i + .5) / N * Math.PI * 2; d.position.set(Math.sin(a) * r, y, Math.cos(a) * r); d.rotation.y = a; };
  inst(fut, marbre, N, i => cercle(i, 13, .5));
  inst(new BoxGeometry(1.05, .5, 1.05), marbre, N, i => cercle(i, 13, .25));
  inst(new BoxGeometry(1.1, .32, 1.1), marbre, N, i => cercle(i, 13, 6.84));
  const lampe = inst(new SphereGeometry(.17, 20, 14), new MeshBasicMaterial({ color: 0xffe2a0, toneMapped: false }), N, i => cercle(i, 12.32, 3.6)); lampe.receiveShadow = false;
  inst(new CylinderGeometry(.03, .03, .5, 8), or, N, i => { cercle(i, 12.5, 3.36); });
  const anneau = (r, h, y, m) => { const o = new Mesh(new CylinderGeometry(r, r, h, 96, 1, true), m); o.material.side = DoubleSide; o.position.y = y; rond.add(o); return o; };
  anneau(12.75, .7, 7.35, marbre.clone()); anneau(12.7, .09, 7.05, or.clone()); anneau(12.7, .09, 7.68, or.clone());
  const dome = new Mesh(new SphereGeometry(13.2, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2), M(0x1b2a63, .85, 0, { side: BackSide })); dome.position.y = 7.6; dome.scale.y = .62; rond.add(dome);
  for (let i = 0; i < N / 2; i++) { const t = new Mesh(new TorusGeometry(13, .09, 6, 60, Math.PI), or); t.position.y = 7.6; t.scale.y = .62; t.rotation.y = (i + .5) / N * Math.PI * 2; rond.add(t); }
  const ocu = new Mesh(new CircleGeometry(2.5, 48), new MeshBasicMaterial({ color: 0xfff3d2, fog: false })); ocu.rotation.x = Math.PI / 2; ocu.position.y = 15.4; rond.add(ocu);
  const bord = new Mesh(new TorusGeometry(2.55, .16, 12, 64), or); bord.rotation.x = Math.PI / 2; bord.position.y = 15.35; rond.add(bord);

  /* rayonnages : 16 travées, 6 étages */
  const mur = new Mesh(new CylinderGeometry(14.75, 14.75, 7.4, 96, 1, true), M(0x0f1838, .95, 0, { side: BackSide })); mur.position.y = 3.7; rond.add(mur);
  const place = (b, x, y, r) => { const a = b / N * Math.PI * 2; d.position.set(Math.sin(a) * r + Math.cos(a) * x, y, Math.cos(a) * r - Math.sin(a) * x); d.rotation.y = a; };
  inst(new BoxGeometry(4.6, .07, .6), bois, N * 7, i => place(i % N, 0, .32 + Math.floor(i / N) * 1.05, 14.1));
  const livres = [], teinte = [0x7e1c2d, 0x14532d, 0x0c4a6e, 0x4c2475, 0xb9a77c, 0x1f2b57, 0x9a2a3c, 0x36445f, 0xd8cda9, 0x5b2f1f];
  for (let b = 0; b < N; b++) for (let e = 0; e < 6; e++) { let x = -2.2, c = teinte[Math.floor(hasard() * teinte.length)]; while (x < 2.15) { if (hasard() < .28) c = teinte[Math.floor(hasard() * teinte.length)]; const w = .085 + hasard() * .12, h = .62 + hasard() * .24; if (hasard() < .95) livres.push([b, x + w / 2, .36 + e * 1.05 + h / 2, w, h, c]); x += w + .008; } }
  const tas = inst(new BoxGeometry(1, 1, .42), M(0xffffff, .62), livres.length, i => { const [b, x, y, w, h] = livres[i]; place(b, x, y, 14.02); d.scale.set(w, h, 1); });
  livres.forEach((l, i) => tas.setColorAt(i, new Color(l[5])));
  const filets = livres.filter((_, i) => i % 2 === 0);
  inst(new BoxGeometry(1, .035, .43), or, filets.length, i => { const [b, x, y, w, h] = filets[i]; place(b, x, y + h * .28, 14.015); d.scale.set(w * .98, 1, 1); });

  /* --- lumière --- */
  sc.add(new HemisphereLight(0xbccbff, 0x1a1838, .62));
  const spot = new SpotLight(0xffedc8, 560, 34, .55, .7, 1.75); spot.position.set(3.4, 14.5, 5.5); spot.target.position.set(0, 1, 0); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.0004; spot.shadow.normalBias = .03; spot.shadow.camera.near = 4; spot.shadow.camera.far = 26; sc.add(spot, spot.target);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .2, l = new PointLight(0xffb255, 62, 13, 1.7); l.position.set(Math.sin(a) * 10.8, 3.9, Math.cos(a) * 10.8); sc.add(l); }
  const rai = new Mesh(new CylinderGeometry(2.2, 4.4, 15, 48, 1, true), new MeshBasicMaterial({ color: 0xffe9b8, transparent: true, opacity: .13, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false, alphaMap: toile(4, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#fff'); l.addColorStop(1, '#000'); g.fillStyle = l; g.fillRect(0, 0, w, h); }) })); rai.position.y = 7.6; sc.add(rai);
  const pts = []; for (let i = 0; i < 340; i++) { const a = hasard() * 6.28, r = Math.sqrt(hasard()) * 7; pts.push(Math.cos(a) * r, hasard() * 9, Math.sin(a) * r); }
  const pg = new BufferGeometry(); pg.setAttribute('position', new Float32BufferAttribute(pts, 3));
  const poussiere = new Points(pg, new PointsMaterial({ color: 0xffe6ae, size: .035, transparent: true, opacity: .7, depthWrite: false })); sc.add(poussiere);

  /* --- balance --- */
  const centre = new Group(); sc.add(centre);
  const bal = new Group(); bal.position.z = -1.3; centre.add(bal);
  [[1.75, .22, .11], [1.4, .22, .33], [1.05, .3, .59]].forEach(([r, h, y]) => pose(new CylinderGeometry(r, r, h, 72), marbre, 0, y, 0, bal));
  const prof = [[0, 0], [.62, 0], [.62, .1], [.4, .16], [.2, .32], [.13, .6], [.17, .78], [.1, .95], [.085, 2.5], [.15, 2.6], [.15, 2.72], [.06, 2.85], [.06, 3.05], [0, 3.05]].map(p => new Vector2(...p));
  pose(new LatheGeometry(prof, 48), or, 0, .74, 0, bal); pose(new SphereGeometry(.14, 28, 20), or, 0, 3.92, 0, bal);
  const fleau = new Group(); fleau.position.y = 3.52; bal.add(fleau);
  const br = new Shape(); br.moveTo(-1.62, .02); br.quadraticCurveTo(-.7, .3, 0, .14); br.quadraticCurveTo(.7, .3, 1.62, .02); br.lineTo(1.62, -.05); br.quadraticCurveTo(.7, .1, 0, -.12); br.quadraticCurveTo(-.7, .1, -1.62, -.05);
  const bg = new ExtrudeGeometry(br, { depth: .08, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 24 }); bg.translate(0, 0, -.04); pose(bg, or, 0, 0, 0, fleau);
  const plateau = x => { const g = new Group(); g.position.set(x, -.02, 0); fleau.add(g);
    for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5, p = new Vector3(Math.sin(a) * .62, -1.45, Math.cos(a) * .62), c = pose(new CylinderGeometry(.011, .011, p.length(), 6), or, p.x / 2, p.y / 2, p.z / 2, g); c.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), p.clone().normalize()); }
    const bol = new LatheGeometry([[0, -.2], [.3, -.17], [.55, -.07], [.66, .02], [.67, .04], [.54, -.04], [.3, -.13], [0, -.16]].map(p => new Vector2(...p)), 48); pose(bol, or, 0, -1.46, 0, g); const poids = new Group(); poids.position.y = -1.6; g.add(poids); return [g, poids]; };
  const [pg1, wg] = plateau(-1.6), [pg2, wd] = plateau(1.6);
  const pg0 = new CylinderGeometry(.13, .15, .17, 28), faux = M(0xc62f48, .4), vrai = M(0x4a86ff, .35);
  let incl = 0, vis = 0, cible = 0;
  function poids(g, n, m) { while (g.children.length > n) g.remove(g.children[g.children.length - 1]); while (g.children.length < n) { const i = g.children.length, o = ombre(new Mesh(pg0, m)), a = i * 2.1, r = i % 7 ? .29 : 0; o.position.set(Math.sin(a) * r, .1 + Math.floor(i / 7) * .18 + (r ? .03 : 0), Math.cos(a) * r); o.userData.y = o.position.y; if (vie()) o.position.y += 1.4; g.add(o); } }

  /* --- livres à saisir --- */
  function livre(w, h, e, coul, face, dos) {
    const g = new Group(), cuir = M(coul, .5), ep = .045;
    pose(new BoxGeometry(w - .06, h - .08, e - ep * 2), page, .0, 0, 0, g); pose(new RoundedBoxGeometry(w, h, ep, 2, .015), cuir, 0, 0, -e / 2 + ep / 2, g);
    const s = pose(new RoundedBoxGeometry(ep, h, e, 2, .015), cuir, -w / 2 + ep / 2, 0, 0, g);
    const plat = new Group(); plat.position.set(-w / 2, 0, e / 2 - ep / 2); g.add(plat); pose(new RoundedBoxGeometry(w, h, ep, 2, .015), cuir, w / 2, 0, 0, plat);
    if (face) { const f = new Mesh(new PlaneGeometry(w - .03, h - .03), new MeshStandardMaterial({ map: face, roughness: .62 })); f.position.set(w / 2, 0, ep / 2 + .002); f.receiveShadow = true; plat.add(f); }
    if (dos) { const f = new Mesh(new PlaneGeometry(e - .02, h - .03), new MeshStandardMaterial({ map: dos, roughness: .5 })); f.position.set(-w / 2 - .003, 0, 0); f.rotation.y = -Math.PI / 2; g.add(f); }
    g.userData.plat = plat; return g;
  }
  const cadre = (g, w, h, c) => { g.fillStyle = css(c); g.fillRect(0, 0, w, h); g.strokeStyle = '#efc05a'; g.lineWidth = w * .012; g.strokeRect(w * .06, w * .06, w * .88, h - w * .12); g.lineWidth = w * .004; g.strokeRect(w * .085, w * .085, w * .83, h - w * .17); };
  const couverture = (c, gros, titre, bas) => toile(640, 896, (g, w, h) => { cadre(g, w, h, c); g.fillStyle = '#fff'; g.textAlign = 'left';
    if (gros) { police(g, 700, 300); g.fillText(gros, 78, 330); } police(g, 700, 62); const l = lignes(g, titre, w - 170); let y = gros ? 460 : 190; for (const x of l) { g.fillText(x, 85, y); y += 70; }
    g.fillStyle = '#ffd978'; g.fillRect(85, h - 190, w - 170, 5); police(g, 600, 40, 'Figtree'); g.fillText(bas, 85, h - 115); });
  const tranche = (c, titre, niv) => toile(160, 832, (g, w, h) => { g.fillStyle = css(c); g.fillRect(0, 0, w, h); g.fillStyle = '#efc05a'; for (const y of [26, 40, h - 176, h - 40, h - 26]) g.fillRect(0, y, w, 6);
    g.fillStyle = '#fff'; g.textAlign = 'center'; police(g, 700, 104); g.fillText(niv, w / 2, h - 74); g.save(); g.translate(w / 2, 62); g.rotate(Math.PI / 2); g.textAlign = 'left'; let t = 54; police(g, 700, t); let l = lignes(g, titre, h - 264); while (l.length > 2 && t > 30) { police(g, 700, t -= 3); l = lignes(g, titre, h - 264); }
    l.slice(0, 2).forEach((x, i) => g.fillText(x, 0, t * .35 + (i - (l.length - 1) / 2) * t * 1.06)); g.restore(); });

  const codes = new Group(); centre.add(codes); let prises = [], survol = null, ouvert = null;
  const quatre = [[1, 'Conseiller et accompagner'], [2, 'Contrats, statuts, actifs numériques'], [3, 'Conformité, risques et litiges'], [4, 'Projets et équipe juridique']];
  function faireCodes() { codes.clear(); quatre.forEach(([n, t], i) => { const a = (i - 1.5) * .36, r = 4.6, g = new Group(); g.position.set(Math.sin(a) * r, 0, Math.cos(a) * r - 2.6); g.rotation.y = a * .9; pose(new CylinderGeometry(.72, .78, .34, 48), marbre, 0, .17, 0, g);
    const l = livre(1.12, 1.56, .3, BLOC[n], couverture(BLOC[n], String(n), t, SUJETS.filter(s => s.b === n).length + ' sujets')); l.position.y = .34 + .78 + .02; l.rotation.y = -.16; l.userData = { ...l.userData, type: 'bloc', id: n, y: l.position.y, ry: l.rotation.y, l: 0 }; g.add(l); codes.add(g); }); }

  /* étagère des sujets */
  const etag = new Group(); etag.position.set(-10.6, 0, 0); etag.rotation.y = Math.PI / 2; sc.add(etag); let taille = [6, 2.6, 1.6];
  const vider = g => { g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) { o.material.map.dispose(); o.material.dispose(); } } }); g.clear(); };
  function ranger(l, large) {
    vider(etag); const max = !large ? 10 : l.length > 24 ? 23 : innerWidth <= 700 ? 8 : l.length > 16 ? 12 : 16, rang = Math.ceil(l.length / max) || 1, w = .5, col = Math.min(max, l.length || 1), W = Math.max(col * (w + .07), 3) + .3;
    for (let r = 0; r < rang; r++) { const y = 1.2 + (rang - 1 - r) * 2.75; pose(new BoxGeometry(W + .3, .12, 1.1), bois, 0, y - .06, 0, etag); pose(new BoxGeometry(W + .32, .03, 1.12), or, 0, y - .135, 0, etag);
      l.slice(r * max, (r + 1) * max).forEach((s, i, t) => { const h = 2.25 + ((i * 7) % 3) * .08, g = new Group(), c = BLOC[s.b]; pose(new RoundedBoxGeometry(w, h, .8, 2, .03), M(c, .5), 0, 0, 0, g);
        const f = new Mesh(new PlaneGeometry(w - .03, h - .05), new MeshStandardMaterial({ map: tranche(c, s.t, String(s.niv)), roughness: .5 })); f.position.z = .404; g.add(f);
        g.position.set((i - (t.length - 1) / 2) * (w + .07), y + h / 2, 0); g.userData = { type: 'sujet', id: s.id, titre: s.t, niv: s.niv, y: g.position.y, ry: 0, l: 0, chute: vie() ? -.045 * (i + r * 4) : 1 }; etag.add(g); }); }
    taille = [W + .4, rang * 2.75 + .2, 1.2 + rang * 1.32];
  }
  /* livre du sujet ouvert */
  const vedette = new Group(); vedette.position.set(10, 2.3, 0); vedette.rotation.y = -Math.PI / 2; sc.add(vedette);
  function montrer(s) { vider(vedette); const l = livre(1.9, 2.66, .5, BLOC[s.b], couverture(BLOC[s.b], '', s.t.replace('Épreuve blanche ESAM : ', ''), s.b ? `Bloc ${s.b}, niveau ${s.niv}` : `Cas d'une heure, niveau ${s.niv}`), tranche(BLOC[s.b], s.t, String(s.niv))); l.userData.flotte = 1; vedette.add(l); }

  /* --- caméra : chaque page a sa place dans la rotonde --- */
  const mu = (a, y, w, h) => ({ t: [Math.sin(a) * 12.6, y, Math.cos(a) * 12.6], az: a + Math.PI, el: .02, w, h });
  const PLACE = {
    accueil: { t: [0, 2.12, 0], az: 0, el: .07, w: 6.9, h: 4.5, c: 1 }, qcm: { t: [0, 2.5, -1.3], az: -.42, el: .12, w: 5.4, h: 3.8, c: 1 }, serie: { t: [0, 2.7, -1.3], az: .16, el: .13, w: 4.7, h: 3.5, c: 1 },
    corrige: { t: [0, 2.7, -1.3], az: .5, el: .1, w: 5, h: 3.4, c: 1 }, methode: { t: [0, 6.7, -8], az: 0, el: -.27, w: 8, h: 5.4, c: 1 },
    clauses: mu(1.96, 2.9, 6.5, 3.6), fiches: mu(2.75, 3.4, 6.5, 3.6), cartes: mu(-2.35, 2.6, 6, 3.4), referentiel: mu(-.785, 3.6, 8, 4.4)
  };
  let W = 1, H = 1, rect = { x: 0, y: 0, w: 1, h: 1 }, page0 = null, vue = null, de = null, vers = null, t0 = 0, duree = 0, defil = 0, px = 0, py = 0, sx = 0, sy = 0;
  const vie = () => !calme.matches;
  function viser() {
    const p = page0 === 'sujets' ? { t: [-10.6, taille[2], 0], az: Math.PI / 2, el: .035, w: taille[0], h: taille[1] } : page0 === 'sujet' ? { t: [10, 2.3, 0], az: -Math.PI / 2, el: .03, w: 2.9, h: 3.1 } : PLACE[page0] || PLACE.accueil;
    const fov = W / H < .8 ? 58 : 42, k = 2 * Math.tan(fov * Math.PI / 360), dist = Math.max(p.h / k * H / rect.h, p.w / k * H / rect.w);
    return { t: p.t, az: p.az, el: p.el, d: Math.min(dist, dedans(p)), fov, ox: W / 2 - (rect.x + rect.w / 2), oy: H / 2 - (rect.y + rect.h / 2), c: p.c || 0 };
  }
  /* recul maximal sans traverser le mur */
  const dedans = p => { const [x, , z] = p.t, u = Math.sin(p.az), v = Math.cos(p.az), b = x * u + z * v; return (-b + Math.sqrt(b * b - x * x - z * z + 12.4 * 12.4)) / Math.cos(p.el); };
  const mel = (a, b, t) => a + (b - a) * t;
  function placer(v) {
    const h = page0 === 'accueil' ? defil : 0, az = v.az + (vie() ? sx * .09 : 0) + h * 1.15, el = v.el + (vie() ? -sy * .035 : 0) + h * .16;
    cam.position.set(v.t[0] + Math.sin(az) * Math.cos(el) * v.d, Math.max(.4, v.t[1] + Math.sin(el) * v.d), v.t[2] + Math.cos(az) * Math.cos(el) * v.d);
    cam.lookAt(...v.t); cam.fov = v.fov; cam.aspect = W / H; cam.setViewOffset(W, H, v.ox, v.oy + Math.min(scrollY, Math.max(0, -v.oy + H * .04)), W, H); centre.visible = rai.visible = !!v.c; codes.visible = page0 === 'accueil';
  }
  function mesurer() { const e = document.querySelector('.fen'); W = innerWidth; H = innerHeight; const b = e && e.getBoundingClientRect(); const haut = document.querySelector('.top').offsetHeight;
    rect = b && b.height > 20 ? { x: b.left, y: b.top + scrollY, w: b.width, h: Math.min(b.height, H) } : { x: 0, y: haut, w: W, h: H - haut }; }
  let dpr = Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 2);
  function retailler() { mesurer(); R.setPixelRatio(dpr); R.setSize(W, H, false); if (page0) { vers = null; vue = viser(); } sale = true; }

  /* --- boucle --- */
  let actif = true, sale = true, dt0 = 0, moy = 0, nb = 0, niveau = 0, fige = false, avant = 0, raf = 0;
  const rc = new Raycaster(), ptr = new Vector2(9, 9); let bouge = false, dessus = false;
  function toucher() { cibles(); cam.updateMatrixWorld(); rc.setFromCamera(ptr, cam); const h = rc.intersectObjects(prises, true)[0]; let o = h && h.object; while (o && !o.userData.type) o = o.parent; return o || null; }
  function cibles() { prises = page0 === 'accueil' ? codes.children.map(g => g.children[1]) : page0 === 'sujets' ? etag.children.filter(o => o.userData.type) : []; }
  const bulle = document.getElementById('bulle');
  function image(now) {
    raf = 0; if (!actif || document.hidden) return; raf = requestAnimationFrame(image);
    const dt = Math.min(.05, (now - avant) / 1000 || .016), brut = now - avant; avant = now; const anime = vie() && !fige; let mouv = sale; sale = false;
    if (vers) { const k = duree ? Math.min(1, (now - t0) / duree) : 1, e = doux(k); let da = vers.az - de.az; da = Math.atan2(Math.sin(da), Math.cos(da)); vue = { t: de.t.map((x, i) => mel(x, vers.t[i], e)), az: de.az + da * e, el: mel(de.el, vers.el, e), d: mel(de.d, vers.d, e) + Math.sin(k * Math.PI) * (duree ? 1.2 : 0), fov: mel(de.fov, vers.fov, e), ox: mel(de.ox, vers.ox, e), oy: mel(de.oy, vers.oy, e), c: k < .5 ? de.c : vers.c }; if (k === 1) vers = null; mouv = true; }
    if (Math.abs(sx - px) + Math.abs(sy - py) > .002) { sx += (px - sx) * Math.min(1, dt * 4); sy += (py - sy) * Math.min(1, dt * 4); mouv = true; }
    if (bouge) { bouge = false; const o = dessus ? toucher() : null; if (o !== survol) { survol = o; canvas.ownerDocument.documentElement.style.cursor = o ? 'pointer' : ''; mouv = true; } bulle.hidden = !(o && o.userData.titre); if (!bulle.hidden) { bulle.textContent = `${o.userData.titre}, niveau ${o.userData.niv}`; bulle.style.transform = `translate(${Math.min(W - 270, Math.max(8, (ptr.x + 1) / 2 * W - 120))}px, ${(1 - ptr.y) / 2 * H + 24}px)`; } }
    for (const o of prises) { const u = o.userData, c = o === survol || (u.type === 'bloc' && u.id === appel) ? 1 : 0; if (Math.abs(u.l - c) > .003) { u.l += (c - u.l) * (vie() ? Math.min(1, dt * 9) : 1); mouv = true; }
      let y = u.y + u.l * .16; if (u.chute < 1) { u.chute = Math.min(1, u.chute + dt * 1.7); const k = Math.max(0, u.chute); y += Math.pow(1 - k, 3) * 3; mouv = true; } o.position.y = y; if (u.type === 'bloc') o.rotation.y = u.ry + u.l * .28; else o.position.z = u.l * .5; }
    if (ouvert) { const k = Math.min(1, (now - ouvert.t) / 620); ouvert.o.userData.plat.rotation.y = -2.1 * doux(k); mouv = true; if (k === 1) { const o = ouvert; ouvert = null; o.fin(); setTimeout(() => { o.o.userData.plat.rotation.y = 0; }, 900); } }
    const but = cible + (anime ? Math.sin(now / 1500) * .018 : 0); if (vie()) { vis += ((but - incl) * 26 - vis * 3.1) * dt; incl += vis * dt; } else { incl = but; } if (Math.abs(vis) > .0004) mouv = true;
    fleau.rotation.z = -incl; pg1.rotation.z = pg2.rotation.z = incl;
    for (const g of [wg, wd]) for (const o of g.children) if (o.position.y > o.userData.y) { o.position.y = Math.max(o.userData.y, o.position.y - dt * 4.2); mouv = true; }
    if (anime) { poussiere.rotation.y = now / 26000; poussiere.position.y = Math.sin(now / 5200) * .25; const v = vedette.children[0]; if (v) { v.rotation.y = .42 + Math.sin(now / 2300) * .2 - sx * .3; v.position.y = Math.sin(now / 1500) * .05; } mouv = true; } else if (vedette.children[0]) vedette.children[0].rotation.y = .42;
    if (mouv && vue) { placer(vue); R.render(sc, cam);
      /* qualité : on allège si l'appareil peine */
      if (niveau < 4 && now - dt0 > 1200 && brut < 1500) { moy += brut; nb++; if (nb >= 40 || moy > 1400) { const m = moy / nb; moy = nb = 0; if (m > 110) niveau = 4; else if (m > 30) niveau++;
        if (m > 30) { spot.castShadow = niveau < 3; dpr = niveau === 4 ? 1 : Math.max(1, dpr * .72); fige = niveau === 4; R.setPixelRatio(dpr); R.setSize(W, H, false); sale = true; } } } }
  }
  const reveiller = () => { sale = true; if (!raf && actif && !document.hidden) { avant = performance.now(); raf = requestAnimationFrame(image); } };
  let appel = 0;

  addEventListener('resize', () => { retailler(); reveiller(); });
  document.addEventListener('visibilitychange', reveiller); calme.addEventListener('change', reveiller);
  addEventListener('scroll', () => { defil = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); sale = true; }, { passive: true });
  const vide = e => !e.target.closest || !e.target.closest('a,button,input,textarea,summary,.feuille,.top,footer');
  addEventListener('pointermove', e => { ptr.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); if (e.pointerType === 'mouse') { px = ptr.x; py = ptr.y; } dessus = vide(e); bouge = e.pointerType === 'mouse'; }, { passive: true });
  addEventListener('click', e => { if (!actif || !vide(e) || ouvert || (e.detail === 0)) return; ptr.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); const o = toucher(); if (o) prendre(o); });
  function prendre(o) { const u = o.userData, fin = () => dispatchEvent(new CustomEvent('scene-choix', { detail: { type: u.type, id: u.id } })); bulle.hidden = true; survol = null; canvas.ownerDocument.documentElement.style.cursor = '';
    if (u.type !== 'bloc' || !vie() || fige) return fin(); ouvert = { o, t: performance.now(), fin }; reveiller(); }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); actif = false; dispatchEvent(new Event('scene-perdue')); });

  let cle = '';
  const api = {
    page(v, o = {}) {
      if (o.pause) { actif = false; page0 = null; bulle.hidden = true; return; }
      actif = true; const change = v !== page0; page0 = v; survol = null; bulle.hidden = true; document.documentElement.style.cursor = '';
      const k = v + '|' + (o.liste ? o.liste.map(s => s.id).join() : o.sujet ? o.sujet.id : ''), neuf = k !== cle; cle = k;
      const av = JSON.stringify(rect) + W + H; mesurer();
      if (neuf && o.liste) ranger(o.liste, o.liste.length > 10); if (neuf && o.sujet && v === 'sujet') montrer(o.sujet); cibles();
      poids(wg, Math.min(14, o.faux || 0), faux); poids(wd, Math.min(14, o.vrai || 0), vrai);
      cible = o.penche || 0;
      if (neuf || change || av !== JSON.stringify(rect) + W + H) { defil = 0; const n = viser(); if (!vue || !vie() || fige) { vue = n; vers = null; } else { de = vue; vers = n; t0 = performance.now(); duree = change ? 1500 : 700; } }
      reveiller();
    },
    appeler(n) { appel = n; reveiller(); }, saisir(n) { const g = codes.children.find(g => g.children[1].userData.id === n); if (g) prendre(g.children[1]); },
    arreter() { actif = false; }, info: () => ({ dpr, niveau, fige, tri: R.info.render.triangles, appels: R.info.render.calls, incl }), qualite() { fige = false; niveau = 9; spot.castShadow = true; dpr = 1; retailler(); reveiller(); }
  };
  faireCodes(); retailler(); dt0 = performance.now();
  if (document.fonts) Promise.all(['700 60px "Familjen Grotesk"', '600 40px Figtree'].map(f => document.fonts.load(f))).then(() => { faireCodes(); cibles(); if (etag.children.length || vedette.children.length) { cle = ''; dispatchEvent(new Event('scene-prete')); } reveiller(); }).catch(() => {});
  return api;
}

try { window.SCENE = creer(document.getElementById('scene')); dispatchEvent(new Event('scene-prete')); }
catch (e) { dispatchEvent(new Event('scene-perdue')); }
