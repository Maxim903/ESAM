# Prépa juriste d'affaires

Site d'entraînement au titre RNCP40682 : 10 sujets par bloc, trois niveaux de complexité, QCM, corrigés et notes sur 20.
Site statique, sans installation ni compilation : ouvrir `index.html`.

## Héberger sur Vercel

1. Vercel, « Add New Project », importer ce dépôt.
2. Framework Preset : « Other ». Laisser vides la commande de build et le dossier de sortie.
3. Déployer. La branche de production se choisit dans les réglages du projet.

## Fichiers

- `data/bloc1.js` à `data/bloc4.js` (et `bloc2b.js`, `bloc3b.js`) : sujets et corrigés, un point par ligne `Critère | développement`
- `data/niveaux.js` : niveaux de complexité et raisonnements clés
- `data/qcm.js` : QCM par cas ; les bonnes réponses sont écrites en premier et mélangées à l'affichage
- `data/ressources.js` : méthode, clauses, fiches, cartes, nouveautés
- `js/app.js`, `css/style.css` : fonctionnement et apparence

Ne pas changer l'ordre des points d'un corrigé ni les identifiants : les notes déjà enregistrées en dépendent.
Les sujets sont fictifs et non officiels. Les réponses restent dans le navigateur de chaque personne.
