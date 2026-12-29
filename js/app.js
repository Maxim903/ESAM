/* Application : navigation par #ancre, copies et résultats gardés dans le navigateur. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'prepa-ja-1', DUREE = 4 * 3600, JOURS = [0, 1, 3, 7, 14];
const EPREUVES = [[2, 2027, 0, 28], [3, 2027, 1, 19]];
const PAGES = [['accueil', 'Accueil'], ['sujets', 'Sujets'], ['methode', 'Méthode'], ['clauses', 'Clauses'], ['fiches', 'Fiches'], ['cartes', 'Cartes'], ['referentiel', 'Référentiel']];
const NIV = { A: 'Expertise', B: 'Maîtrise', C: 'Acquis', D: 'En cours', E: 'Non acquis' };
let S = { copies: {}, cartes: {}, clauses: {} }, tic = null, vu = false, filtre = 0, sauveOk = true, ratees = [];

const sauver = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); sauveOk = true; } catch { sauveOk = false; } };
const dire = m => { const t = $('#statut'); t.textContent = m; t.classList.add('on'); clearTimeout(dire.t); dire.t = setTimeout(() => t.classList.remove('on'), 2600); };
const jour = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const mots = t => (t.trim().match(/\S+/g) || []).length;
const hms = s => { const n = Math.max(0, Math.floor(Math.abs(s))), p = x => String(x).padStart(2, '0'); return `${Math.floor(n / 3600)}:${p(Math.floor(n / 60) % 60)}:${p(n % 60)}`; };
const texte = h => { const d = document.createElement('div'); d.innerHTML = h.replace(/<\/(li|p)>/g, '\n').replace(/<ul>/g, '\n').replace(/<li>/g, '- '); return d.textContent.trim(); };
const qs = s => s.parts.flatMap(p => p.qs);
const sujet = id => SUJETS.find(s => s.id === id);
const copie = id => S.copies[id] = S.copies[id] || { r: {}, sec: 0, etat: 'vide', ok: {} };
const lus = id => S.copies[id] || { r: {}, sec: 0, etat: 'vide', ok: {} };

/* Niveau A à E selon la part de critères présents dans la réponse. */
const niveau = x => x >= .85 ? 'A' : x >= .65 ? 'B' : x >= .5 ? 'C' : x >= .25 ? 'D' : 'E';
const comps = s => [...new Set(qs(s).map(q => q.c))];
function resultat(s, c) {
  const out = {};
  for (const k of comps(s)) {
    let n = 0, t = 0;
    for (const q of qs(s).filter(q => q.c === k)) { t += q.k.length; n += q.k.filter((_, i) => c.ok[q.id + '.' + i]).length; }
    out[k] = niveau(n / t);
  }
  return out;
}
function dernier(k) {
  const l = SUJETS.filter(s => comps(s).includes(k) && lus(s.id).etat === 'evalue').sort((a, b) => lus(b.id).date - lus(a.id).date);
  return l[0] ? resultat(l[0], lus(l[0].id))[k] : null;
}
const badge = n => n ? `<span class="niv ${'ABC'.includes(n) ? 'ok' : 'ko'}" title="${NIV[n]}">${n}</span>` : `<span class="niv" title="Pas encore évaluée">–</span>`;
const dues = () => CARTES.map((c, i) => i).filter(i => (!filtre || CARTES[i][0] === filtre) && (S.cartes[i]?.d ?? 0) <= jour()).sort((a, b) => ratees.indexOf(a) - ratees.indexOf(b));
const etat = s => { const c = lus(s.id), n = qs(s).filter(q => mots(c.r[q.id] || '')).length;
  return c.etat === 'vide' ? 'À faire' : c.etat === 'cours' ? `En cours : ${n} réponse${n > 1 ? 's' : ''} sur ${qs(s).length}` : c.etat === 'rendu' ? `Rendue, à évaluer` : `Évaluée : ${Object.values(resultat(s, c)).filter(x => 'ABC'.includes(x)).length} compétences sur ${comps(s).length} au niveau C ou plus`; };
const lien = s => { const e = lus(s.id).etat; return e === 'rendu' || e === 'evalue' ? [`#corrige-${s.id}`, 'Voir la correction'] : [`#sujet-${s.id}`, e === 'cours' ? 'Reprendre' : 'Composer']; };

const V = {};
V.accueil = () => {
  const j = EPREUVES.map(([b, y, m, d]) => ({ b, d: Math.floor(Date.UTC(y, m, d) / 864e5) - jour(), l: `${d} ${m ? 'février' : 'janvier'}, 9 h à 13 h` }));
  const bloc = (j.find(x => x.d >= 0) || j[1]).b;
  const encours = SUJETS.find(s => lus(s.id).etat === 'cours') || SUJETS.find(s => lus(s.id).etat === 'rendu');
  const next = encours || SUJETS.find(s => s.b === bloc && lus(s.id).etat === 'vide') || SUJETS.find(s => lus(s.id).etat === 'vide') || SUJETS[0];
  const [h, a] = lien(next), n = dues().length;
  return `<section class="hero"><div><h1>Quatre heures, un cas pratique, chaque compétence compte.</h1>
  <p class="lead">Des sujets construits comme les épreuves blanches, un corrigé point par point et votre niveau pour chaque compétence du titre RNCP40682.</p>
  <div class="row"><a class="btn jaune" href="${h}">${a} : ${esc(next.t.replace('Épreuve blanche ESAM : ', ''))}</a><a class="btn ghost" href="#cartes">${n ? `Réviser ${n} carte${n > 1 ? 's' : ''}` : 'Cartes à jour'}</a></div></div>
  <div class="copie" aria-label="Dates des épreuves">${j.map(x => `<p class="d"><b class="j">Bloc ${x.b}</b><mark>${x.d > 1 ? `dans ${x.d} jours` : x.d === 1 ? 'demain' : x.d === 0 ? "aujourd'hui" : 'passé'}</mark></p><p>${x.l}</p>`).join('')}<p>Blocs 1 et 4 : juillet 2027</p></div></section>
  <h2>Où vous en êtes</h2><p class="mut">Dernière auto-évaluation. Un bloc est validé quand toutes ses compétences atteignent au moins C.</p>
  <div class="deux">${[2, 3].map(b => `<div><h3>Bloc ${b}</h3>${Object.keys(COMP).filter(k => k[1] == b).map(k => `<div class="comp"><span>${COMP[k]}</span>${badge(dernier(k))}</div>`).join('')}</div>`).join('')}</div>
  <h2>Ce qui a changé récemment</h2><p class="mut">Des cours plus anciens peuvent donner l'état antérieur du droit.</p>
  <dl class="news">${NOUVEAU.map(([t, x]) => `<dt>${t}</dt><dd>${x}</dd>`).join('')}</dl>`;
};
V.sujets = () => `<h1>Sujets</h1><p class="lead">Même format que les épreuves blanches : cinq documents, quatre heures, cinq parties pour le bloc 2 et quatre pour le bloc 3.</p>
${[2, 3].map(b => `<h2>Bloc ${b} : ${BLOCS[b - 1].t.toLowerCase()}</h2>${SUJETS.filter(s => s.b === b).map(s => { const [h, a] = lien(s); return `<div class="sujet"><div><h3>${esc(s.t)}</h3><p>${s.sect}. ${s.op}.</p><p class="etat">${etat(s)}</p></div><div class="row"><a class="btn ${a === 'Composer' || a === 'Reprendre' ? 'go' : ''}" href="${h}">${a}</a></div></div>`; }).join('')}`).join('')}
<h2>Blocs 1 et 4</h2><p>Aucun sujet blanc n'est disponible dans le dossier pour ces blocs : aucun entraînement n'est proposé pour le moment. Les attendus sont résumés dans le <a href="#referentiel">référentiel</a>.</p>`;

V.sujet = s => {
  const c = lus(s.id);
  if (c.etat === 'vide') return `<div style="max-width:760px;padding-top:32px"><h1>${esc(s.t)}</h1><p class="lead">Bloc ${s.b}. ${s.op}. Cas pratique individuel, 4 heures.</p>${s.ctx}
  <h2>Avant de commencer</h2><ul><li>Vos réponses sont enregistrées au fur et à mesure dans ce navigateur, sur cet appareil.</li><li>Le chronomètre peut être mis en pause : le sujet peut se faire partie par partie.</li><li>Comptez 15 minutes de lecture et 5 minutes de relecture.</li></ul>
  <div class="row"><button class="go" data-a="debut">Commencer l'épreuve</button><button data-a="rendre">Lire le corrigé sans composer</button></div></div>`;
  let n = 0;
  return `<h1 style="padding-top:22px;font-size:1.7rem">${esc(s.t)}</h1><div class="barre"><span class="chrono" id="chrono" role="timer" aria-label="Temps restant"></span><button data-a="pause" id="pause"></button><button class="voir-docs" data-a="docs">Documents</button>
  <span class="parts">${s.parts.map((p, i) => `<a href="#partie${i + 1}" data-part="${i}" aria-label="Partie ${i + 1} : ${esc(p.t)}">${i + 1}</a>`).join('')}</span><span class="sp"></span><button class="go" data-a="fin">Rendre</button></div><div id="dlg"></div>
  <div class="epreuve"><aside class="docs" id="docs" aria-label="Contexte et documents"><button class="ferme go" data-a="docs">Revenir à ma copie</button><div class="tabs"><button data-doc="-1" aria-pressed="true">Contexte</button>${s.docs.map((d, i) => `<button data-doc="${i}" aria-pressed="false">${s.blanc ? 'Repères' : 'Document ' + (i + 1)}</button>`).join('')}</div><div id="doc"></div></aside>
  <div>${s.parts.map((p, i) => `<section id="partie${i + 1}"><div class="ptitre"><h2>Partie ${i + 1}. ${p.t}</h2><span class="temps">${p.qs.reduce((a, q) => a + q.m, 0)} min conseillées</span></div>${p.intro ? `<p>${p.intro}</p>` : ''}${p.qs.map((q, k) => `<div class="q"><div id="l${++n}">${p.qs.length > 1 && !s.blanc ? `<b>Question ${k + 1}.</b> ` : ''}${q.q}</div><textarea data-q="${q.id}" aria-labelledby="l${n}" spellcheck="true">${esc(c.r[q.id] || '')}</textarea><p class="pied"><span>${q.m} min</span><span data-m="${q.id}">${mots(c.r[q.id] || '')} mots</span></p></div>`).join('')}</section>`).join('')}
  <div class="row"><button class="go" data-a="fin">Rendre la copie</button><button data-a="copier">Copier ma copie</button></div></div></div>`;
};
V.corrige = s => {
  const c = lus(s.id), vide = !qs(s).some(q => mots(c.r[q.id] || ''));
  return `<h1>Correction : ${esc(s.t)}</h1><p class="lead">${vide ? 'Vous lisez le corrigé sans avoir composé.' : `Copie rendue en ${hms(c.sec)}. Cochez chaque point <b>réellement présent</b> dans votre réponse, règle et application comprises.`} Ce corrigé est une proposition : une autre analyse bien justifiée peut être acceptée.</p>
  <div class="bilan" id="bilan"></div>
  ${s.parts.map((p, i) => `<h2>Partie ${i + 1}. ${p.t}</h2>${p.intro ? `<p>${p.intro}</p>` : ''}${p.qs.map((q, k) => `<section class="q"><div>${p.qs.length > 1 && !s.blanc ? `<b>Question ${k + 1}.</b> ` : ''}${q.q}</div>${vide ? '' : `<h4>Votre réponse</h4><div class="rep" tabindex="0">${esc(c.r[q.id] || '') || '<span class="mut">Pas de réponse.</span>'}</div>`}
  <h4>Points attendus</h4>${q.k.map((x, j) => { const [a, b] = x.split(' | '); return `<label class="crit"><input type="checkbox" data-ok="${q.id}.${j}" ${c.ok[q.id + '.' + j] ? 'checked' : ''}><span><b>${a}</b><span>${b}</span></span></label>`; }).join('')}
  ${q.mod ? `<h4>Exemple de rédaction</h4><div class="mod"><p>${q.mod}</p></div>` : ''}${q.lib ? `<h4>Exemples de clauses</h4>${q.lib.map(l => { const m = CLAUSES.find(y => y.id === l); return `<details><summary>${m.t}</summary><div>${m.x}</div></details>`; }).join('')}` : ''}</section>`).join('')}`).join('')}
  <div class="row"><button class="go" data-a="evaluer">Enregistrer mon évaluation</button><button data-a="copier">Copier ma copie</button><button data-a="reset">Recommencer ce sujet</button></div><div id="dlg"></div>`;
};
V.methode = () => `<h1>Méthode</h1>${METHODE.map(([t, x]) => `<h2>${t}</h2><div style="max-width:76ch">${x}</div>`).join('')}
<h2>Répartition du temps</h2>${[2, 3].map(b => { const s = SUJETS.find(s => s.b === b); return `<div class="fiche"><h3>Bloc ${b}</h3><dl><dt>15 min</dt><dd>Lecture et plan</dd>${s.parts.map((p, i) => `<dt>${p.qs.reduce((a, q) => a + q.m, 0)} min</dt><dd>Partie ${i + 1} : ${p.t}</dd>`).join('')}<dt>5 min</dt><dd>Relecture</dd></dl></div><br>`; }).join('')}`;
V.clauses = () => `<h1>Atelier clauses</h1><p class="lead">La question 2 de la partie 1 du bloc 2 demande toujours de rédiger une clause. Écrivez d'abord, comparez ensuite.</p>
${CLAUSES.map(c => `<details id="c-${c.id}"><summary>${c.t}</summary><div><p><b>Quand la choisir :</b> ${c.w}</p><textarea data-cl="${c.id}" aria-label="Votre clause : ${c.t}">${esc(S.clauses[c.id] || '')}</textarea><h4>À vérifier</h4><ul>${c.v.map(v => `<li>${v}</li>`).join('')}</ul><details><summary>Voir un modèle</summary><div class="mod">${c.x}</div></details></div></details>`).join('')}`;
V.fiches = () => `<h1>Fiches</h1><p class="lead">Les règles qui reviennent dans les sujets, avec l'article à citer.</p>${[2, 3].map(b => `<h2>Bloc ${b}</h2>${FICHES.filter(f => f.b === b).map(f => `<details class="fiche"><summary>${f.t}</summary><div><dl>${f.l.map(([a, x]) => `<dt>${a}</dt><dd>${x}</dd>`).join('')}</dl></div></details>`).join('')}`).join('')}`;
V.cartes = () => {
  const l = dues(), i = l[0];
  const f = `<div class="tabs" role="group" aria-label="Bloc">${[[0, 'Tout'], [2, 'Bloc 2'], [3, 'Bloc 3']].map(([v, t]) => `<button data-f="${v}" aria-pressed="${filtre === v}">${t}</button>`).join('')}</div>`;
  if (i === undefined) { const p = Math.min(...CARTES.map((c, k) => [c, k]).filter(([c]) => !filtre || c[0] === filtre).map(([, k]) => S.cartes[k].d)) - jour();
    return `<h1>Cartes</h1>${f}<div class="carte"><p class="qq">Rien à réviser aujourd'hui.</p><p class="rr">Prochaines cartes dans ${p} jour${p > 1 ? 's' : ''}.</p></div>`; }
  return `<h1>Cartes</h1><p class="lead">Une carte sue revient plus tard (1, 3, 7 puis 14 jours) ; une carte ratée revient dans la séance.</p>${f}<p class="mut">${l.length} à réviser</p>
  <div class="carte"><p class="qq">${CARTES[i][1]}</p>${vu ? `<p class="rr">${CARTES[i][2]}</p>` : ''}</div>
  <div class="row">${vu ? `<button class="go" data-c="1">Je savais</button><button data-c="0">À revoir</button>` : `<button class="go" data-a="voir">Voir la réponse</button>`}</div>`;
};
V.referentiel = () => `<h1>Référentiel RNCP40682</h1><p class="lead">Juriste d'affaires, niveau 7. Quatre blocs de compétences.</p>
${BLOCS.map(b => `<h2>Bloc ${b.n} : ${b.t.toLowerCase()}</h2><p>${b.e}.<br><b>${b.d}</b></p>${[2, 3].includes(b.n) ? `<ul>${Object.keys(COMP).filter(k => k[1] == b.n).map(k => `<li>${COMP[k]}</li>`).join('')}</ul>` : ''}`).join('')}
<p class="mut">Les intitulés sont résumés et, pour le bloc 3, regroupés. Le document officiel fait foi.</p>
<h2>Bloc 1 : à préparer</h2><ul><li>Organiser une veille et la documentation juridique.</li><li>Conseiller la direction : qualification puis syllogisme.</li><li>Rédiger des notes claires sur les risques, accessibles à des non-juristes (<i>legal design</i>).</li><li>Concevoir des formations internes.</li></ul>
<h2>Bloc 4 : à préparer</h2><ul><li>Feuille de route et suivi de projet.</li><li>Communication, animation de réunions, médiation.</li><li>Recrutement, objectifs et climat social.</li><li>Contrôle interne et déontologie.</li></ul>
<h2>Règle de validation</h2><div class="fiche"><dl>${Object.entries(NIV).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div><p>Un bloc est validé si toutes ses compétences sont au moins au niveau C. Au-delà de 80 %, le jury décide.</p>
<p>Sur ce site, le niveau vient de la part des points attendus que vous cochez : A à partir de 85 %, B 65 %, C 50 %, D 25 %. Ce seuil est un repère d'entraînement, pas la grille du jury.</p>`;

/* --- rendu --- */
let cur = {};
function rendre() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'accueil';
  if (/^partie\d$/.test(h) || h === 'vue') return;
  const m = h.match(/^(sujet|corrige)-(.+)$/), s = m && sujet(m[2]);
  arreter();
  cur = s ? { v: m[1], s } : { v: V[h] && !['sujet', 'corrige'].includes(h) ? h : 'accueil' };
  if (cur.v !== 'cartes') vu = false;
  dessiner(); scrollTo({ top: 0, behavior: 'instant' });
}
function dessiner() {
  const el = $('#vue'), s = cur.s;
  el.className = cur.v === 'sujet' && lus(s.id).etat !== 'vide' ? 'large' : '';
  el.innerHTML = V[cur.v](s);
  $('#nav').innerHTML = PAGES.map(([p, t]) => `<a href="#${p}" ${p === (s ? 'sujets' : cur.v) ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  if (cur.v === 'sujet' && lus(s.id).etat !== 'vide') { doc(-1); temps(); puces(); }
  if (cur.v === 'corrige') bilan();
}
function doc(i) { const s = cur.s, d = s.docs[i];
  $('#doc').innerHTML = d ? `<h3>${s.blanc ? '' : `Document ${i + 1}. `}${d[0]}</h3>${d[1]}` : `<h3>Contexte professionnel</h3>${s.ctx}`;
  $$('[data-doc]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.doc === i)); $('#docs').scrollTop = 0; }
function temps() { const c = copie(cur.s.id), r = DUREE - c.sec, e = $('#chrono'); if (!e) return;
  e.textContent = (r < 0 ? '+' : '') + hms(r); e.classList.toggle('fin', r < 900); $('#pause').textContent = tic ? 'Pause' : c.sec ? 'Reprendre' : 'Démarrer'; }
function lancer() { if (tic) return; const c = copie(cur.s.id); let t = Date.now(), n = 0;
  tic = setInterval(() => { const x = Date.now(); c.sec += (x - t) / 1000; t = x; temps(); if (++n % 5 === 0) sauver(); }, 1000); temps(); }
function arreter() { clearInterval(tic); tic = null; sauver(); }
function puces() { const c = lus(cur.s.id); $$('[data-part]').forEach(a => a.classList.toggle('fait', cur.s.parts[a.dataset.part].qs.every(q => mots(c.r[q.id] || '')))); }
function bilan() { const s = cur.s, c = lus(s.id), r = resultat(s, c), ok = Object.values(r).every(x => 'ABC'.includes(x)), n = Object.keys(c.ok).filter(k => c.ok[k]).length;
  $('#bilan').innerHTML = `<h3>${n ? ok ? `Toutes les compétences du sujet sont au moins au niveau C` : `Compétences encore sous le niveau C : ${Object.values(r).filter(x => 'DE'.includes(x)).length}` : `Votre bilan se remplit quand vous cochez les points`}</h3>${Object.keys(r).map(k => `<div class="comp"><span>${COMP[k]}</span>${n ? badge(r[k]) : '<span class="niv">–</span>'}</div>`).join('')}`; }
const demander = (t, a, l) => { const d = $('#dlg'); d.innerHTML = `<div class="dlg" role="group" aria-label="Confirmation"><p>${t}</p><div class="row"><button class="go" data-a="${a}">${l}</button><button data-a="non">Annuler</button></div></div>`; d.scrollIntoView({ block: 'center' }); $('button', d).focus({ preventScroll: true }); };
async function copier() { const s = cur.s, c = lus(s.id);
  const t = `${s.t}\nBloc ${s.b}\n\n` + s.parts.map((p, i) => `PARTIE ${i + 1}. ${p.t}\n\n` + p.qs.map(q => `${texte(q.q)}\n\n${c.r[q.id] || '(sans réponse)'}`).join('\n\n')).join('\n\n');
  try { await navigator.clipboard.writeText(t); dire('Copie placée dans le presse-papiers'); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); dire(ok ? 'Copie placée dans le presse-papiers' : 'La copie a été bloquée par le navigateur'); } }

addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (b.id === 'skip') { e.preventDefault(); return $('#vue').focus(); }
  if (d.part) { e.preventDefault(); return $('#partie' + (+d.part + 1)).scrollIntoView(); }
  if (d.doc) return doc(+d.doc);
  if (d.f) { filtre = +d.f; vu = false; return dessiner(); }
  if (d.c) { const i = dues()[0], n = d.c === '1' ? Math.min((S.cartes[i]?.n || 0) + 1, 4) : 0; 
    if (n) S.cartes[i] = { n, d: jour() + JOURS[n] }; else { S.cartes[i] = { n: 0, d: jour() }; ratees = [...ratees.filter(x => x !== i), i]; }
    vu = false; sauver(); dessiner(); return $('[data-a=voir]')?.focus(); }
  const c = cur.s && d.a && copie(cur.s.id);
  switch (d.a) {
    case 'debut': c.etat = 'cours'; dessiner(); lancer(); scrollTo({ top: 0, behavior: 'instant' }); break;
    case 'pause': tic ? arreter() : lancer(); temps(); break;
    case 'docs': { const o = $('#docs').classList.toggle('ouvert'); document.body.style.overflow = o ? 'hidden' : ''; ($(o ? '.ferme' : '.voir-docs'))?.focus(); break; }
    case 'fin': { const v = qs(cur.s).filter(q => !mots(c.r[q.id] || '')).length; demander(v ? `Il reste ${v} question${v > 1 ? 's' : ''} sans réponse. Rendre la copie quand même ?` : 'Rendre la copie et passer à la correction ?', 'rendre', 'Rendre la copie'); break; }
    case 'rendre': arreter(); c.etat = c.etat === 'vide' ? 'vide' : 'rendu'; sauver(); location.hash = 'corrige-' + cur.s.id; break;
    case 'evaluer': if (!Object.values(c.ok).some(Boolean)) { dire('Cochez au moins un point avant d’enregistrer'); break; } c.etat = 'evalue'; c.date = Date.now(); sauver(); location.hash = 'accueil'; dire(sauveOk ? 'Évaluation enregistrée' : 'Enregistrement impossible dans ce navigateur'); break;
    case 'reset': demander('Vos réponses et votre évaluation sur ce sujet seront effacées. Copiez votre copie avant si vous voulez la garder.', 'effacer', 'Effacer et recommencer'); break;
    case 'effacer': delete S.copies[cur.s.id]; sauver(); location.hash = 'sujet-' + cur.s.id; break;
    case 'non': $('#dlg').innerHTML = ''; break;
    case 'copier': copier(); break;
    case 'voir': vu = true; dessiner(); $('[data-c]')?.focus(); break;
  }
});
addEventListener('input', e => { const d = e.target.dataset;
  if (d.q) { const c = copie(cur.s.id); c.r[d.q] = e.target.value; const n = mots(e.target.value); $(`[data-m="${d.q}"]`).textContent = `${n} mot${n > 1 ? 's' : ''}`; sauver(); puces(); if (!sauveOk) dire('Ce navigateur bloque l’enregistrement : copiez votre copie avant de quitter'); }
  if (d.cl) { S.clauses[d.cl] = e.target.value; sauver(); }
  if (d.ok) { copie(cur.s.id).ok[d.ok] = e.target.checked; sauver(); bilan(); } });
addEventListener('hashchange', () => { document.body.style.overflow = ''; rendre(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#docs')?.classList.contains('ouvert')) $('[data-a=docs]').click(); });
addEventListener('pagehide', sauver);

function start(d) {
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || 'null') || d.S || {}); } catch { S = Object.assign(S, d.S || {}); }
  rendre(); if (d.tic && cur.v === 'sujet') lancer();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, tic: !!tic }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
})();
