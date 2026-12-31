# Prépa Certif Esam

Site d'entraînement au titre RNCP40682 : 68 sujets (10 à 24 par bloc, dont, pour chacun des blocs 2 et 3, 6 examens blancs complets et 8 versions de l'épreuve classées de la moins dense à la plus dense), trois niveaux de complexité, corrigés et notes sur 20. Chaque sujet se traite au choix en rédaction ou en QCM. S'y ajoutent les 23 matières du M1 et du M2 : pour chacune, un cours, dix questions, trois compétences évaluées et un cas d'une heure.
Site statique, sans installation ni compilation : ouvrir `index.html`.

## Héberger sur Vercel

1. Vercel, « Add New Project », importer ce dépôt.
2. Framework Preset : « Other ». Laisser vides la commande de build et le dossier de sortie.
3. Déployer. La branche de production se choisit dans les réglages du projet.

## Fichiers

- `data/bloc1.js` à `data/bloc4.js` (et `bloc2b.js`, `bloc3b.js`, puis `blancs2.js` et `blancs3.js` pour les examens blancs complets, `versions2.js` et `versions3.js` pour les versions 1 à 8) : sujets et corrigés, un point par ligne `Critère | développement`
- `data/niveaux.js` : niveaux de complexité et raisonnements clés
- `data/qcm.js` : QCM par cas ; les bonnes réponses sont écrites en premier et mélangées à l'affichage
- `data/epreuves1.js` à `data/epreuves4.js` : QCM de chaque sujet, consigne par consigne ; `TRONC` contient les questions de méthode utilisées quand un sujet n'en a pas pour une consigne
- `data/matieres1.js` à `data/matieres4.js` : par matière, compétences, dix questions et un cas (le format est décrit en tête du premier fichier)
- `data/cours1.js` à `data/cours3.js` : par matière, résumé, plan, règles `étoiles | titre | explication | textes`, passerelles vers les autres matières et les sujets ; `PARTIES` associe chaque partie d'épreuve à ses matières. Les liens « Où retrouver cette règle » se calculent à partir des articles cités
- `data/lois.js` : résumé d'une ligne par article ; l'annexe « Articles de loi » de chaque sujet reprend les articles cités dans son corrigé. Ajouter ici tout nouvel article cité
- `data/ressources.js` : méthode, clauses, fiches, cartes, nouveautés
- `js/app.js`, `css/style.css` : fonctionnement et apparence
- `pdf/` : recueils à télécharger, produits par `node src/pdf.js` (avec Playwright) ; à relancer après toute modification d'un sujet, d'un corrigé, d'un cours ou de la mise en page
- `img/` : logo du site
- `src/scene.js` : la bibliothèque en 3D ; `js/scene.js` est sa version prête à servir, avec three.js (licence MIT) incluse

Le site reste utilisable sans la 3D : repli automatique si l'appareil ne la gère pas.
Après une modification de `src/scene.js`, régénérer `js/scene.js` dans un dossier où `three` et `esbuild` sont installés :

```bash
NODE_PATH=./node_modules npx esbuild chemin/vers/src/scene.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=chemin/vers/js/scene.js
```

Le site n'enregistre rien dans le navigateur : quitter une épreuve, un QCM ou une séance de cartes l'efface, et les notes disparaissent à la fermeture de la page.
Les sujets sont fictifs et non officiels. Les réponses ne sont ni enregistrées ni envoyées.
Les visites sont comptées par rubrique, de façon anonyme, avec Vercel Web Analytics (à activer dans l'onglet Analytics du projet, puis redéployer).
