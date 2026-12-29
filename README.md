# Prépa juriste d'affaires

Site d'entraînement au titre RNCP40682 : 68 sujets (10 à 24 par bloc, dont, pour chacun des blocs 2 et 3, 6 examens blancs complets et 8 versions de l'épreuve classées de la moins dense à la plus dense), trois niveaux de complexité, QCM, corrigés et notes sur 20.
Site statique, sans installation ni compilation : ouvrir `index.html`.

## Héberger sur Vercel

1. Vercel, « Add New Project », importer ce dépôt.
2. Framework Preset : « Other ». Laisser vides la commande de build et le dossier de sortie.
3. Déployer. La branche de production se choisit dans les réglages du projet.

## Fichiers

- `data/bloc1.js` à `data/bloc4.js` (et `bloc2b.js`, `bloc3b.js`, puis `blancs2.js` et `blancs3.js` pour les examens blancs complets, `versions2.js` et `versions3.js` pour les versions 1 à 8) : sujets et corrigés, un point par ligne `Critère | développement`
- `data/niveaux.js` : niveaux de complexité et raisonnements clés
- `data/qcm.js` : QCM par cas ; les bonnes réponses sont écrites en premier et mélangées à l'affichage
- `data/ressources.js` : méthode, clauses, fiches, cartes, nouveautés
- `js/app.js`, `css/style.css` : fonctionnement et apparence
- `src/scene.js` : la bibliothèque en 3D ; `js/scene.js` est sa version prête à servir, avec three.js (licence MIT) incluse

Le site reste utilisable sans la 3D : bouton en bas de page, ou repli automatique si l'appareil ne la gère pas.
Après une modification de `src/scene.js`, régénérer `js/scene.js` dans un dossier où `three` et `esbuild` sont installés :

```bash
NODE_PATH=./node_modules npx esbuild chemin/vers/src/scene.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=chemin/vers/js/scene.js
```

Ne pas changer l'ordre des points d'un corrigé ni les identifiants : les notes déjà enregistrées en dépendent.
Les sujets sont fictifs et non officiels. Les réponses restent dans le navigateur de chaque personne.
