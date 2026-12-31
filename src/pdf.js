/* Produit les recueils du dossier pdf/ à partir de la mise en page d'impression du site : node src/pdf.js */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const R = path.join(__dirname, '..'), D = path.join(R, 'pdf');
(async () => {
  fs.mkdirSync(D, { recursive: true });
  const n = await chromium.launch({ args: ['--disable-3d-apis'] });
  await Promise.all([[2, 'eb'], [2, 'ver'], [3, 'eb'], [3, 'ver']].map(async ([b, k]) => {
    const p = await n.newPage(); await p.goto('file://' + path.join(R, 'index.html')); 
    for (const c of [0, 1]) {
      const ok = await p.evaluate(async ([b, k, c]) => {
        const t = k === 'eb' ? 'Six examens blancs complets' : "Huit versions de l'épreuve";
        PAPIER(SUJETS.filter(s => s.b === b && s[k]), c, t); document.title = `Bloc ${b}, ${t.toLowerCase()}, ${c ? 'corrigés' : 'sujets'}`;
        await Promise.all(['500', '600', '700'].flatMap(g => [document.fonts.load(g + ' 12px Figtree'), document.fonts.load(g + ' 12px "Familjen Grotesk"')])); await document.fonts.ready; await Promise.all([...document.querySelectorAll('#imp img')].map(i => i.decode()));
        return document.fonts.check('600 12px Figtree') && [...document.fonts].some(f => f.status === 'loaded');
      }, [b, k, c]);
      if (!ok) throw new Error('Polices du site non chargées');
      await p.pdf({ path: path.join(D, `bloc-${b}-${k === 'eb' ? 'examens-blancs' : 'versions'}-${c ? 'corriges' : 'sujets'}.pdf`), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    }
  }));
  await n.close();
})();
