/* Application : navigation par #ancre, rien n'est conservé dans le navigateur (tout s'efface en quittant l'étape ou la page). */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Sujets des blocs : quatre heures. Cas des matières (b = 0) : une heure. */
const heures = s => s.b ? 4 : 1, matiere = id => MATIERES.find(m => m.id === id), lieu = s => s.b ? `Bloc ${s.b}` : matiere(s.m).t;
MATIERES.forEach(m => m.comp.forEach((t, i) => COMP[`x${m.id}c${i}`] = t));
/* Échéances à l'heure de Paris (h = heure connue ; sinon compte en jours seulement). */
const EPREUVES = [
  { b: 2, t: 'Bloc 2', d: '2027-01-28T09:00:00+01:00', l: '28 janvier 2027, 9 h à 13 h', h: 1, fin: 4 },
  { b: 3, t: 'Bloc 3', d: '2027-02-19T09:00:00+01:00', l: '19 février 2027, 9 h à 13 h', h: 1, fin: 4 },
  { b: 1, t: 'Blocs 1 et 4', d: '2027-07-05T00:00:00+02:00', l: '5 et 6 juillet 2027, à confirmer', fin: 48 },
  { b: 4, t: 'Soutenance', d: '2027-07-07T00:00:00+02:00', l: '7 juillet 2027', fin: 24 }];
const passe = e => Date.now() >= Date.parse(e.d) + e.fin * 36e5;
function reste(e) {
  const ms = Date.parse(e.d) - Date.now();
  if (passe(e)) return '<em>Terminé</em>';
  if (ms <= 0) return '<em>En cours</em>';
  const u = (n, x) => `<span><b>${n}</b> ${x}${n > 1 && x !== 'min' ? 's' : ''}</span>`;
  if (!e.h) return u(Math.ceil(ms / 864e5), 'jour');
  const m = Math.ceil(ms / 6e4);
  return u(Math.floor(m / 1440), 'jour') + u(Math.floor(m / 60) % 24, 'heure') + u(m % 60, 'min');
}
const majCompteurs = () => $$('[data-cpt]').forEach(x => { const h = reste(EPREUVES[x.dataset.cpt]); if (x.dataset.v !== h) { x.dataset.v = h; x.innerHTML = h; } });
const PAGES = [['accueil', 'Accueil'], ['cours', 'Cours'], ['sujets', 'Sujets'], ['qcm', 'QCM'], ['methode', 'Méthode'], ['clauses', 'Clauses'], ['fiches', 'Fiches'], ['cartes', 'Cartes'], ['pdf', 'PDF'], ['referentiel', 'Référentiel']];
const NIV = { A: 'Expertise', B: 'Maîtrise', C: 'Acquis', D: 'En cours', E: 'Non acquis' };
/* copies : épreuve ouverte ; bilans et notes : résultats de la visite, en mémoire seulement. */
const S = { et: 0, vers: '', mat: { s: 0, q: 0, a: 0 }, acquis: {}, copies: {}, bilans: {}, sues: [], clauses: {}, f: { b: 0, n: 0 }, run: null, notes: {} }; let tic = null, vu = false, filtre = 0, ratees = [];

const dire = m => { const t = $('#statut'); t.textContent = m; t.classList.add('on'); clearTimeout(dire.t); dire.t = setTimeout(() => t.classList.remove('on'), 2600); };
const mots = t => (t.trim().match(/\S+/g) || []).length;
const hms = s => { const n = Math.max(0, Math.floor(Math.abs(s))), p = x => String(x).padStart(2, '0'); return `${Math.floor(n / 3600)}:${p(Math.floor(n / 60) % 60)}:${p(n % 60)}`; };
const texte = h => { const d = document.createElement('div'); d.innerHTML = h.replace(/<\/(li|p)>/g, '\n').replace(/<ul>/g, '\n').replace(/<li>/g, '- '); return d.textContent.trim(); };
const qs = s => s.parts.flatMap(p => p.qs);
const sujet = id => [...SUJETS, ...SUJETSMAT].find(s => s.id === id);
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
  if (k[0] === 'x') return S.acquis[k];
  const l = SUJETS.filter(s => comps(s).includes(k) && S.bilans[s.id]).sort((a, b) => S.bilans[b.id].date - S.bilans[a.id].date);
  return l[0] ? resultat(l[0], S.bilans[l[0].id])[k] : null;
}
const badge = n => n ? `<span class="niv ${'ABC'.includes(n) ? 'ok' : 'ko'}" title="${NIV[n]}">${n}</span>` : `<span class="niv" title="Pas encore évaluée">–</span>`;
const dues = () => CARTES.map((c, i) => i).filter(i => (!filtre || CARTES[i][0] === filtre) && !S.sues.includes(i)).sort((a, b) => ratees.indexOf(a) - ratees.indexOf(b));
const etat = s => { const c = S.bilans[s.id], h = S.notes[cleQ(s)]; return [c && `Rédaction : ${n20(note(s, c))}`, h && `QCM : ${n20(h[h.length - 1].n)}`].filter(Boolean).join('. '); };

/* Note sur 20 : part des points cochés, pondérée par le temps conseillé de chaque question. */
const part = (q, c) => q.k.filter((_, i) => c.ok[q.id + '.' + i]).length / q.k.length;
const note = (s, c) => { const l = qs(s); return 20 * l.reduce((a, q) => a + q.m * part(q, c), 0) / l.reduce((a, q) => a + q.m, 0); };
const n20 = x => (Math.round(x * 2) / 2).toLocaleString('fr-FR') + '/20';
const avis = y => { const x = Math.round(y * 2) / 2; return x >= 16 ? 'Très solide' : x >= 13 ? 'Solide' : x >= 10 ? 'Acquis, à consolider' : x >= 7 ? 'Fragile' : 'À reprendre'; };
const pill = n => `<span class="pill n${n}">Niveau ${n}</span>`;
const chips = (nom, l, v, k) => `<div class="tabs" role="group" aria-label="${nom}">${l.map(([x, t]) => `<button data-${k}="${x}" aria-pressed="${v === x}">${t}</button>`).join('')}</div>`;
const BL = [[0, 'Tous les blocs'], [1, 'Bloc 1'], [2, 'Bloc 2'], [3, 'Bloc 3'], [4, 'Bloc 4']], NV = [[0, 'Tous les niveaux'], [1, 'Niveau 1'], [2, 'Niveau 2'], [3, 'Niveau 3']];
const syl = l => `<div class="syl">${l.map(([M, m, C], i) => { const n = l.length > 1 ? ' ' + (i + 1) : ''; return `<p><b>Majeure${n}</b>${M}</p><p><b>Mineure${n}</b>${m}</p><p class="${i < l.length - 1 ? 'lien' : ''}"><b>Conclusion${n}</b>${C}</p>`; }).join('')}</div>`;

/* Compétences d'une matière : dernier résultat obtenu, en QCM ou sur son cas. */
const compMat = m => m.comp.map((t, i) => `<div class="comp"><span>${t}</span>${badge(S.acquis[`x${m.id}c${i}`])}</div>`).join('');
const deuxBlocs = (k, a, b) => `<div class="duo" role="group" aria-label="Choisir un bloc">${[a, b].map(([t, x], i) => `<button data-duo="${k}${i}" aria-pressed="${S.mat[k] === i}"><b>${t}</b><span>${x}</span></button>`).join('')}</div>`;
const AN = [[0, 'Toutes les matières'], ['M2', 'Matières du M2'], ['M1', 'Matières du M1']], parAn = () => ['M2', 'M1'].filter(a => !S.mat.a || S.mat.a === a);

const V = {};
V.accueil = () => {
  const bloc = (EPREUVES.find(e => !passe(e)) || EPREUVES[1]).b;
  const next = SUJETS.find(s => s.b === bloc && !S.bilans[s.id]) || SUJETS[0], n = CARTES.length;
  return `<section class="hall"><div class="dire"><h1>Préparez votre certification de juriste d'affaires.</h1>
  <p>Tout pour réviser les quatre blocs du titre RNCP40682 : ${MATIERES.length} cours, ${SUJETS.length} sujets corrigés, dont douze examens blancs, et des QCM notés. Choisissez un bloc pour voir ses sujets.</p>
  <div class="row"><a class="btn jaune" href="#sujet-${next.id}">Composer : ${esc(next.t.replace('Épreuve blanche ESAM : ', ''))}</a><a class="btn ghost" href="#epreuve-${next.id}">Le faire en QCM</a><a class="btn ghost" href="#cours">Lire les cours</a><a class="btn ghost" href="#qcm">QCM par bloc et par matière</a><a class="btn ghost" href="#cartes">Réviser ${n} cartes</a></div>
  <div class="codes" role="group" aria-label="Ouvrir un bloc">${BLOCS.map(b => `<button class="b${b.n}" data-bl="${b.n}">Bloc ${b.n}</button>`).join('')}</div></div><div class="fen"></div></section>
  <div class="feuille"><div class="ech"><h2>Prochaines échéances</h2>${EPREUVES.map((e, i) => `<div class="ec e${i + 1}"><h3>${e.t}</h3><p>${e.l}</p><div class="cpt" role="timer" aria-label="Temps restant, ${e.t}" data-cpt="${i}"></div></div>`).join('')}</div>
  <h2>Vos résultats de cette visite</h2><p class="mut">Ils s'effacent quand vous fermez ou actualisez la page. Un bloc est validé quand toutes ses compétences atteignent au moins C.</p>
  <div>${BLOCS.map(b => { const k = Object.keys(COMP).filter(k => k[1] == b.n), ok = k.filter(x => 'ABC'.includes(dernier(x) || '-')).length;
    const no = SUJETS.filter(s => s.b === b.n && S.bilans[s.id]).map(s => note(s, S.bilans[s.id])), qn = Object.entries(S.notes).filter(([x]) => x[1] == b.n).map(([, l]) => l[l.length - 1].n);
    const moy = l => l.length ? n20(l.reduce((a, x) => a + x, 0) / l.length) : 'pas encore';
    return `<details><summary>Bloc ${b.n} : ${ok} compétence${ok > 1 ? 's' : ''} sur ${k.length} acquise${ok > 1 ? 's' : ''}</summary><div><p>Moyenne des sujets : <b>${moy(no)}</b>. Moyenne des QCM : <b>${moy(qn)}</b>.</p>${k.map(x => `<div class="comp"><span>${COMP[x]}</span>${badge(dernier(x))}</div>`).join('')}</div></details>`; }).join('')}
  ${(() => { const n = MATIERES.flatMap(m => m.comp.map((_, i) => S.acquis[`x${m.id}c${i}`])).filter(x => 'ABC'.includes(x || '-')).length; return `<details><summary>Matières : ${n} compétence${n > 1 ? 's' : ''} sur ${3 * MATIERES.length} acquise${n > 1 ? 's' : ''}</summary><div>${MATIERES.map(m => `<h4>${m.t}</h4>${compMat(m)}`).join('')}</div></details>`; })()}</div>
  <h2>Par où commencer ?</h2><p class="mut">Un parcours simple pour préparer un bloc, de la règle de droit à l'épreuve complète.</p>
  <ol class="parcours">${[['cours', 'Apprendre les règles', `Ouvrez les cours des matières du bloc et commencez par les règles à cinq étoiles.`, 'Lire les cours'],
    ['qcm', 'Vérifier ce que vous savez', `Dix questions par matière, puis des cas courts par bloc, avec une correction après chaque réponse.`, 'Faire un QCM'],
    ['methode', 'Revoir la méthode', `Comment lire un sujet, construire le raisonnement et rédiger pour votre lecteur.`, 'Voir la méthode'],
    ['sujets', 'Vous entraîner sur un sujet', `Commencez par un cas d'une heure, puis passez à une épreuve de quatre heures. Rédigez, ou répondez en QCM.`, 'Choisir un sujet'],
    ['pdf', 'Finir par un examen blanc', `Téléchargez un sujet complet, composez dans les conditions du jour J, puis comparez avec le corrigé.`, 'Télécharger les PDF'],
    ['cartes', 'Garder les règles en mémoire', `Quelques cartes par jour jusqu'à l'épreuve, avec les fiches pour retrouver l'article à citer.`, 'Réviser les cartes']].map(([h, a, x, l]) => `<li><div><h3>${a}</h3><p>${x}</p></div><a class="btn" href="#${h}">${l}</a></li>`).join('')}</ol></div>`;
};
const rang = s => s.ver ? 2 : s.eb ? 1 : 0;
const dense = s => `${s.docs.length} annexe${s.docs.length > 1 ? 's' : ''}, ${Math.round(mots(texte([s.ctx, ...s.docs.map(d => d.join(' '))].join(' '))) / 10) * 10} mots à lire. Matières : ${s.mat.join(', ').toLowerCase()}.`;
const choix = () => S.mat.s ? SUJETSMAT.filter(s => (!S.mat.a || matiere(s.m).an === S.mat.a) && (!S.f.n || s.niv === S.f.n)) : SUJETS.filter(s => (!S.f.b || s.b === S.f.b) && (!S.f.n || s.niv === S.f.n) && (!S.f.e || (S.f.e === 1 ? s.eb : s.ver))).sort((a, b) => a.b - b.b || rang(a) - rang(b) || a.niv - b.niv || (a.ver || 0) - (b.ver || 0));
const hasard = l => `<div class="row" style="margin-top:14px"><button class="go" data-a="hasard">Tirer un sujet au hasard</button><span class="mut">${l.length} sujet${l.length > 1 ? 's' : ''} dans cette sélection</span></div>`;
const voies = s => `<div class="row"><a class="btn go" href="#sujet-${s.id}" aria-label="Rédiger : ${esc(s.t)}">Rédiger</a><a class="btn" href="#epreuve-${s.id}" aria-label="Répondre en QCM : ${esc(s.t)}">Répondre en QCM</a></div>`;
V.sujets = () => { const l = choix(), tete = `<h1>Sujets</h1>${deuxBlocs('s', ['Sujets des certifs', `${SUJETS.length} sujets des blocs 1 à 4, quatre heures`], ['Sujets des matières', `${SUJETSMAT.length} cas, un par matière, une heure`])}`;
  if (S.mat.s) return `${tete}<p class="lead">Un cas court par matière du M1 et du M2, en trois temps&nbsp;: qualifier, raisonner, conseiller. Chaque temps évalue une compétence de la matière. Au choix, en rédaction ou en QCM.</p>
${chips('Année', AN, S.mat.a, 'fa')}${chips('Niveau de complexité', NV, S.f.n, 'fn')}${hasard(l)}
${parAn().map(a => { const z = l.filter(s => matiere(s.m).an === a); return z.length ? `<h2>Matières du ${a}</h2>${z.map(s => { const e = etat(s); return `<div class="sujet" id="s-${s.m}"><div>${pill(s.niv)}<h3>${matiere(s.m).t}</h3><p><b>${esc(s.t)}.</b> ${s.op}.</p><p><a href="#cours-${s.m}" aria-label="Cours : ${matiere(s.m).t}">Lire le cours</a></p>${e ? `<p class="etat"><b>${e}</b></p>` : ''}</div>${voies(s)}</div>`; }).join('')}` : ''; }).join('')}`;
  return `${tete}<p class="lead">Chaque sujet se traite de deux façons&nbsp;: la <b>rédaction</b>, en quatre heures comme le jour de l'épreuve, ou le <b>QCM</b>, qui suit la même épreuve question par question et vérifie votre raisonnement. Les deux donnent une note sur 20. Les <b>examens blancs complets</b> des blocs 2 et 3 reprennent la configuration de l'épreuve de l'école : mêmes parties, mêmes types d'annexes, mêmes consignes. Les <b>versions 1 à 8</b> gardent cette trame, de la moins dense à la plus dense, mêlent plusieurs matières et ajoutent une question transversale de raisonnement.</p>
${chips('Type de sujet', [[0, 'Tous les sujets'], [1, 'Examens blancs complets'], [2, 'Versions 1 à 8']], S.f.e || 0, 'fe')}${chips('Bloc', BL, S.f.b, 'fb')}${chips('Niveau de complexité', NV, S.f.n, 'fn')}
<dl class="news">${[1, 2, 3].filter(n => !S.f.n || S.f.n === n).map(n => `<dt>${pill(n)}</dt><dd>${NIVEAUX[n].d}</dd>`).join('')}</dl>
${hasard(l)}
${BLOCS.filter(b => l.some(s => s.b === b.n)).map(b => `<h2>Bloc ${b.n} : ${b.t.toLowerCase()}</h2>${[1, 4].includes(b.n) ? `<p class="mut">Le dossier ne contient pas de sujet blanc pour ce bloc. La structure est donc construite d'après le référentiel${b.n === 4 ? ', sous la forme d’un rapport d’analyse professionnelle,' : ''} et peut différer de l'épreuve réelle.</p>` : ''}${l.filter(s => s.b === b.n).map(s => { const e = etat(s); return `<div class="sujet"><div>${pill(s.niv)}<h3>${esc(s.t)}</h3><p>${s.sect}. ${s.op}.</p>${s.ver ? `<p class="etat">${dense(s)}</p>` : ''}<p class="etat">${s.diff}</p>${e ? `<p class="etat"><b>${e}</b></p>` : ''}</div>${voies(s)}</div>`; }).join('')}`).join('')}`; };

/* Articles à mobiliser, tirés du corrigé (data/lois.js) : dernière annexe de chaque sujet, à l'écran comme sur papier. */
const lois = s => articles(s).map(([c, l]) => `<h4>${c}</h4><dl class="lois">${l.map(([a, x, p]) => `<dt>${a}</dt><dd>${x} <span>${s.parts.length > 1 ? `Partie${p.length > 1 ? 's' : ''} ${p.join(', ').replace(/, (?=\d+$)/, ' et ')}` : ''}</span></dd>`).join('')}</dl>`).join('');
const NOTELOIS = "Résumés d'une ligne, dans l'ordre des codes : à vous de choisir l'article utile et de l'appliquer. Vérifiez le texte en vigueur sur Légifrance.";
/* Le sujet entier, sans onglet à ouvrir : contexte, questions, annexes, articles. Les boutons du haut ne font que défiler. */
const demandes = s => s.parts.map((p, i) => `<h4>Partie ${i + 1}. ${p.t}</h4>${p.intro ? `<p>${p.intro}</p>` : ''}${p.qs.map((q, k) => `<div class="dem">${p.qs.length > 1 && !s.blanc ? `<b>Question ${k + 1}.</b> ` : ''}${q.q}</div>`).join('')}`).join('');
const volet = (s, x) => { const z = [['Contexte', 'Contexte professionnel', s.ctx], ['Questions', 'Questions du sujet', demandes(s)], ...s.docs.map((d, i) => s.blanc ? ['Repères', d[0], d[1]] : [`Annexe ${i + 1}`, `Annexe ${i + 1}. ${d[0]}`, d[1]]), ['Articles de loi', 'Articles de loi à mobiliser', `<p class="mut">${NOTELOIS}</p>${lois(s)}`]];
  return `<aside class="docs" id="docs" aria-label="Le sujet complet"><button class="ferme go" data-a="docs">${x}</button><div class="tabs" role="group" aria-label="Aller à">${z.map((y, i) => `<button data-doc="${i}">${y[0]}</button>`).join('')}<button class="vers-rep" data-doc="-1">${s === S.run?.s ? 'Répondre au QCM' : 'Rédiger'}</button></div>${z.map((y, i) => `<section class="piece${i === 1 ? ' cle-q' : ''}" id="piece${i}" tabindex="-1"><h3>${y[1]}</h3>${y[2]}</section>`).join('')}</aside>`; };
V.sujet = s => {
  const c = lus(s.id);
  if (c.etat === 'vide') return `<div style="max-width:760px;padding-top:32px"><h1>${esc(s.t)}</h1><p class="lead">${pill(s.niv)} ${lieu(s)}. ${s.op}. ${s.b === 1 ? 'Étude de cas' : s.b === 4 ? 'Rapport d’analyse professionnelle' : 'Cas pratique'}, ${s.b ? '4 heures' : '1 heure'}.</p><p><b>${NIVEAUX[s.niv].t}.</b> ${s.ver ? '' : NIVEAUX[s.niv].d + ' '}${s.diff}</p>${s.ver ? `<p>${dense(s)}</p>` : ''}
  <h2>Comment voulez-vous répondre ?</h2><div class="voies"><div><h3>Par la rédaction</h3><p>${s.b ? "Quatre heures, comme le jour de l'épreuve." : 'Une heure, en trois questions.'} Vous rédigez, puis vous comparez votre copie au corrigé.</p><button class="go" data-a="debut">Commencer l'épreuve</button></div>
  <div><h3>Par le QCM</h3><p>${epreuve(s).length} questions sur le raisonnement à tenir, de la partie 1 à la partie ${s.parts.length}, avec les annexes et les articles de loi. Correction après chaque réponse.</p><a class="btn go" href="#epreuve-${s.id}">Répondre en QCM</a></div></div>
  <h2>Le contexte</h2>${s.ctx}
  <h2>Avant de rédiger</h2><ul><li><b>Rien n'est enregistré.</b> Si vous quittez l'épreuve, fermez ou actualisez la page, votre copie est effacée et l'épreuve repart de zéro.</li><li>Pour garder votre travail, utilisez « Copier ma copie » avant de partir.</li><li>Le chronomètre peut être mis en pause, sans quitter la page.</li><li>Vous vous attribuez les points du corrigé à la fin : la note sur 20 en découle.</li><li>${s.b ? 'Comptez 15 minutes de lecture et 5 minutes de relecture.' : 'Lisez le contexte et les annexes en 5 minutes, prises sur la première question.'}</li></ul>
  <div class="row"><button data-a="rendre">Lire le corrigé sans composer</button><button data-a="imprimer">Imprimer ou enregistrer en PDF</button></div></div>`;
  let n = 0;
  return `<h1 style="padding-top:22px;font-size:1.7rem">${esc(s.t)}</h1><div class="barre"><span class="chrono" id="chrono" role="timer" aria-label="Temps restant"></span><button data-a="pause" id="pause"></button><button class="voir-docs" data-a="docs">Sujet</button>
  <span class="parts">${s.parts.map((p, i) => `<a href="#partie${i + 1}" data-part="${i}" aria-label="Partie ${i + 1} : ${esc(p.t)}">${i + 1}</a>`).join('')}</span><span class="sp"></span><button class="go" data-a="fin">Rendre</button></div><div id="dlg"></div>
  <div class="epreuve">${volet(s, 'Revenir à ma copie')}
  <div id="reponses" tabindex="-1">${s.parts.map((p, i) => `<section id="partie${i + 1}"><div class="ptitre"><h2>Partie ${i + 1}. ${p.t}</h2><span class="temps">${p.qs.reduce((a, q) => a + q.m, 0)} min conseillées</span></div>${p.intro ? `<p>${p.intro}</p>` : ''}${p.qs.map((q, k) => `<div class="q"><div id="l${++n}">${p.qs.length > 1 && !s.blanc ? `<b>Question ${k + 1}.</b> ` : ''}${q.q}</div><textarea data-q="${q.id}" aria-labelledby="l${n}" spellcheck="true">${esc(c.r[q.id] || '')}</textarea><p class="pied"><span>${q.m} min</span><span data-m="${q.id}">${mots(c.r[q.id] || '')} mots</span></p></div>`).join('')}</section>`).join('')}
  <div class="row"><button class="go" data-a="fin">Rendre la copie</button><button data-a="copier">Copier ma copie</button><button data-a="imprimer">Imprimer ou enregistrer en PDF</button></div></div></div>`;
};
/* Sujets et corrigés sur papier : même présentation pour l'impression et pour les PDF de la page « PDF ». */
const typo = h => h.replace(/ ([;:?!»€%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3})/g, '$1\u00a0');
const tete = (s, c) => `<header class="tete"><span class="num"><small>${s.b ? 'Bloc' : 'Matière'}</small>${s.b || matiere(s.m).an}</span><div><p>${s.b ? BLOCS[s.b - 1].t : matiere(s.m).t}</p><h1>${esc(s.t)}</h1></div><img src="img/logo.svg" alt=""></header>
<ul class="cle"><li><b>${c ? 'Proposition de corrigé' : s.b === 4 ? 'Rapport d’analyse' : s.b === 1 ? 'Étude de cas' : 'Cas pratique individuel'}</b></li><li>Durée : ${s.b ? '4 heures' : '1 heure'}</li><li>${s.parts.length} parties</li>${s.blanc ? '' : `<li>${s.docs.length} annexe${s.docs.length > 1 ? 's' : ''}</li>`}</ul>`;
const ptit = (p, i) => `<h2 class="pt"><span>Partie ${i + 1}</span>${p.t}</h2>`;
const enonce = (s, p, q, k) => `${p.qs.length > 1 && !s.blanc ? `<b class="qn">Question ${k + 1}.</b> ` : ''}${q.q}`;
const papier = s => `<article class="papier b-${s.b}" id="p-${s.id}">${tete(s)}<section class="ctx">${s.ctx}</section>
${s.parts.map((p, i) => ptit(p, i) + (p.intro ? `<p>${p.intro}</p>` : '') + p.qs.map((q, k) => `<div class="qp">${enonce(s, p, q, k)}</div>`).join('')).join('')}
<h2 class="pt docu"><span>${s.blanc ? 'Repères' : 'Annexes'}</span></h2>${s.docs.map((d, i) => `<section class="dc"><h3>${s.blanc ? '' : `<span>Annexe ${i + 1}</span>`}${d[0]}</h3>${d[1]}</section>`).join('')}
<h2 class="pt docu"><span>Articles de loi à mobiliser</span></h2><p class="avis">${NOTELOIS}</p>${lois(s)}</article>`;
const point = x => { const [a, b] = x.split(' | '); return `<div class="cr"><i></i><b>${a}</b><span>${b}</span></div>`; };
const corrige = s => `<article class="papier b-${s.b}" id="p-${s.id}">${tete(s, 1)}${s.mat ? `<p><b>Matières :</b> ${s.mat.join(', ').toLowerCase()}.</p>` : ''}<p class="avis">Corrigé non officiel : une autre analyse bien justifiée peut être acceptée. Faites valider les points délicats par vos enseignants. Cochez les cases des points présents dans votre copie.</p>
${s.syl && [2, 3].includes(s.b) ? `<h2 class="pt"><span>À retenir</span>Le raisonnement clé du sujet</h2><div class="sansc">${etapes(s.syl).map(point).join('')}</div>` : ''}
${s.parts.map((p, i) => ptit(p, i) + p.qs.map((q, k) => `<div class="qp enonce">${enonce(s, p, q, k)} <em>${q.m} min</em></div>${q.k.map(point).join('')}${q.mod ? `<h4>Exemple de rédaction</h4><div class="modele">${q.mod}</div>` : ''}${q.lib ? `<h4>Exemples de clauses</h4>${q.lib.map(l => { const m = CLAUSES.find(y => y.id === l); return `<div class="modele"><h5>${m.t}</h5>${m.x}</div>`; }).join('')}` : ''}`).join('')).join('')}</article>`;
/* Couverture des recueils : un livre par sujet, comme sur l'étagère du site. */
const couverture = (l, c, t) => `<section class="couv b-${l[0].b}"><p class="site"><img src="img/logo.svg" alt="">Prépa Certif Esam</p><h1>${t}</h1><p class="sous">${c ? 'Corrigés' : 'Sujets'}</p><p class="bl">Bloc ${l[0].b} : ${BLOCS[l[0].b - 1].t.toLowerCase()}</p>
<div class="rayon">${l.map((s, i) => { const m = s.t.match(/^(.*?) : (.*)$/); return `<a href="#p-${s.id}" style="height:${[118, 126, 121, 130][i % 4]}mm"><span>${m[2]}</span><b>${s.ver || s.t.match(/\d+/)[0]}</b></a>`; }).join('')}</div><p class="bas">${c ? 'Propositions de corrigé, à faire valider par vos enseignants.' : 'Quatre heures par sujet. Touchez un livre pour ouvrir le sujet.'}<br>Entraînement non officiel au titre RNCP40682, faits et sociétés fictifs.</p></section>`;
/* Cours sur papier : mêmes données que l'onglet Cours ; les liens ramènent au site. */
const SITE = 'https://esam-kappa.vercel.app/', enligne = h => h.replace(/href="#/g, `href="${SITE}#`);
const papierCours = m => { const c = COURS[m.id]; return enligne(`<article class="papier b-0 pcours" id="p-${m.id}"><header class="tete"><span class="num"><small>Cours</small>${m.an}</span><div><p>Matière du ${m.an}</p><h1>${m.t}</h1></div><img src="img/logo.svg" alt=""></header>
<ul class="cle"><li><b>Synthèse de révision</b></li><li>${regles(m).length} règles, dont ${regles(m).filter(r => r.n === 5).length} à cinq étoiles</li><li>★★★★★ indispensable, ★ pour aller plus loin</li></ul>
<h2 class="pt"><span>Résumé</span>L'essentiel en cinq règles</h2><ol class="ess">${c.r.map(x => `<li>${x}</li>`).join('')}</ol>
<h2 class="pt"><span>Plan</span>Plan du cours</h2><ol class="ppl">${c.p.map(p => `<li><b>${p.t}</b> : ${p.r.map(r => r.t).join(', ')}</li>`).join('')}</ol>
${c.p.map((p, i) => `<h2 class="pt"><span>${i + 1}</span>${p.t}</h2>${p.r.map(r => `<div class="pr">${etoiles(r.n)}<div><h3>${r.t}</h3><p>${r.x}</p><p class="txt">${r.a}</p></div></div>`).join('')}`).join('')}
<h2 class="pt"><span>Liens</span>Résoudre un cas qui mêle plusieurs matières</h2>${c.l.map(l => `<div class="pr"><b>${l.regle}</b><div><h3>${matiere(l.vers).t}</h3><p>${l.pb}</p><p>S'entraîner : ${l.s.map(x => lienSujet(sujet(x))).join(' ; ')}</p></div></div>`).join('')}
<h2 class="pt"><span>Épreuves</span>Où cette matière sert</h2><ul>${sertA(m).map(([b, l]) => `<li><b>Bloc ${b.n} :</b> ${l.join(', ')}</li>`).join('')}</ul>
<p class="avis">Synthèse rédigée pour le site : elle ne remplace pas le cours de vos enseignants. Contrôlez les textes en vigueur sur Légifrance. <a href="#cours-${m.id}">Ouvrir ce cours sur le site</a>.</p></article>`); };
const couvCours = (l, an) => `<section class="couv b-0"><p class="site"><img src="img/logo.svg" alt="">Prépa Certif Esam</p><h1>Les cours du ${an}</h1><p class="sous">${l.length} matières</p><p class="bl">Règles essentielles, notées de une à cinq étoiles</p>
<div class="rayon${l.length > 10 ? ' serre' : ''}">${l.map((m, i) => `<a class="b-${i % 5}" href="#p-${m.id}" style="height:${[118, 126, 121, 130][i % 4]}mm"><span>${m.t}</span><b>${i + 1}</b></a>`).join('')}</div><p class="bas">Touchez un livre pour ouvrir le cours.<br>Synthèses non officielles pour préparer le titre RNCP40682 ; elles ne remplacent pas les cours de vos enseignants.</p></section>`;
window.PAPIERCOURS = (l, an) => { $('#imp').innerHTML = typo((an ? couvCours(l, an) : '') + l.map(papierCours).join('')); document.body.classList.add('imprime'); };
window.PAPIER = (l, c, t) => { $('#imp').innerHTML = (t ? couverture(l, c, t) : '') + typo(l.map(c ? corrige : papier).join('')); document.body.classList.add('imprime'); };
const imprimer = c => { const t = document.title; PAPIER([cur.s], c); document.title = `${cur.s.t.replace(' :', ',')}${c ? ', corrigé' : ''}`; addEventListener('afterprint', () => { document.title = t; }, { once: true }); Promise.allSettled($$('#imp img').map(i => i.decode())).then(() => print()); };
V.pdf = () => `<h1>PDF à télécharger</h1><p class="lead">Les cours des 23 matières et les épreuves complètes des blocs 2 et 3. Chaque recueil s'ouvre sur une étagère : touchez un livre pour y aller.</p>
<h2>Cours</h2>${['M2', 'M1'].map(a => { const l = MATIERES.filter(m => m.an === a); return `<div class="sujet"><div><h3>Les cours du ${a}</h3><p>${l.length} matières : résumé, plan, règles notées de une à cinq étoiles, liens entre matières.</p></div><div class="row">${pdfCours(a.toLowerCase(), 'Télécharger le recueil', 'go', `Télécharger les cours du ${a}`)}</div></div><details class="fin"><summary>Une seule matière du ${a}</summary><div><ul>${l.map(m => `<li><a href="pdf/cours-${m.id}.pdf" download>${m.t}</a></li>`).join('')}</ul></div></details>`; }).join('')}
${[2, 3].map(b => `<h2>Bloc ${b} : ${BLOCS[b - 1].t.toLowerCase()}</h2>${[['examens-blancs', 'Six examens blancs complets', 'La configuration de l’épreuve de l’école.'], ['versions', 'Huit versions, de la moins dense à la plus dense', 'Plusieurs matières par sujet et une question transversale de raisonnement.']].map(([k, t, x]) => `<div class="sujet"><div><h3>${t}</h3><p>${x}</p></div><div class="row"><a class="btn go" href="pdf/bloc-${b}-${k}-sujets.pdf" download>Télécharger les sujets</a><a class="btn" href="pdf/bloc-${b}-${k}-corriges.pdf" download>Télécharger les corrigés</a></div></div>`).join('')}`).join('')}
<h2>Un seul sujet</h2><p>Sur la page de chaque sujet, blocs et matières, le bouton « Imprimer ou enregistrer en PDF » donne la même présentation. Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF ».</p>`;
V.corrige = s => {
  const c = lus(s.id), vide = !qs(s).some(q => mots(c.r[q.id] || ''));
  return `<h1>Correction : ${esc(s.t)}</h1><p class="lead">${vide ? 'Vous lisez le corrigé sans avoir composé.' : `Copie rendue en ${hms(c.sec)}. Cochez chaque point <b>réellement présent</b> dans votre réponse, règle et application comprises.`} Ce corrigé est une proposition : une autre analyse bien justifiée peut être acceptée.</p>
  ${pill(s.niv)}<div class="bilan" id="bilan"></div>${s.syl && [2, 3].includes(s.b) ? `<h2>Le raisonnement clé du sujet</h2><p>${s.syl.length > 1 ? 'Syllogismes imbriqués : chaque conclusion sert à la mineure suivante.' : 'Syllogisme simple.'}</p>${syl(s.syl)}` : ''}
  ${s.parts.map((p, i) => `<h2>Partie ${i + 1}. ${p.t}</h2>${p.intro ? `<p>${p.intro}</p>` : ''}${p.qs.map((q, k) => `<section class="q"><div>${p.qs.length > 1 && !s.blanc ? `<b>Question ${k + 1}.</b> ` : ''}${q.q}</div>${vide ? '' : `<h4>Votre réponse</h4><div class="rep" tabindex="0">${esc(c.r[q.id] || '') || '<span class="mut">Pas de réponse.</span>'}</div>`}
  <h4>Points attendus</h4>${q.k.map((x, j) => { const [a, b] = x.split(' | '); return `<label class="crit"><input type="checkbox" data-ok="${q.id}.${j}" ${c.ok[q.id + '.' + j] ? 'checked' : ''}><span><b>${a}</b><span>${b}</span></span></label>`; }).join('')}
  ${q.mod ? `<h4>Exemple de rédaction</h4><div class="mod"><p>${q.mod}</p></div>` : ''}${q.lib ? `<h4>Exemples de clauses</h4>${q.lib.map(l => { const m = CLAUSES.find(y => y.id === l); return `<details><summary>${m.t}</summary><div>${m.x}</div></details>`; }).join('')}` : ''}</section>`).join('')}`).join('')}
  <h2>Votre note</h2><div class="bilan" id="note"></div><div class="row"><button class="go" data-a="evaluer">Valider mon évaluation</button><button data-a="copier">Copier ma copie</button><button data-a="imprimercorrige">Imprimer ou enregistrer le corrigé en PDF</button><button data-a="reset">Recommencer ce sujet</button></div><div id="dlg"></div>${(l => l.length ? `<h2>Cours à revoir pour ce sujet</h2><ul>${l.map(m => `<li>${lienCours(m)}</li>`).join('')}</ul>` : '')(coursDe(s))}`;
};
V.methode = () => `<h1>Méthode</h1>${METHODE.map(([t, x]) => `<h2>${t}</h2><div style="max-width:76ch">${x}</div>`).join('')}
<h2>Répartition du temps</h2>${[1, 2, 3, 4].map(b => { const s = SUJETS.find(s => s.b === b); return `<div class="fiche"><h3>Bloc ${b}</h3><dl><dt>15 min</dt><dd>Lecture et plan</dd>${s.parts.map((p, i) => `<dt>${p.qs.reduce((a, q) => a + q.m, 0)} min</dt><dd>Partie ${i + 1} : ${p.t}</dd>`).join('')}<dt>5 min</dt><dd>Relecture</dd></dl></div><br>`; }).join('')}`;
V.clauses = () => `<h1>Atelier clauses</h1><p class="lead">La question 2 de la partie 1 du bloc 2 demande toujours de rédiger une clause. Écrivez d'abord, comparez ensuite.</p>
${CLAUSES.map(c => `<details id="c-${c.id}"><summary>${c.t}</summary><div><p><b>Quand la choisir :</b> ${c.w}</p><textarea data-cl="${c.id}" aria-label="Votre clause : ${c.t}">${esc(S.clauses[c.id] || '')}</textarea><h4>À vérifier</h4><ul>${c.v.map(v => `<li>${v}</li>`).join('')}</ul><details><summary>Voir un modèle</summary><div class="mod">${c.x}</div></details></div></details>`).join('')}`;
V.fiches = () => `<h1>Fiches</h1><p class="lead">Les règles qui reviennent dans les sujets, avec l'article à citer.</p>${[1, 2, 3, 4].map(b => `<h2>Bloc ${b}</h2>${FICHES.filter(f => f.b === b).map(f => `<details class="fiche"><summary>${f.t}</summary><div><dl>${f.l.map(([a, x]) => `<dt>${a}</dt><dd>${x}</dd>`).join('')}</dl></div></details>`).join('')}`).join('')}`;
V.cartes = () => {
  const l = dues(), i = l[0];
  const f = `<div class="tabs" role="group" aria-label="Bloc">${[[0, 'Tout'], [1, 'Bloc 1'], [2, 'Bloc 2'], [3, 'Bloc 3'], [4, 'Bloc 4']].map(([v, t]) => `<button data-f="${v}" aria-pressed="${filtre === v}">${t}</button>`).join('')}</div>`;
  if (i === undefined) return `<h1>Cartes</h1>${f}<div class="carte"><p class="qq">Séance terminée.</p><p class="rr">Vous savez toutes les cartes de cette sélection.</p></div><div class="row"><button class="go" data-a="cartes">Recommencer la séance</button></div>`;
  return `<h1>Cartes</h1><p class="lead">Une carte sue sort de la séance ; une carte ratée revient à la fin. Chaque visite de cette page commence une nouvelle séance.</p>${f}<p class="mut">${l.length} à réviser</p>
  <div class="carte${vu ? ' tourne' : ''}"><p class="qq">${CARTES[i][1]}</p>${vu ? `<p class="rr">${CARTES[i][2]}</p>` : ''}</div>
  <div class="row">${vu ? `<button class="go" data-c="1">Je savais</button><button data-c="0">À revoir</button>` : `<button class="go" data-a="voir">Voir la réponse</button>`}</div>`;
};
V.referentiel = () => `<h1>Référentiel RNCP40682</h1><p class="lead">Juriste d'affaires, niveau 7. Quatre blocs de compétences.</p>
${BLOCS.map(b => `<h2>Bloc ${b.n} : ${b.t.toLowerCase()}</h2><p>${b.e}.<br><b>${b.d}</b></p><ul>${Object.keys(COMP).filter(k => k[1] == b.n).map(k => `<li>${COMP[k]}</li>`).join('')}</ul>`).join('')}
<p class="mut">Les intitulés sont résumés et, pour le bloc 3, regroupés. Le document officiel fait foi.</p>
<h2>Règle de validation</h2><div class="fiche"><dl>${Object.entries(NIV).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div><p>Un bloc est validé si toutes ses compétences sont au moins au niveau C. Au-delà de 80 %, le jury décide.</p>
<p>Sur ce site, le niveau vient de la part des points attendus que vous cochez : A à partir de 85 %, B 65 %, C 50 %, D 25 %. La note sur 20 additionne ces points, pondérés par le temps conseillé. Ce calcul est un repère d'entraînement, pas la grille du jury.</p>`;

/* --- QCM --- */
const melange = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const cas = id => QCM.find(c => c.id === id);
const items = r => r.liste || r.cas.flatMap(id => cas(id).qs.map((q, i) => ({ c: cas(id), q, i })));
const sol = q => q[2].map((_, i) => i).slice(0, q[0] === 'O' ? undefined : q[4] || 1);
const juste = (q, a) => { const s = sol(q); return q[0] === 'O' ? s.every((x, i) => a[i] === x) : a.length === s.length && s.every(x => a.includes(x)); };
const brasser = q => { const m = melange(q[2].map((_, i) => i)); if (q[0] === 'O' && m.every((x, i) => x === i)) m.push(m.shift()); return m; };
/* QCM d'un sujet : les questions écrites pour lui, dans l'ordre de l'épreuve ; à défaut, une question de méthode sur la même consigne ;
   puis son raisonnement clé à remettre en ordre. */
const cleQ = s => `e${s.b}-${s.id}`;
const OUORDRE = { 0: 'q2', 1: 'p1q2', 2: 'p1q1', 3: 'p1q1', 4: 'p4q2' };
function epreuve(s) {
  const n = SUJETS.filter(x => x.b === s.b).indexOf(s), tronc = TRONC[s.b] || {}, l = [];
  s.parts.forEach((p, i) => p.qs.forEach((q, k) => {
    const v = (tronc[q.id] || []).filter(x => !x[5] || (q.lib || []).includes(x[5])), z = EPREUVE[s.id].filter(x => x[0] === q.id).map(x => x.slice(1));
    if (!z.length && v.length) z.push(v[n % v.length]);
    if (s.syl && q.id === OUORDRE[s.b]) z.push(['O', s.syl.length > 1 ? 'Remettez le raisonnement clé du sujet dans l’ordre.' : 'Remettez le syllogisme du sujet dans l’ordre.', (s.syl.length > 2 ? s.syl.flatMap(([M, , C]) => [M, C]) : s.syl.flat()).map(texte),
      s.syl.length > 1 ? 'La règle, puis les faits, puis la conclusion. Chaque conclusion sert ensuite au raisonnement suivant.' : 'La majeure donne la règle, la mineure y rapporte les faits, la conclusion répond au problème.']);
    z.forEach(x => l.push({ s, p: i, k, e: q, q: x }));
  }));
  return l;
}
const lancerEpreuve = s => { const liste = epreuve(s); S.run = { cle: cleQ(s), s, liste, i: 0, rep: [], sel: [], ok: false, mel: liste.map(x => brasser(x.q)) }; };
/* Note sur 20 : une question vaut un point ; dans une épreuve, chaque consigne garde son poids, celui du temps conseillé. */
function noteRun(r, l = items(r)) {
  if (!r.s) return 20 * r.rep.filter(Boolean).length / l.length;
  const g = {}; l.forEach((x, i) => { const y = g[x.e.id] = g[x.e.id] || { m: x.e.m, n: 0, t: 0 }; y.t++; if (r.rep[i]) y.n++; });
  const v = Object.values(g); return 20 * v.reduce((a, y) => a + y.m * y.n / y.t, 0) / v.reduce((a, y) => a + y.m, 0);
}
function lancerQcm(cle, l) { S.run = { cle, cas: l.map(c => c.id), i: 0, rep: [], sel: [], ok: false, mel: l.flatMap(c => c.qs.map(brasser)) }; location.hash = 'qcm-serie'; }
/* Série d'une matière : ses dix questions, compétence par compétence. */
function lancerMat(m) { const liste = m.qs.map(q => ({ m, k: q[0], q: q.slice(1) })); S.run = { cle: 'mq-' + m.id, m, liste, i: 0, rep: [], sel: [], ok: false, mel: liste.map(x => brasser(x.q)) }; location.hash = 'qcm-serie'; }
/* À la fin d'un QCM de matière ou d'un cas de matière en QCM : niveau de chaque compétence. */
function acquerir(r) { const m = r.m || r.s && !r.s.b && matiere(r.s.m); if (!m) return; const g = {};
  r.liste.forEach((x, i) => { const k = r.m ? `x${m.id}c${x.k}` : x.e.c, y = g[k] = g[k] || [0, 0]; y[1]++; if (r.rep[i]) y[0]++; });
  for (const k in g) S.acquis[k] = niveau(g[k][0] / g[k][1]); }
const titreSerie = k => k.startsWith('mq-') ? matiere(k.slice(3)).t : k.endsWith('x') ? `Bloc ${k[1]}, cas au hasard` : `Bloc ${k[1]}, ${NIVEAUX[k[3]].t.toLowerCase()}`;
V.qcm = () => { const nq = QCM.reduce((a, c) => a + c.qs.length, 0), tete = `<h1>QCM</h1>${deuxBlocs('q', ['QCM des certifs', `${nq} questions sur les blocs 1 à 4`], ['QCM des matières', `${MATIERES.length} matières, dix questions chacune`])}`;
  return S.mat.q ? `${tete}<p class="lead">Dix questions par matière du M1 et du M2, réparties sur trois compétences. À la fin, vous voyez votre note et votre niveau dans chaque compétence, de A à E ; une compétence est acquise à partir de C.</p>
${chips('Année', AN, S.mat.a, 'fa')}
${parAn().map(a => `<h2>Matières du ${a}</h2>${MATIERES.filter(m => m.an === a).map(m => { const h = S.notes['mq-' + m.id]; return `<div class="sujet mat" id="q-${m.id}"><div><h3>${m.t}</h3>${compMat(m)}<p class="etat">${h ? `Dernière note : <b>${n20(h[h.length - 1].n)}</b>, meilleure : ${n20(Math.max(...h.map(x => x.n)))}` : 'Dix questions, pas encore faites'}</p></div><div class="row"><button class="go" data-mq="${m.id}" aria-label="${h ? 'Refaire' : 'Commencer'} le QCM : ${m.t}">${h ? 'Refaire' : 'Commencer'}</button><a class="btn" href="#sujet-m-${m.id}" aria-label="Cas d'une heure : ${m.t}">Cas d'une heure</a><a class="btn" href="#cours-${m.id}" aria-label="Cours : ${m.t}">Cours</a></div></div>`; }).join('')}`).join('')}` : `${tete}<p class="lead">Des cas courts, traités dans l'ordre du raisonnement : qualifier, poser le problème, trouver la règle, appliquer, conclure, décider. La correction s'affiche après chaque réponse, la note à la fin. Pour un QCM sur une épreuve entière, <a href="#sujets">choisissez un sujet</a>.</p>
${BLOCS.map(b => `<h2>Bloc ${b.n} : ${b.t.toLowerCase()}</h2>${[1, 2, 3].map(n => { const l = QCM.filter(c => c.b === b.n && c.niv === n), h = S.notes[`b${b.n}n${n}`]; return `<div class="sujet"><div>${pill(n)}<h3>${l.map(c => c.t).join(' ; ')}</h3><p class="etat">${l.reduce((a, c) => a + c.qs.length, 0)} questions. ${h ? `Dernière note : <b>${n20(h[h.length - 1].n)}</b>, meilleure : ${n20(Math.max(...h.map(x => x.n)))}` : 'Pas encore faite'}</p></div><button data-serie="b${b.n}n${n}">${h ? 'Refaire' : 'Commencer'}</button></div>`; }).join('')}<div class="row"><button data-serie="b${b.n}x">Deux cas au hasard, tous niveaux</button></div>`).join('')}`; };
function poser(r, l) {
  const { q } = l[r.i], [ref, enonce, opts, exp, nb = 1] = q, ord = ref === 'O', bon = r.ok && juste(q, r.sel);
  return `<h2 id="enonce">${enonce}</h2><p class="mut">${ord ? 'Touchez les étapes dans le bon ordre. Touchez-en une à nouveau pour la retirer.' : nb > 1 ? `${nb} réponses attendues.` : 'Une seule réponse.'}</p>
  <div class="opts" role="group" aria-labelledby="enonce">${r.mel[r.i].map(x => { const p = r.sel.indexOf(x), s = sol(q), cl = !r.ok ? '' : ord ? (r.sel[x] === x ? 'vrai' : 'faux') : s.includes(x) ? 'vrai' : p >= 0 ? 'faux' : '';
    return `<button data-o="${x}" class="${cl}" aria-pressed="${p >= 0}" ${r.ok ? 'disabled' : ''}><b>${ord ? (r.ok ? x + 1 : p >= 0 ? p + 1 : '') : p >= 0 ? '✓' : ''}</b><span>${opts[x]}${r.ok && ord && r.sel[x] !== x ? ` <i>(vous : ${r.sel.indexOf(x) + 1})</i>` : ''}${r.ok && !ord && s.includes(x) ? ' <i>(bonne réponse)</i>' : ''}</span></button>`; }).join('')}</div>
  ${r.ok ? `<div class="exp" role="status"><b>${bon ? 'Juste.' : 'À revoir.'}</b> ${exp}</div><button class="go" data-a="suite">${r.i + 1 < l.length ? 'Question suivante' : 'Voir ma note'}</button>` : `<button class="go" data-a="valider" ${r.sel.length === (ord ? opts.length : nb) ? '' : 'disabled'}>Valider</button>`}`;
}
V.serie = () => {
  const r = S.run; if (!r) return V.qcm();
  const l = items(r); if (r.i >= l.length) return fin(r, l);
  if (r.m) { const { k, q } = l[r.i]; return `<div class="qcm"><p class="mut">Question ${r.i + 1} sur ${l.length}</p><div class="prog"><i style="width:${100 * r.i / l.length}%"></i></div>
  <h1>${r.m.t}</h1><ol class="fil" aria-label="Compétence évaluée">${r.m.comp.map((t, i) => `<li ${i === k ? 'aria-current="step"' : ''}>${t}</li>`).join('')}</ol>${poser(r, l)}</div>`; }
  const { c, q } = l[r.i], ref = q[0];
  return `<div class="qcm"><p class="mut">${titreSerie(r.cle)}. Question ${r.i + 1} sur ${l.length}</p><div class="prog"><i style="width:${100 * r.i / l.length}%"></i></div>
  <h1>${c.t}</h1><div class="faits">${pill(c.niv)}<p>${c.f}</p></div>
  <ol class="fil" aria-label="Étape du raisonnement">${Object.entries(REFLEXES).filter(([k]) => c.qs.some(x => x[0] === k)).map(([k, t]) => `<li ${k === ref ? 'aria-current="step"' : ''}>${t}</li>`).join('')}</ol>
  ${poser(r, l)}</div>`;
};
function fin(r, l) {
  const n = noteRun(r, l), par = {}, s = r.s;
  l.forEach((x, i) => { const p = par[x.q[0]] = par[x.q[0]] || [0, 0]; p[1]++; if (r.rep[i]) p[0]++; });
  const faible = Object.entries(par).filter(([, p]) => p[0] < p[1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
  const conseil = { Q: 'Avant toute règle, nommez les personnes, l’acte et l’événement.', P: 'Écrivez la question sans nom propre, en y mettant la difficulté du cas.', M: 'Cherchez la règle spéciale, puis ses conditions et ses exceptions. Les fiches vous y aident.', m: 'Prenez les conditions une par une et mettez un fait en face de chacune.', C: 'Répondez exactement à la question posée, avec une conséquence.', I: 'Demandez-vous ce qu’il faut savoir d’abord, puis reportez cette conclusion dans la mineure suivante.', S: 'Comparez les options selon le délai, le coût et l’objectif du client.', R: 'Écrivez pour votre lecteur : qui fait quoi, quand, avec quelle preuve.', O: 'Refaites le plan à voix haute : faits, qualification, problème, règle, application, conclusion, conseil.' };
  const err = l.filter((_, i) => !r.rep[i]);
  return `<h1>Votre note : ${n20(n)}</h1><p class="lead">${s ? `${esc(s.t)}, en QCM` : titreSerie(r.cle)}. ${r.rep.filter(Boolean).length} bonnes réponses sur ${l.length}. ${avis(n)}.</p>
  ${s ? `<h2>Partie par partie</h2>${s.parts.map((p, i) => { const z = l.map((x, j) => x.p === i ? j : -1).filter(j => j >= 0), v = z.filter(j => r.rep[j]).length; return `<div class="comp"><span>Partie ${i + 1} : ${p.t}</span><span class="niv ${v / z.length >= .5 ? 'ok' : 'ko'}">${v}/${z.length}</span></div>`; }).join('')}<p class="mut">Chaque question de l'épreuve pèse selon son temps conseillé, comme dans la note de la rédaction.</p>` : ''}
  ${r.m || s && !s.b ? `<h2>Vos compétences dans la matière</h2>${compMat(r.m || matiere(s.m))}` : ''}
  <div class="bilan"><h3>Vos réflexes</h3>${Object.entries(REFLEXES).filter(([k]) => par[k]).map(([k, t]) => `<div class="comp"><span>${t}</span><span class="niv ${par[k][0] / par[k][1] >= .5 ? 'ok' : 'ko'}">${par[k][0]}/${par[k][1]}</span></div>`).join('')}</div>
  ${faible ? `<p><b>Priorité : ${REFLEXES[faible[0]].toLowerCase()}.</b> ${conseil[faible[0]]}</p>` : `<p><b>Sans faute.</b> ${s ? 'Vous tenez le raisonnement : rédigez maintenant ce sujet.' : r.m ? "Traitez maintenant le cas d'une heure de cette matière." : 'Passez au niveau supérieur ou rédigez un sujet complet.'}</p>`}
  ${err.length ? `<h2>À revoir</h2>${err.map(({ c, q, p, k }) => `<details><summary>${q[1]}</summary><div><p class="mut">${s ? `Partie ${p + 1} : ${s.parts[p].t}` : r.m ? r.m.comp[k] : `${c.t}. ${c.f}`}</p>${q[0] === 'O' ? `<ol>${q[2].map(x => `<li>${x}</li>`).join('')}</ol>` : `<p><b>${sol(q).map(x => q[2][x]).join(' ; ')}</b></p>`}<p>${q[3]}</p></div></details>`).join('')}` : ''}
  <div class="row" style="margin-top:20px">${s ? `<a class="btn go" href="#sujet-${s.id}">Rédiger ce sujet</a><a class="btn" href="#corrige-${s.id}">Lire le corrigé</a><button data-a="refaire">Refaire ce QCM</button><button data-a="versujets" data-bloc="${s.b}">Voir les sujets ${s.b ? 'du bloc ' + s.b : 'des matières'}</button></div>` : r.m ? `<a class="btn go" href="#sujet-m-${r.m.id}">Faire le cas d'une heure</a><button data-mq="${r.m.id}">Refaire ce QCM</button><a class="btn" href="#cours-${r.m.id}">Revoir le cours</a><a class="btn" href="#qcm">Choisir une autre matière</a></div>` : `<button class="go" data-serie="${r.cle}">Refaire une série</button><a class="btn" href="#qcm">Choisir un autre QCM</a><button data-a="versujets" data-bloc="${r.cle[1]}">Voir les sujets du bloc ${r.cle[1]}</button></div>`}`;
}
/* Épreuve en QCM : les annexes restent à côté, seule la question change. */
const barreQ = r => { const l = r.liste, p = l[r.i].p; return `<b>Question ${r.i + 1} sur ${l.length}</b><ol class="parts" aria-label="Parties de l'épreuve">${r.s.parts.map((x, i) => `<li class="${l.every((y, j) => y.p !== i || j < r.i) ? 'fait' : ''}" ${i === p ? 'aria-current="step"' : ''} title="Partie ${i + 1} : ${esc(x.t)}">${i + 1}</li>`).join('')}</ol>`; };
const zoneQ = r => { const { s, p, k, e, q } = r.liste[r.i], P = s.parts[p]; return `<div class="prog"><i style="width:${100 * r.i / r.liste.length}%"></i></div><h2 class="pq">Partie ${p + 1}. ${P.t}</h2>
  <details class="consigne" open><summary>Question du sujet${P.qs.length > 1 ? `, numéro ${k + 1}` : ''}</summary><div>${P.intro ? `<p>${P.intro}</p>` : ''}${e.q}</div></details><p class="reflexe">${REFLEXES[q[0]]}</p>${poser(r, r.liste)}`; };
V.epreuve = s => {
  if (!S.run || S.run.s !== s) lancerEpreuve(s);
  const r = S.run; if (r.i >= r.liste.length) return `<div class="qcm note">${fin(r, r.liste)}</div>`;
  return `<h1 class="petit">${esc(s.t)}</h1><div class="barre"><div id="qb">${barreQ(r)}</div><span class="sp"></span><button class="voir-docs" data-a="docs">Sujet</button></div>
  <div class="epreuve">${volet(s, 'Revenir à la question')}<div id="reponses" tabindex="-1"><div class="qcm" id="qz">${zoneQ(r)}</div></div></div>`;
};

/* --- cours : plan, règles notées de 5 à 1 étoile, passerelles entre matières --- */
const etoiles = n => `<span class="et" role="img" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 5"><b>${'★'.repeat(n)}</b>${'☆'.repeat(5 - n)}</span>`;
const IMPORTANCE = { 5: 'Indispensable : à savoir réciter et appliquer', 4: 'Très important : revient souvent dans les cas', 3: 'Important : précise ou complète la règle', 2: 'Utile : fait la différence dans une bonne copie', 1: 'Pour aller plus loin' };
const regles = m => COURS[m.id].p.flatMap(p => p.r), lienCours = m => `<a href="#cours-${m.id}">${m.t}</a>`, lienSujet = s => `<a href="#sujet-${s.id}">Bloc ${s.b}, ${esc(s.t.replace('Épreuve blanche ESAM : ', ''))}</a>`;
/* Deux règles se rejoignent quand elles citent le même article. Une loi citée en entier ne compte que si la règle n'a pas d'article de code. */
const cles = l => { const g = articles({ id: 'm-', parts: [{ qs: [{ k: l }] }] }), c = g.filter(x => !x[0].startsWith('Lois et')); return (c.length ? c : g).flatMap(([n, z]) => z.map(x => `${n}|${x[0]}`)); };
let INDEX;
const index = () => { if (INDEX) return INDEX; INDEX = { s: new Map(), r: new Map() }; const mettre = (M, k, v) => M.has(k) ? M.get(k).push(v) : M.set(k, [v]);
  SUJETS.forEach(s => articles(s).forEach(([n, z]) => z.forEach(x => mettre(INDEX.s, `${n}|${x[0]}`, s))));
  MATIERES.forEach(m => regles(m).forEach(r => { r.cles = cles([r.a]); r.cles.forEach(k => mettre(INDEX.r, k, m)); }));
  return INDEX; };
const classer = l => { const n = new Map(); l.forEach(x => n.set(x, (n.get(x) || 0) + 1)); return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]); };
const suivre = (r, m) => { const x = index(), s = classer(r.cles.flatMap(k => x.s.get(k) || [])), a = classer(r.cles.flatMap(k => x.r.get(k) || [])).filter(y => y !== m); if (!s.length && !a.length) return '';
  return `<details class="ou"><summary>Où retrouver cette règle</summary><div>${a.length ? `<p><b>Autres cours :</b> ${a.map(lienCours).join(', ')}.</p>` : ''}${s.length ? `<p><b>Sujets de certif :</b></p><ul>${s.slice(0, 6).map(y => `<li>${lienSujet(y)}</li>`).join('')}${s.length > 6 ? `<li>et ${s.length - 6} autre${s.length > 7 ? 's' : ''}</li>` : ''}</ul>` : ''}</div></details>`; };
/* Cours à revoir après un sujet : passerelles écrites, puis règles qui citent les mêmes articles. */
const coursDe = s => { if (!s.b) return [matiere(s.m)]; index(); const k = new Set(articles(s).flatMap(([n, z]) => z.map(x => `${n}|${x[0]}`)));
  return MATIERES.map(m => [m, regles(m).filter(r => r.cles.some(c => k.has(c))).length + 4 * COURS[m.id].l.filter(l => l.s.includes(s.id)).length]).filter(x => x[1] > 2).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]); };
const vers = (m, c = '') => `<a class="btn ${c}" href="#qcm" data-vers="q-${m.id}" aria-label="QCM : ${m.t}">QCM de la matière</a><a class="btn" href="#sujets" data-vers="s-${m.id}" aria-label="Sujet : ${m.t}">Sujet de la matière</a>`;
const regle = (r, m) => `<article class="regle" data-n="${r.n}">${etoiles(r.n)}<div><h3>${r.t}</h3><p>${r.x}</p><p class="txt">${r.a}</p>${suivre(r, m)}</div></article>`;
const sertA = m => BLOCS.map(b => [b, PARTIES[b.n].map(([t, l], i) => l.includes(m.id) && `partie ${i + 1} (${t.toLowerCase()})`).filter(Boolean)]).filter(x => x[1].length);
const pdfCours = (f, t, c = '', a = '') => `<a class="btn ${c}" href="pdf/cours-${f}.pdf" download${a ? ` aria-label="${a}"` : ''}>${t}</a>`;
V.cours = () => { const m = cur.m; if (!m) return `<h1>Cours</h1><p class="lead">Un cours par matière du M1 et du M2 : l'essentiel en cinq règles, le plan, puis chaque notion avec son article ou sa norme et une note de une à cinq étoiles. Les passerelles montrent quels problèmes d'autres matières vous saurez résoudre.</p>
<p class="mut">Ces cours sont des synthèses rédigées pour le site. Ils ne remplacent pas ceux de vos enseignants.</p>
<div class="row">${pdfCours('m2', 'Télécharger les cours du M2 en PDF')}${pdfCours('m1', 'Télécharger les cours du M1 en PDF')}</div>
<h2>Lire les étoiles</h2><dl class="cles">${[5, 4, 3, 2, 1].map(n => `<dt>${etoiles(n)}</dt><dd>${IMPORTANCE[n]}</dd>`).join('')}</dl>
<h2>Quelle matière pour quelle partie de l'épreuve ?</h2><p>Chaque bloc mêle plusieurs matières. Partez de la partie qui vous résiste.</p>${BLOCS.map(b => `<details><summary>Bloc ${b.n} : ${b.t.toLowerCase()}</summary><div>${PARTIES[b.n].map(([t, l], i) => `<h4>Partie ${i + 1}. ${t}</h4><p>${l.map(x => lienCours(matiere(x))).join(', ')}</p>`).join('')}</div></details>`).join('')}
<div style="margin-top:32px">${chips('Année', AN, S.mat.a, 'fa')}</div>
${parAn().map(a => `<h2>Matières du ${a}</h2>${MATIERES.filter(x => x.an === a).map(x => { const l = regles(x); return `<div class="sujet"><div><h3>${lienCours(x)}</h3><p>${COURS[x.id].p.map(p => p.t).join(' ; ').replace(/ \?$/, '')}.</p><p class="etat">${l.length} règles, dont ${l.filter(r => r.n === 5).length} à cinq étoiles</p></div><div class="row"><a class="btn go" href="#cours-${x.id}" aria-label="Ouvrir le cours : ${x.t}">Ouvrir le cours</a>${vers(x)}</div></div>`; }).join('')}`).join('')}`;
  const c = COURS[m.id], n = S.et, L = [[0, 'Dans l’ordre du plan'], [6, 'De 5 à 1 étoile'], [5, '5 étoiles seulement'], [4, '4 et 5 étoiles']];
  const entrant = MATIERES.flatMap(x => COURS[x.id].l.filter(l => l.vers === m.id).map(l => [x, l])), ep = sertA(m);
  return `<p class="mut"><a href="#cours">Tous les cours</a>, ${m.an}</p><h1>${m.t}</h1><div class="row" style="margin-top:18px">${vers(m, 'go')}${pdfCours(m.id, 'Télécharger le cours en PDF')}</div>
<h2>L'essentiel en cinq règles</h2><ol class="resume">${c.r.map(x => `<li>${x}</li>`).join('')}</ol>
<h2>Plan du cours</h2><ol class="plan">${c.p.map((p, i) => `<li><button data-aller="c${i}">${p.t}</button><span>${p.r.map(r => r.t).join(', ')}</span></li>`).join('')}<li><button data-aller="cp">Résoudre un cas qui mêle plusieurs matières</button><span>${c.l.map(l => matiere(l.vers).t).join(', ')}</span></li></ol>
<h2 id="cr">Règles et notions</h2>${chips('Ordre et importance des règles', L, n, 'fet')}
${n === 6 ? [5, 4, 3, 2, 1].map(k => { const l = regles(m).filter(r => r.n === k); return l.length ? `<h2>${IMPORTANCE[k].split(' :')[0]}</h2>${l.map(r => regle(r, m)).join('')}` : ''; }).join('') : c.p.map((p, i) => { const l = p.r.filter(r => !n || r.n >= n); return l.length ? `<h2 id="c${i}" tabindex="-1">${i + 1}. ${p.t}</h2>${l.map(r => regle(r, m)).join('')}` : ''; }).join('')}
<h2 id="cp" tabindex="-1">Résoudre un cas qui mêle plusieurs matières</h2><p>Si vous maîtrisez une règle de ce cours, voici ce qu'elle vous aide à résoudre ailleurs.</p>
${c.l.map(l => `<div class="pont"><p><b>${l.regle}</b></p><div><h3>${lienCours(matiere(l.vers))}</h3><p>${l.pb}</p><p class="etat">À travailler sur : ${l.s.map(x => lienSujet(sujet(x))).join(' ; ')}</p></div></div>`).join('')}
${entrant.length ? `<h2>Ce que les autres matières apportent ici</h2><ul>${entrant.map(([x, l]) => `<li>${lienCours(x)}, « ${l.regle} » : ${l.pb}</li>`).join('')}</ul>` : ''}
${ep.length ? `<h2>Où cette matière sert dans les épreuves</h2><ul>${ep.map(([b, l]) => `<li><b>Bloc ${b.n} :</b> ${l.join(', ')}</li>`).join('')}</ul>` : ''}
<h2>Vérifier vos acquis</h2>${compMat(m)}<div class="row" style="margin-top:18px">${vers(m, 'go')}<a class="btn" href="#cours">Tous les cours</a></div>`; };

/* --- rendu --- */
let cur = {};
/* Du travail serait perdu en partant : une réponse écrite, pas encore évaluée. */
const enjeu = () => !!cur.s && !lus(cur.s.id).fini && qs(cur.s).some(q => mots(lus(cur.s.id).r[q.id] || ''));
/* Statistiques de visite anonymes (Vercel Web Analytics) : seul le nom de la rubrique est envoyé, jamais le sujet, les réponses ni les notes. */
let vue = '';
const compter = () => { const r = '/' + (cur.v === 'accueil' ? '' : cur.v); if (window.va && r !== vue) va('pageview', { route: r, path: vue = r }); };
function rendre() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'accueil';
  if (/^partie\d$/.test(h) || h === 'vue') return;
  const m = h.match(/^(sujet|corrige|epreuve)-(.+)$/), s = m && sujet(m[2]);
  if (cur.s && cur.s !== s) {
    if (enjeu() && !confirm('Quitter ce sujet ? Votre copie sera effacée : rien n’est enregistré.')) return history.replaceState(null, '', `#${cur.v}-${cur.s.id}`);
    S.copies = {};
  }
  arreter();
  if (h !== 'qcm-serie' && !(m && m[1] === 'epreuve' && S.run && S.run.s === s)) S.run = null; if (h !== 'cartes') { S.sues = []; ratees = []; } if (h !== 'clauses') S.clauses = {};
  const k = h.startsWith('cours-') && matiere(h.slice(6)); if (k !== cur.m) S.et = 0;
  cur = s ? { v: m[1], s } : k ? { v: 'cours', m: k } : { v: h === 'qcm-serie' ? 'serie' : V[h] && !['sujet', 'corrige', 'serie', 'epreuve'].includes(h) ? h : 'accueil' };
  if (cur.v !== 'cartes') vu = false;
  dessiner(); scrollTo({ top: 0, behavior: 'instant' }); compter();
  const x = S.vers && document.getElementById(S.vers); S.vers = ''; if (x) { x.classList.add('vise'); $('.btn,button', x).focus({ preventScroll: true }); x.scrollIntoView({ block: 'center', behavior: 'instant' }); }
}
function dessiner() {
  const el = $('#vue'), s = cur.s, r = S.run;
  if (cur.v === 'epreuve' && $('#qz') && r && r.s === s && r.i < r.liste.length) { $('#qb').innerHTML = barreQ(r); $('#qz').innerHTML = zoneQ(r); return; }
  el.className = cur.v === 'epreuve' || cur.v === 'sujet' && lus(s.id).etat !== 'vide' ? 'large' : '';
  const calme = el.className === 'large', maison = cur.v === 'accueil', leg = cur.v === 'serie' && S.run ? legende() : '';
  document.body.classList.remove('imprime'); document.body.dataset.page = calme ? 'epreuve' : cur.v;
  el.innerHTML = calme || maison ? V[cur.v](s) : `<div class="fen">${leg}</div><div class="feuille">${cur.v === 'cours' ? typo(V.cours()) : V[cur.v](s)}</div>`;
  $('#nav').innerHTML = PAGES.map(([p, t]) => `<a href="#${p}" ${p === (s ? 'sujets' : cur.v === 'serie' ? 'qcm' : cur.v) ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  if (cur.v === 'sujet' && lus(s.id).etat !== 'vide') { temps(); puces(); }
  if (cur.v === 'corrige') bilan();
  majCompteurs(); trois();
}
/* --- scène 3D : ce que chaque page y montre --- */
const legende = () => { const v = S.run.rep.filter(Boolean).length, f = S.run.rep.length - v; return `<p class="leg"><span><i class="f"></i>À revoir : ${f}</span><span><i class="v"></i>Justes : ${v}</span></p>`; };
function trois() {
  const plat = !window.SCENE; document.body.classList.toggle('plat', plat);
  if (!window.SCENE) return; const s = cur.s, o = {};
  if (plat || document.body.dataset.page === 'epreuve') return SCENE.page(cur.v, { pause: 1 });
  if (cur.v === 'sujets') o.liste = choix(); if (cur.v === 'sujet') o.sujet = s;
  if (cur.v === 'serie' && S.run) { o.vrai = S.run.rep.filter(Boolean).length; o.faux = S.run.rep.length - o.vrai; o.penche = Math.max(-.3, Math.min(.3, (o.vrai - o.faux) * .06)); }
  if (cur.v === 'corrige' && Object.values(lus(s.id).ok).some(Boolean)) o.penche = (note(s, lus(s.id)) / 20 - .5) * .56;
  SCENE.page(['pdf', 'cours'].includes(cur.v) ? 'fiches' : cur.v, o);
}
addEventListener('scene-prete', () => trois()); addEventListener('scene-perdue', () => { window.SCENE = null; trois(); });
addEventListener('scene-choix', e => { const { type, id } = e.detail; if (type === 'bloc') ouvrir(id); else location.hash = 'sujet-' + id; });
function ouvrir(b) { S.f = { b, n: 0 }; S.mat.s = +!b; location.hash = 'sujets'; }
for (const [ev, f] of [['pointerover', 1], ['pointerout', 0], ['focusin', 1], ['focusout', 0]]) addEventListener(ev, e => { const b = e.target.closest?.('[data-bl]'); if (b && window.SCENE) SCENE.appeler(f ? +b.dataset.bl : 0); });
function doc(i) { const v = $('#docs'), x = i < 0 ? $('#reponses') : $('#piece' + i);
  if (i >= 0 && v.scrollHeight > v.clientHeight + 4) v.scrollTop += x.getBoundingClientRect().top - v.getBoundingClientRect().top - $('.tabs', v).offsetHeight - 14; else x.scrollIntoView();
  x.focus({ preventScroll: true }); }
function temps() { const c = copie(cur.s.id), r = heures(cur.s) * 3600 - c.sec, e = $('#chrono'); if (!e) return;
  e.textContent = (r < 0 ? '+' : '') + hms(r); e.classList.toggle('fin', r < 900); $('#pause').textContent = tic ? 'Pause' : c.sec ? 'Reprendre' : 'Démarrer'; }
function lancer() { if (tic) return; const c = copie(cur.s.id); let t = Date.now();
  tic = setInterval(() => { const x = Date.now(); c.sec += (x - t) / 1000; t = x; temps(); }, 1000); temps(); }
function arreter() { clearInterval(tic); tic = null; }
function puces() { const c = lus(cur.s.id); $$('[data-part]').forEach(a => a.classList.toggle('fait', cur.s.parts[a.dataset.part].qs.every(q => mots(c.r[q.id] || '')))); }
function bilan() { const s = cur.s, c = lus(s.id), r = resultat(s, c), ok = Object.values(r).every(x => 'ABC'.includes(x)), n = Object.keys(c.ok).filter(k => c.ok[k]).length;
  $('#bilan').innerHTML = `<h3>${n ? ok ? `Toutes les compétences du sujet sont au moins au niveau C` : `Compétences encore sous le niveau C : ${Object.values(r).filter(x => 'DE'.includes(x)).length}` : `Votre bilan se remplit quand vous cochez les points`}</h3>${Object.keys(r).map(k => `<div class="comp"><span>${COMP[k]}</span>${n ? badge(r[k]) : '<span class="niv">–</span>'}</div>`).join('')}`;
  const x = note(s, c), f = qs(s).map(q => [part(q, c), q]).filter(([p]) => p < .5).sort((a, b) => a[0] * 1 - b[0] || b[1].m - a[1].m).slice(0, 3);
  $('#note').innerHTML = n ? `<p class="gros">${n20(x)}</p><p>${avis(x)}. Sujet de niveau ${s.niv}.${c.sec ? ` Temps utilisé : ${hms(c.sec)}.` : ''}</p>${s.parts.map((p, i) => { const t = p.qs.reduce((a, q) => a + q.m, 0); return `<div class="comp"><span>Partie ${i + 1} : ${p.t}</span><span class="niv">${n20(20 * p.qs.reduce((a, q) => a + q.m * part(q, c), 0) / t)}</span></div>`; }).join('')}${f.length ? `<p><b>À retravailler d'abord :</b> ${f.map(([, q]) => COMP[q.c].toLowerCase()).filter((y, i, l) => l.indexOf(y) === i).join(' ; ')}.</p>` : ''}<p>Note indicative : elle repose sur les points que vous cochez.</p>` : '<p>Cochez les points présents dans votre copie pour obtenir votre note sur 20.</p>'; }
const demander = (t, a, l) => { const d = $('#dlg'); d.innerHTML = `<div class="dlg" role="group" aria-label="Confirmation"><p>${t}</p><div class="row"><button class="go" data-a="${a}">${l}</button><button data-a="non">Annuler</button></div></div>`; d.scrollIntoView({ block: 'center' }); $('button', d).focus({ preventScroll: true }); };
async function copier() { const s = cur.s, c = lus(s.id);
  const t = `${s.t}\n${lieu(s)}\n\n` + s.parts.map((p, i) => `PARTIE ${i + 1}. ${p.t}\n\n` + p.qs.map(q => `${texte(q.q)}\n\n${c.r[q.id] || '(sans réponse)'}`).join('\n\n')).join('\n\n');
  try { await navigator.clipboard.writeText(t); dire('Copie placée dans le presse-papiers'); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); dire(ok ? 'Copie placée dans le presse-papiers' : 'La copie a été bloquée par le navigateur'); } }

addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (b.id === 'skip') { e.preventDefault(); return $('#vue').focus(); }
  if (d.bl) return window.SCENE ? SCENE.saisir(+d.bl) : ouvrir(+d.bl);
  if (d.part) { e.preventDefault(); return $('#partie' + (+d.part + 1)).scrollIntoView(); }
  if (d.doc) return doc(+d.doc);
  if (d.f) { filtre = +d.f; vu = false; return dessiner(); }
  if (d.c) { const i = dues()[0];
    if (d.c === '1') S.sues.push(i); else ratees = [...ratees.filter(x => x !== i), i];
    vu = false; dessiner(); return $('[data-a=voir]')?.focus(); }
  if (d.duo) { S.mat[d.duo[0]] = +d.duo[1]; dessiner(); return $(`[data-duo="${d.duo}"]`).focus({ preventScroll: true }); }
  if (d.fa) { S.mat.a = d.fa === '0' ? 0 : d.fa; dessiner(); return $(`[data-fa="${d.fa}"]`).focus({ preventScroll: true }); }
  if (d.fet) { S.et = +d.fet; const y = scrollY; dessiner(); scrollTo({ top: y, behavior: 'instant' }); return $(`[data-fet="${d.fet}"]`).focus({ preventScroll: true }); }
  if (d.aller) { if (!$('#' + d.aller)) { S.et = 0; dessiner(); } const x = $('#' + d.aller); x.focus({ preventScroll: true }); return x.scrollIntoView(); }
  if (d.vers) { S.vers = d.vers; const [k, ...i] = d.vers.split('-'); S.mat[k] = 1; S.mat.a = matiere(i.join('-')).an; S.f.n = 0; return; }
  if (d.mq) { lancerMat(matiere(d.mq)); return cur.v === 'serie' && rendre(); }
  if (d.fb) { S.f.b = +d.fb; if ([1, 4].includes(S.f.b)) S.f.e = 0; dessiner(); return $(`[data-fb="${d.fb}"]`).focus(); }
  if (d.fe) { S.f.e = +d.fe; if (S.f.e && [1, 4].includes(S.f.b)) S.f.b = 0; dessiner(); return $(`[data-fe="${d.fe}"]`).focus(); }
  if (d.fn) { S.f.n = +d.fn; dessiner(); return $(`[data-fn="${d.fn}"]`).focus(); }
  if (d.serie) { const k = d.serie, l = QCM.filter(c => c.b === +k[1]); lancerQcm(k, k.endsWith('x') ? melange(l).slice(0, 2) : l.filter(c => c.niv === +k[3])); return cur.v === 'serie' && rendre(); }
  if (d.o) { const r = S.run, x = +d.o, q = items(r)[r.i].q, nb = q[4] || 1; r.sel = r.sel.includes(x) ? r.sel.filter(y => y !== x) : q[0] !== 'O' && nb === 1 ? [x] : q[0] !== 'O' && r.sel.length >= nb ? r.sel : [...r.sel, x]; dessiner(); return $(`[data-o="${x}"]`).focus({ preventScroll: true }); }
  const c = cur.s && d.a && copie(cur.s.id);
  switch (d.a) {
    case 'cartes': S.sues = []; ratees = []; vu = false; dessiner(); break;
    case 'imprimercorrige': imprimer(1); break;
    case 'hasard': { const l = choix(), n = l.filter(s => !S.bilans[s.id]), z = melange(n.length ? n : l)[0]; if (z) location.hash = 'sujet-' + z.id; else dire('Aucun sujet dans cette sélection'); break; }
    case 'valider': { const r = S.run; r.ok = true; r.rep[r.i] = juste(items(r)[r.i].q, r.sel); dessiner(); $('[data-a=suite]').focus({ preventScroll: true }); $('.exp').scrollIntoView({ block: 'nearest' }); break; }
    case 'suite': { const r = S.run, t = items(r).length; r.i++; r.sel = []; r.ok = false; if (r.i === t) { const h = S.notes[r.cle] = S.notes[r.cle] || []; h.push({ n: noteRun(r), d: Date.now() }); if (h.length > 20) h.shift(); acquerir(r); } dessiner(); if (cur.v === 'epreuve' && innerWidth < 921 && $('#reponses')) $('#reponses').scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' }); $('#vue').focus({ preventScroll: true }); break; }
    case 'refaire': S.run = null; dessiner(); scrollTo({ top: 0, behavior: 'instant' }); $('#vue').focus({ preventScroll: true }); break;
    case 'versujets': ouvrir(+d.bloc); break;
    case 'imprimer': imprimer(); break;
    case 'debut': c.etat = 'cours'; dessiner(); lancer(); scrollTo({ top: 0, behavior: 'instant' }); break;
    case 'pause': tic ? arreter() : lancer(); temps(); break;
    case 'docs': { const o = $('#docs').classList.toggle('ouvert'); document.body.style.overflow = o ? 'hidden' : ''; ($(o ? '.ferme' : '.voir-docs'))?.focus(); break; }
    case 'fin': { const v = qs(cur.s).filter(q => !mots(c.r[q.id] || '')).length; demander(v ? `Il reste ${v} question${v > 1 ? 's' : ''} sans réponse. Rendre la copie quand même ?` : 'Rendre la copie et passer à la correction ?', 'rendre', 'Rendre la copie'); break; }
    case 'rendre': arreter(); c.etat = c.etat === 'vide' ? 'vide' : 'rendu'; location.hash = 'corrige-' + cur.s.id; break;
    case 'evaluer': if (!Object.values(c.ok).some(Boolean)) { dire('Cochez au moins un point avant de valider'); break; } c.fini = true; S.bilans[cur.s.id] = { ok: { ...c.ok }, date: Date.now() }; if (!cur.s.b) Object.assign(S.acquis, resultat(cur.s, c)); dire(`Note : ${n20(note(cur.s, c))}. Elle reste visible sur l’accueil pendant cette visite.`); break;
    case 'reset': demander('Vos réponses et votre évaluation sur ce sujet seront effacées. Copiez votre copie avant si vous voulez la garder.', 'effacer', 'Effacer et recommencer'); break;
    case 'effacer': delete S.copies[cur.s.id]; location.hash = 'sujet-' + cur.s.id; break;
    case 'non': $('#dlg').innerHTML = ''; break;
    case 'copier': copier(); break;
    case 'voir': vu = true; dessiner(); $('[data-c]')?.focus(); break;
  }
});
addEventListener('input', e => { const d = e.target.dataset;
  if (d.q) { const c = copie(cur.s.id); c.r[d.q] = e.target.value; const n = mots(e.target.value); $(`[data-m="${d.q}"]`).textContent = `${n} mot${n > 1 ? 's' : ''}`; puces(); }
  if (d.cl) { S.clauses[d.cl] = e.target.value; }
  if (d.ok) { copie(cur.s.id).ok[d.ok] = e.target.checked; bilan(); trois(); } });
addEventListener('hashchange', () => { document.body.style.overflow = ''; rendre(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#docs')?.classList.contains('ouvert')) $('[data-a=docs]').click(); });
/* Une seule trace possible du passage précédent : la page gardée en mémoire par le bouton Retour du navigateur. */
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
addEventListener('beforeunload', e => { if (enjeu()) e.preventDefault(); });
setInterval(majCompteurs, 1000);
addEventListener('visibilitychange', majCompteurs);
/* Les versions précédentes du site enregistraient les copies : on efface ces traces. */
try { localStorage.removeItem('prepa-ja-1'); } catch { /* stockage bloqué : rien à effacer */ }
if (location.protocol === 'https:') {
  window.va = window.va || ((...a) => (window.vaq = window.vaq || []).push(a));
  va('beforeSend', e => ({ ...e, url: e.url.split('#')[0] })); /* l'ancre contient le nom du sujet : elle ne part pas */
  const x = document.createElement('script'); x.src = '/_vercel/insights/script.js'; x.defer = true; x.dataset.disableAutoTrack = '1'; document.head.append(x);
}
rendre();
})();
