/* Aides communes aux fichiers de sujets. */
window.SUJETS = window.SUJETS || [];
/* Document : titre, puis paragraphes (texte) ou listes (tableau). */
window.D = (t, ...x) => [t, x.map(y => Array.isArray(y) ? `<ul>${y.map(z => `<li>${z}</li>`).join('')}</ul>` : `<p>${y}</p>`).join('')];
window.P = (...x) => x.map(y => `<p>${y}</p>`).join('');
/* Syllogisme : suite de [majeure, mineure, conclusion]. Chaque conclusion nourrit la mineure suivante. */
window.sylPoints = s => s.flatMap(([M, m, C], i) => { const n = s.length > 1 ? ` ${i + 1}` : '';
  return [`Majeure${n} : la règle | ${M}`, `Mineure${n} : les faits | ${m}`, `Conclusion${n} | ${C}`]; });
