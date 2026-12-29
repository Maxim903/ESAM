/* Bloc 2 : sujets et corrigés originaux. Chaque point de corrigé s'écrit "Critère | développement". */
window.SUJETS = window.SUJETS || [];
{
  // Éléments de réponse valables dans tous les cas : le candidat y ajoute les faits du sujet.
  const PROC = [
    `Centralisation | Inventaire de tous les contrats (« data room » interne), puis base unique : contrat signé, avenants, annexes, interlocuteur, montant, échéance. Un responsable de la base est désigné et les accès sont limités par profil.`,
    `Circuit de validation | Demande de l'opérationnel, analyse juridique, visas (finance, DPO, sécurité informatique selon le contrat), signature par une personne habilitée. Le tableau des délégations de pouvoirs fixe qui signe, et jusqu'à quel montant.`,
    `Suivi des échéances | Fiche de synthèse par contrat (durée, préavis, reconduction, indexation, pénalités) et alertes automatiques, par exemple à 6 mois, 3 mois et 1 mois avant la date limite de dénonciation.`,
    `Renouvellements | Revue avant chaque échéance : reconduire, renégocier ou dénoncer. En droit commun, la tacite reconduction fait naître un nouveau contrat, à durée indéterminée sauf clause contraire (art. 1214 et 1215 C. civ.).`,
    `Contrôle et archivage | Revue périodique par la direction juridique, traçabilité des versions, conservation au moins pendant la prescription de 5 ans (art. 2224 C. civ. ; art. L. 110-4 C. com.) après la fin du contrat.`
  ];
  const KPI = [
    `Quatre indicateurs au moins, tous mesurables | Un indicateur = une formule + une cible + une fréquence + un responsable. Exemple : taux de contrats centralisés = contrats enregistrés / contrats recensés, cible 100 %, suivi mensuel.`,
    `Indicateurs de délai | Délai moyen de validation (demande → signature) ; part des échéances traitées avant la date limite de préavis.`,
    `Indicateurs de qualité et de risque | Part des contrats conformes au modèle en vigueur ; part des contrats comportant les clauses obligatoires (données personnelles, propriété intellectuelle, confidentialité) ; nombre de litiges ou de pénalités par an.`,
    `Exploitation des indicateurs | Tableau de bord présenté à la direction, seuil d'alerte et action corrective prévue pour chaque indicateur. Un KPI qui ne déclenche aucune décision ne sert à rien.`
  ];
  const MARQUE_PREC = [
    `Recherche d'antériorités | À l'identique et par similitude, sur les marques (INPI, EUIPO, OMPI), les dénominations sociales, les noms commerciaux et les noms de domaine. Les offices ne refusent pas d'eux-mêmes une marque à cause d'un droit antérieur : c'est au titulaire antérieur de s'opposer.`,
    `Validité du signe | Le signe doit être distinctif, licite et non trompeur (art. 7 du règlement (UE) 2017/1001 ; art. L. 711-2 CPI). La distinctivité s'apprécie au regard des produits et services désignés.`,
    `Titulaire et libellé | Vérifier qui est titulaire du signe et du logo (cession écrite du graphiste), puis rédiger un libellé précis couvrant l'activité actuelle et projetée. Le libellé ne peut plus être élargi après le dépôt.`
  ];
  const ACTIFS = [
    `Méthode : inventorier avant de protéger | Tableau des actifs : nature, titulaire réel, preuve de propriété, niveau de sensibilité, mesure à prendre, responsable, délai. C'est lui qui donne sa structure à la note.`,
    `Accès numériques | Droits limités au besoin de chacun, authentification multifacteur, revue trimestrielle des comptes, suppression le jour du départ, charte informatique annexée au règlement intérieur.`,
    `Comptes professionnels et noms de domaine | Comptes et domaines ouverts au nom de la société avec une adresse générique ; récupération des identifiants au closing ; renouvellement automatique ; extensions stratégiques réservées ; surveillance et action UDRP (.com) ou Syreli (.fr) en cas de cybersquatting.`,
    `Informations stratégiques | Secret des affaires (art. L. 151-1 s. C. com.) : l'information doit être secrète, avoir une valeur commerciale et faire l'objet de mesures de protection raisonnables. D'où classification, accords de confidentialité et traçabilité des accès.`,
    `Plan d'action priorisé | Trois horizons : avant la signature (bloquant), dans les 3 mois, dans l'année. Chaque mesure a un responsable et un indicateur. C'est ce qui distingue une note opérationnelle d'un cours.`
  ];

  const parts = v => [
    { t: `Analyse contractuelle`, qs: [
      { id: 'p1q1', c: 'b2c2', m: 40, q: `<b>Analyse des risques contractuels.</b> À partir des documents fournis, identifiez les principaux risques juridiques liés :<ul>${v.risques.map(r => `<li>${r}</li>`).join('')}</ul>Vous justifierez juridiquement vos réponses.`, k: v.r },
      { id: 'p1q2', c: 'b2c1', m: 25, q: `<b>Rédaction contractuelle.</b> Rédigez une des clauses suivantes :<ul>${v.clauses.map(r => `<li>${r[0]}</li>`).join('')}</ul>La clause devra être juridiquement structurée et adaptée au contexte de l'opération.`, k: v.cl, lib: v.clauses.map(r => r[1]) }] },
    { t: `Éléments statutaires`, intro: v.statIntro, qs: [
      { id: 'p2q1', c: 'b2c3', m: 8, q: v.sq1 || `Expliquez l'intérêt d'une modification de l'objet social.`, k: v.s1 },
      { id: 'p2q2', c: 'b2c3', m: 12, q: `Proposez une rédaction simplifiée d'un nouvel objet social intégrant :<ul>${v.objet.map(r => `<li>${r}</li>`).join('')}</ul>`, k: v.s2, mod: v.objMod },
      { id: 'p2q3', c: 'b2c3', m: 15, q: v.sq3 || `Indiquez les principales formalités juridiques nécessaires.`, k: v.s3 }] },
    { t: `Procédure de suivi des contrats`, intro: v.procIntro, qs: [
      { id: 'p3q1', c: 'b2c4', m: 25, q: `Proposez une procédure simplifiée de suivi des contrats. Votre réponse devra notamment envisager :<ul><li>la centralisation des contrats ;</li><li>le suivi des échéances ;</li><li>la validation interne ;</li><li>la gestion des renouvellements.</li></ul>`, k: [...PROC, ...v.p1] },
      { id: 'p3q2', c: 'b2c5', m: 15, q: `Proposez au moins quatre indicateurs (KPI) permettant de suivre efficacement les contrats.`, k: [...KPI, ...v.p2] }] },
    { t: `Dépôt de marque`, intro: v.marqueIntro, qs: [
      { id: 'p4q1', c: 'b2c6', m: 12, q: `Expliquez l'intérêt d'un dépôt de marque à l'échelle européenne.`, k: v.m1 },
      { id: 'p4q2', c: 'b2c6', m: 12, q: `Identifiez les principales précautions à prendre avant le dépôt.`, k: [...MARQUE_PREC, ...v.m2] },
      { id: 'p4q3', c: 'b2c6', m: 11, q: `Proposez les classes de produits et services susceptibles d'être pertinentes.`, k: v.m3 }] },
    { t: `Stratégie de protection des actifs numériques`, qs: [
      { id: 'p5q1', c: 'b2c7', m: 45, q: `Rédigez une note structurée présentant les mesures juridiques, techniques et organisationnelles à mettre en œuvre afin de protéger :<ul>${v.actifs.map(r => `<li>${r}</li>`).join('')}</ul>`, k: [...ACTIFS, ...v.n] }] }
  ];
  const ACT = [`les logiciels ;`, `les données clients ;`, `les accès numériques ;`, `les noms de domaine ;`, `les comptes professionnels ;`, `les informations stratégiques de l'entreprise.`];
  const CLAUSE_CRIT = [
    `Objet et définitions | La clause dit ce qu'elle couvre et définit ses termes clés, avec les noms des parties du sujet (jamais « le prestataire » dans l'abstrait).`,
    `Obligations précises et vérifiables | Qui fait quoi, dans quel délai, avec quelle preuve. Éviter « s'efforcera de » quand une obligation de résultat est attendue.`,
    `Durée et limites | Durée déterminée, exceptions, sort de l'obligation après la fin du contrat. Un engagement perpétuel est prohibé (art. 1210 C. civ.).`,
    `Sanction | Clause pénale, résiliation ou garantie. Le juge peut modérer ou augmenter une pénalité manifestement excessive ou dérisoire (art. 1231-5 C. civ.).`,
    `Adaptation au cas | La clause répond à un risque relevé à la question 1. Annoncez ce lien en une phrase avant de rédiger.`
  ];
  const UE1 = n => `Une seule procédure pour 27 États | Un dépôt unique auprès de l'EUIPO donne un titre unitaire de 10 ans, renouvelable indéfiniment. ${n}`;
  const UE2 = `Territorialité | Une marque française ne protège qu'en France (principe de territorialité) : un tiers pourrait déposer le même signe ailleurs et bloquer l'expansion.`;
  const UE3 = `Coût maîtrisé | 850 € pour la première classe, 50 € pour la deuxième, 150 € à partir de la troisième (taxes EUIPO) : bien moins qu'une série de dépôts nationaux.`;
  const UE4 = `Limite à signaler | Le titre est unitaire : une antériorité dans un seul État membre peut faire tomber toute la demande (elle reste transformable en dépôts nationaux). Le délai d'opposition est de 3 mois, et la marque est exposée à la déchéance après 5 ans sans usage sérieux.`;

  SUJETS.push({
    id: 'b2-kinelo', b: 2, t: `Medivia rachète Kinelo`, sect: `Santé numérique`, op: `Cession de 100 % des parts d'une SARL`,
    ctx: `<p>La société française MEDIVIA, spécialisée dans la distribution de matériel médical, souhaite acquérir la société KINELO, éditrice d'une application de rééducation à distance destinée aux kinésithérapeutes et à leurs patients.</p><p>KINELO connaît une forte croissance mais présente plusieurs fragilités juridiques et organisationnelles. MEDIVIA souhaite sécuriser l'acquisition avant la signature définitive.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'assister MEDIVIA dans l'analyse et la sécurisation juridique de l'opération.</p>`,
    docs: [
      [`Présentation simplifiée des sociétés`, `<h4>MEDIVIA</h4><ul><li>SAS au capital de 3 500 000 €</li><li>Activité : distribution de matériel médical</li><li>Siège social : Nantes</li><li>Présence en France et en Belgique</li></ul><h4>KINELO</h4><ul><li><b>SARL</b> au capital de 60 000 €, trois associés personnes physiques</li><li>Activité : édition d'une application de rééducation à distance</li><li>Siège social : Rennes</li><li>22 salariés</li></ul>`],
      [`Extrait du projet d'acquisition`, `<p>MEDIVIA envisage :</p><ul><li>le rachat de 100 % des parts sociales de KINELO ;</li><li>l'intégration de l'application à son offre de matériel connecté ;</li><li>le déploiement en Belgique, en Espagne et en Italie.</li></ul><p>Points d'attention :</p><ul><li>l'un des trois associés hésite à céder ses parts ;</li><li>l'algorithme de suivi des mouvements a été conçu par un étudiant stagiaire puis par un développeur indépendant ;</li><li>les données des patients sont hébergées chez un prestataire cloud généraliste, sans certification particulière ;</li><li>la marque KINELO n'est déposée qu'en France, depuis quatre mois.</li></ul>`],
      [`Extrait du contrat d'abonnement KINELO`, `<p>« KINELO fournit au praticien un accès à l'application pour une durée de 36 mois, renouvelable tacitement pour la même durée.</p><p>KINELO ne garantit ni la disponibilité ni l'exactitude des mesures affichées.</p><p>Le praticien est seul responsable des données de ses patients.</p><p>En tout état de cause, la responsabilité de KINELO est limitée à 100 €.</p><p>Le contrat est résilié de plein droit en cas de changement de contrôle de KINELO, sauf accord écrit du praticien. »</p>`],
      [`Situation des actifs numériques`, `<ul><li>Le site www.kinelo-app.com, dont le nom de domaine est enregistré au nom personnel du gérant ;</li><li>des comptes sur trois réseaux sociaux, gérés par une agence ;</li><li>une base de 4 800 praticiens et 61 000 patients ;</li><li>une application mobile et son algorithme ;</li><li>des mots de passe d'administration partagés par messagerie.</li></ul>`],
      [`Projet de développement`, `<p>Après l'acquisition, MEDIVIA souhaite :</p><ul><li>vendre un abonnement associant matériel et application ;</li><li>développer un module d'intelligence artificielle d'aide à la rééducation ;</li><li>exploiter les données d'usage pour améliorer ses produits.</li></ul>`]],
    parts: parts({
      risques: [`aux contrats commerciaux ;`, `aux prestations numériques ;`, `à la propriété intellectuelle ;`, `à la limitation de responsabilité.`],
      clauses: [[`clause de confidentialité ;`, 'confidentialite'], [`clause de cession de droits de propriété intellectuelle ;`, 'cession-pi'], [`clause de médiation préalable ;`, 'mediation'], [`clause de cybersécurité.`, 'cyber']],
      r: [
        `Clause de changement de contrôle | C'est le risque majeur du dossier : le rachat déclenche la résiliation de plein droit des abonnements, donc la perte du chiffre d'affaires acheté. À traiter avant le closing : accord écrit des praticiens les plus importants, condition suspensive, ajustement du prix.`,
        `Reconduction de 36 mois | Durée longue et tacite reconduction pour la même durée. Des praticiens libéraux peuvent invoquer le déséquilibre significatif dans un contrat d'adhésion (art. 1171 C. civ.) ; selon les cas, l'article L. 221-3 C. conso. étend certaines protections aux petits professionnels.`,
        `Plafond de 100 € | Un plafond dérisoire prive de sa substance l'obligation essentielle : la clause est réputée non écrite (art. 1170 C. civ. ; dans l'esprit de Com., 22 oct. 1996, Chronopost, et Com., 29 juin 2010, Faurecia). Elle est aussi écartée en cas de dol ou de faute lourde (art. 1231-3 C. civ.).`,
        `Exclusion de garantie sur les mesures | Refuser toute garantie d'exactitude contredit l'objet même du service. De plus, un logiciel à finalité médicale peut relever du règlement (UE) 2017/745 sur les dispositifs médicaux (marquage CE) : qualification à vérifier en priorité.`,
        `Titularité de l'algorithme | Pas de cession automatique pour un indépendant : il faut un écrit précisant chaque droit cédé, l'étendue, la destination, le lieu et la durée (art. L. 131-3 CPI). Pour le salarié, les droits patrimoniaux sur le logiciel sont dévolus à l'employeur (art. L. 113-9) ; pour le stagiaire accueilli par convention, l'article L. 113-9-1 pose des conditions à vérifier.`,
        `Données de santé et cloud | Données sensibles (art. 9 RGPD). L'hébergement pour le compte de tiers exige un hébergeur certifié (art. L. 1111-8 CSP) : le prestataire généraliste non certifié crée une non-conformité immédiate. Le contrat de sous-traitance de l'article 28 RGPD doit aussi être contrôlé.`,
        `Conséquence pour l'acquéreur | La cession de parts ne change pas le cocontractant : KINELO conserve tous ses passifs. D'où audit préalable, conditions suspensives, garantie d'actif et de passif et séquestre d'une partie du prix.`],
      cl: CLAUSE_CRIT,
      statIntro: `MEDIVIA souhaite modifier les statuts de KINELO après l'acquisition afin d'intégrer le développement d'activités nouvelles.`,
      objet: [`Les logiciels et applications de santé`, `La vente et la location de matériel connecté`, `L'analyse de données`],
      s1: [
        `Sécuriser les pouvoirs du gérant | L'objet social délimite l'activité. Dans une SARL, la société reste engagée envers les tiers même hors objet, sauf si le tiers le savait (art. L. 223-18 C. com.), mais le gérant engage sa responsabilité envers la société.`,
        `Rendre l'activité réelle conforme aux statuts | La vente de matériel et l'analyse de données ne figurent pas dans l'objet actuel d'éditeur. L'aligner rassure banques, assureurs et partenaires.`,
        `Anticiper sans tout permettre | Un objet trop étroit oblige à remodifier ; un objet trop vague perd son rôle de limite et doit rester licite et déterminé.`],
      s2: [
        `Les trois activités demandées figurent | Logiciels, matériel, analyse de données : une ligne par activité.`,
        `Activités connexes | Formule finale couvrant les opérations se rattachant directement ou indirectement à l'objet.`,
        `Réserve réglementaire | Mention du respect des règles applicables aux données de santé et aux dispositifs médicaux : c'est l'adaptation au cas.`],
      objMod: `« La société a pour objet, en France et à l'étranger : la conception, l'édition et l'exploitation de logiciels et d'applications dans le domaine de la santé et de la rééducation ; la vente, la location et la maintenance de matériels connectés ; la collecte, le traitement et l'analyse de données, dans le respect de la réglementation applicable, notamment aux données de santé ; et, plus généralement, toutes opérations se rattachant directement ou indirectement à cet objet ou susceptibles d'en faciliter la réalisation. »`,
      s3: [
        `Identifier la forme : SARL devenue unipersonnelle | Après rachat de 100 % des parts, KINELO est une EURL : l'associé unique MEDIVIA décide seul et sa décision est consignée dans un registre (art. L. 223-31 C. com.).`,
        `Règle de majorité si un associé reste | Si l'associé hésitant ne cède pas, la modification relève de l'assemblée extraordinaire : majorité des deux tiers des parts des associés présents ou représentés, avec un quorum d'un quart puis d'un cinquième (art. L. 223-30, SARL constituées depuis août 2005).`,
        `Agrément lors de la cession | En amont, la cession de parts à un tiers exige l'agrément de la majorité des associés représentant au moins la moitié des parts, sauf majorité statutaire plus forte (art. L. 223-14).`,
        `Publicité | Procès-verbal ou décision, mise à jour des statuts, avis dans un support d'annonces légales, dépôt sur le guichet unique de l'INPI dans le mois, inscription modificative au RCS et avis au BODACC.`,
        `Information des salariés | 22 salariés : la vente de plus de 50 % des parts impose l'information préalable (art. L. 23-10-1 s. C. com.). La loi du 26 mai 2026 a ramené le délai à un mois et le plafond de l'amende civile à 0,5 % du prix ; vérifier le rôle du CSE.`],
      procIntro: `MEDIVIA constate que KINELO ne dispose d'aucune procédure claire de gestion contractuelle.`,
      p1: [`Adaptation au cas | Commencer par les contrats comportant la clause de changement de contrôle : liste, relance des praticiens, suivi des accords écrits reçus avant le closing.`],
      p2: [`Indicateur propre au cas | Part du chiffre d'affaires d'abonnement couverte par un accord écrit sur le changement de contrôle, cible fixée dans la condition suspensive (par exemple 90 %).`],
      marqueIntro: `La société KINELO exploite sa marque mais ne dispose que d'un dépôt français, effectué il y a quatre mois.`,
      m1: [UE1(`KINELO vise la Belgique, l'Espagne et l'Italie : trois pays couverts d'un coup.`), UE2,
        `Priorité unioniste : le détail qui compte | Le dépôt français date de quatre mois : il reste deux mois pour revendiquer la priorité de 6 mois (Convention d'Union de Paris). Le dépôt européen prendra alors la date du dépôt français.`, UE3, UE4],
      m2: [`Calendrier | La recherche d'antériorités doit être lancée tout de suite pour déposer avant l'expiration du délai de priorité.`],
      m3: [
        `Classe 9 | Logiciels et applications téléchargeables, appareils de mesure : cœur de l'activité.`,
        `Classe 42 | Conception de logiciels, logiciel en tant que service (SaaS), hébergement et analyse de données.`,
        `Classe 44 | Services médicaux et de rééducation à distance.`,
        `Classe 10 | Appareils médicaux et de rééducation, en raison du projet d'offre combinée.`,
        `Justification par l'usage | Relier chaque classe à une activité actuelle ou projetée. Viser des classes sans usage expose à la déchéance après 5 ans.`],
      actifs: ACT,
      n: [
        `Logiciels et algorithme | Régulariser les cessions du stagiaire et de l'indépendant avant la signature ; déposer le code (APP ou e-Soleau) pour dater la création ; contrôler les licences open source.`,
        `Données de santé | Migration vers un hébergeur certifié, analyse d'impact (art. 35 RGPD), DPO (art. 37), registre (art. 30), chiffrement, information des patients. La réutilisation des données pour améliorer les produits est une nouvelle finalité à justifier.`,
        `Nom de domaine du gérant | kinelo-app.com est au nom personnel du gérant : en faire une condition du closing (acte de cession et transfert chez le bureau d'enregistrement).`,
        `Module d'intelligence artificielle | Qualifier le système au regard du règlement (UE) 2024/1689. Depuis le règlement « omnibus » de 2026, les obligations « haut risque » sont reportées au 2 décembre 2027 (annexe III) et au 2 août 2028 (produits réglementés).`]
    })
  });

  SUJETS.push({
    id: 'b2-solena', b: 2, t: `Altivert absorbe Solena`, sect: `Énergie et objets connectés`, op: `Fusion-absorption`,
    ctx: `<p>La société ALTIVERT, spécialisée dans l'installation d'équipements de performance énergétique, souhaite absorber la société SOLENA, éditrice d'une plateforme de pilotage de la consommation des bâtiments.</p><p>Les dirigeants ont retenu le principe d'une <b>fusion-absorption</b> : SOLENA disparaîtra et son patrimoine sera transmis à ALTIVERT. Plusieurs fragilités ont été relevées.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'assister ALTIVERT dans l'analyse et la sécurisation juridique de l'opération.</p>`,
    docs: [
      [`Présentation simplifiée des sociétés`, `<h4>ALTIVERT</h4><ul><li>SAS au capital de 5 000 000 €</li><li>Activité : installation d'équipements énergétiques</li><li>Siège social : Grenoble</li><li>140 salariés, CSE en place</li></ul><h4>SOLENA</h4><ul><li>SAS au capital de 200 000 €, quatre associés</li><li>Activité : plateforme et boîtiers connectés de pilotage énergétique</li><li>Siège social : Montpellier</li><li>31 salariés</li></ul>`],
      [`Extrait du projet de fusion`, `<p>Le projet prévoit :</p><ul><li>la transmission de l'ensemble du patrimoine de SOLENA à ALTIVERT ;</li><li>l'échange des actions SOLENA contre des actions ALTIVERT ;</li><li>la reprise de la marque SOLENA pour toute l'offre numérique du groupe.</li></ul><p>Points d'attention :</p><ul><li>le contrat avec le principal client, une foncière, a été conclu « en considération de la personne de SOLENA » ;</li><li>SOLENA a souscrit un prêt bancaire de 400 000 € ;</li><li>le procédé de régulation des boîtiers n'est pas breveté, mais il a été présenté à un salon professionnel il y a huit mois ;</li><li>l'hébergeur cloud facture des frais de sortie élevés.</li></ul>`],
      [`Extrait du contrat commercial de SOLENA`, `<p>« Le présent contrat est conclu en considération de la personne de SOLENA et ne peut être cédé ou transmis, sous quelque forme que ce soit, sans l'accord préalable du client.</p><p>Les données produites par les boîtiers sont la propriété exclusive de SOLENA, le client s'interdisant d'en demander communication.</p><p>SOLENA s'engage à une disponibilité de 99,9 % de la plateforme.</p><p>La responsabilité de SOLENA est exclue pour tout dommage, y compris en cas de faute. »</p>`],
      [`Situation des actifs numériques`, `<ul><li>Le site www.solena-energie.fr, qui expire dans cinq semaines ;</li><li>une plateforme développée par des salariés, avec des briques open source non répertoriées ;</li><li>les relevés de consommation de 900 bâtiments, dont des logements ;</li><li>3 200 boîtiers connectés installés chez des clients ;</li><li>un compte professionnel sur un réseau social, créé avec l'adresse personnelle d'une ancienne salariée.</li></ul>`],
      [`Projet de développement`, `<p>Après la fusion, ALTIVERT souhaite :</p><ul><li>commercialiser la plateforme en Allemagne et en Espagne ;</li><li>vendre des prévisions de consommation à des fournisseurs d'énergie ;</li><li>afficher des engagements environnementaux chiffrés.</li></ul>`]],
    parts: parts({
      risques: [`aux contrats commerciaux et à leur transmission ;`, `aux prestations numériques ;`, `à la propriété intellectuelle ;`, `à la limitation de responsabilité.`],
      clauses: [[`clause de transmission du contrat en cas de restructuration ;`, 'changement'], [`clause de confidentialité ;`, 'confidentialite'], [`clause de limitation de responsabilité ;`, 'limitation'], [`clause de cybersécurité.`, 'cyber']],
      r: [
        `Transmission universelle et contrat intuitu personae | La fusion transmet de plein droit tout le patrimoine de l'absorbée (art. L. 236-3 C. com.). Mais le contrat de la foncière est conclu en considération de la personne et interdit la transmission « sous quelque forme que ce soit » : l'accord préalable du client doit être obtenu avant la réalisation.`,
        `Passif transmis | ALTIVERT reprend aussi les dettes, les litiges et le prêt de 400 000 €. Les créanciers non obligataires peuvent former opposition dans les 30 jours de la publicité du projet ; le contrat de prêt peut prévoir l'exigibilité anticipée : à relire.`,
        `Données des boîtiers | La clause qui réserve les données à SOLENA et interdit au client d'y accéder heurte le règlement (UE) 2023/2854 sur les données (Data Act), applicable depuis le 12 septembre 2025 : l'utilisateur d'un produit connecté a un droit d'accès aux données qu'il génère. S'y ajoute le RGPD pour les logements.`,
        `Dépendance à l'hébergeur | Le Data Act encadre aussi le changement de fournisseur cloud et prévoit la suppression progressive des frais de sortie (au 12 janvier 2027). Argument de renégociation immédiat.`,
        `Exclusion totale de responsabilité | Exclure toute responsabilité « y compris en cas de faute » vide de sa substance l'engagement de disponibilité de 99,9 % : clause réputée non écrite (art. 1170 C. civ.), inopérante en cas de dol ou de faute lourde (art. 1231-3).`,
        `Procédé non breveté et divulgué | La présentation au salon il y a huit mois détruit en principe la nouveauté (art. L. 611-11 CPI) : le brevet est compromis, et ce qui a été montré n'est plus secret. Restent le secret sur ce qui n'a pas été divulgué et le droit d'auteur sur le logiciel.`,
        `Logiciel et open source | Les droits sur le logiciel créé par les salariés appartiennent à l'employeur (art. L. 113-9 CPI) et suivent la fusion. En revanche, certaines licences open source imposent de communiquer le code : audit nécessaire.`],
      cl: CLAUSE_CRIT,
      statIntro: `ALTIVERT, société absorbante, doit adapter ses propres statuts pour intégrer les activités numériques de SOLENA.`,
      objet: [`Les plateformes et logiciels de pilotage énergétique`, `Les objets connectés`, `L'analyse de données de consommation`],
      s1: [
        `Accueillir l'activité transmise | SOLENA disparaît sans liquidation : son activité sera exercée par ALTIVERT, dont l'objet est limité à l'installation d'équipements. C'est donc l'objet de l'absorbante qu'il faut modifier.`,
        `Sécuriser les actes du président | La SAS est engagée envers les tiers même par les actes hors objet, sauf si le tiers le savait (art. L. 227-6 C. com.), mais le président s'expose à une action de la société.`,
        `Crédibilité et assurance | L'objet inscrit conditionne la lecture du dossier par les assureurs, les banques et les donneurs d'ordre.`],
      s2: [`Les trois activités demandées figurent | Logiciels, objets connectés, analyse de données.`, `L'activité historique est conservée | On complète l'objet d'ALTIVERT, on ne le remplace pas.`, `Activités connexes | Formule finale, plus la prise de participation dans des sociétés au même objet.`],
      objMod: `« La société a pour objet, en France et à l'étranger : l'étude, la fourniture, l'installation et la maintenance d'équipements de performance énergétique ; la conception, l'édition et l'exploitation de logiciels et de plateformes de pilotage de l'énergie ; la fabrication, la vente et la location d'objets connectés ; la collecte, l'analyse et la valorisation de données de consommation, dans le respect des droits des utilisateurs ; la prise de participation dans toute entreprise ayant un objet similaire ou connexe ; et toutes opérations s'y rattachant directement ou indirectement. »`,
      sq3: `Indiquez les principales formalités juridiques nécessaires à la fusion et à la modification des statuts.`,
      s3: [
        `Projet de fusion et publicité | Traité de fusion arrêté par les dirigeants (motifs, évaluation, parité d'échange, date d'effet), déposé au greffe et publié au moins 30 jours avant les décisions (art. L. 236-1 s. C. com.).`,
        `Contrôle | Commissaire à la fusion et, le cas échéant, commissaire aux apports, sauf dispense décidée à l'unanimité dans les conditions légales.`,
        `Information-consultation du CSE | À consulter avant la décision définitive (art. L. 2312-8 C. trav.). Les contrats de travail des 31 salariés sont transférés de plein droit (art. L. 1224-1 C. trav.).`,
        `Décisions collectives | Dans une SAS, la fusion et l'augmentation de capital relèvent obligatoirement d'une décision collective des associés (art. L. 227-9 C. com.), aux conditions prévues par les statuts, dans chacune des deux sociétés.`,
        `Publicité finale | Procès-verbaux, statuts à jour, annonces légales, guichet unique de l'INPI dans le mois, inscription modificative d'ALTIVERT, radiation de SOLENA, BODACC. Puis inscription du changement de titulaire de la marque au registre pour l'opposer aux tiers (art. L. 714-7 CPI).`],
      procIntro: `ALTIVERT constate que SOLENA ne dispose d'aucune procédure claire de gestion contractuelle.`,
      p1: [`Adaptation au cas | Classer d'abord les contrats en trois colonnes : transmis de plein droit, accord du cocontractant nécessaire, à renégocier. Ce tri doit être terminé avant les décisions collectives.`],
      p2: [`Indicateur ESG | Le projet affiche des engagements environnementaux : part des contrats fournisseurs comportant une clause environnementale vérifiable. Le référentiel de la certification cite expressément les enjeux ESG.`],
      marqueIntro: `La marque SOLENA, déposée uniquement en France il y a trois ans, doit devenir la marque de toute l'offre numérique du groupe.`,
      m1: [UE1(`L'Allemagne et l'Espagne sont couvertes dès le dépôt.`), UE2,
        `Priorité expirée, ancienneté possible | Le dépôt français a trois ans : la priorité de 6 mois est perdue. En revanche, le titulaire peut revendiquer l'ancienneté de sa marque française lors du dépôt européen (art. 39 du règlement (UE) 2017/1001).`, UE3, UE4],
      m2: [`Le bon déposant | Après la fusion, seul ALTIVERT existe : le dépôt doit être fait à son nom ou transféré, faute de quoi le titulaire serait une société radiée.`],
      m3: [
        `Classe 9 | Boîtiers connectés, capteurs, logiciels téléchargeables.`, `Classe 42 | Plateforme SaaS, conseil et audit en matière d'énergie, analyse technique de données.`,
        `Classe 37 | Installation et maintenance d'équipements : activité d'ALTIVERT.`, `Classe 35 | Analyse de données commerciales, si la vente de prévisions à des fournisseurs est confirmée.`,
        `Justification par l'usage | Relier chaque classe à une activité et éviter les dépôts de précaution, exposés à la déchéance.`],
      actifs: ACT,
      n: [
        `Logiciels et boîtiers | Inventaire des composants open source, dépôt du code, gestion des mises à jour. Le règlement (UE) 2024/2847 sur la cyberrésilience impose progressivement des exigences de sécurité aux produits numériques : signalement des vulnérabilités depuis septembre 2026, essentiel des obligations en décembre 2027.`,
        `Données de consommation | Dans les logements, le relevé fin révèle les habitudes de vie : base légale, minimisation, durée de conservation, analyse d'impact. La vente de prévisions suppose une anonymisation réelle ou un fondement distinct.`,
        `Urgences à J+0 | Renouveler le nom de domaine qui expire dans cinq semaines et récupérer le compte créé avec l'adresse d'une ancienne salariée.`,
        `Engagements environnementaux | Une allégation chiffrée doit être prouvée, sous peine de pratique commerciale trompeuse (art. L. 121-2 C. conso.) : dossier de preuve conservé.`]
    })
  });

  SUJETS.push({
    id: 'b2-stylia', b: 2, t: `Maison Oriane entre chez Stylia`, sect: `Cosmétique et intelligence artificielle`, op: `Prise de contrôle à 80 % d'une SAS`,
    ctx: `<p>La société MAISON ORIANE, spécialisée dans la vente en ligne de produits cosmétiques, souhaite acquérir 80 % du capital de la start-up STYLIA, éditrice d'une application d'essayage virtuel de maquillage utilisant l'intelligence artificielle.</p><p>Le fondateur de STYLIA conservera 20 % des actions et la direction technique. Plusieurs fragilités ont été relevées.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'assister MAISON ORIANE dans l'analyse et la sécurisation juridique de l'opération.</p>`,
    docs: [
      [`Présentation simplifiée des sociétés`, `<h4>MAISON ORIANE</h4><ul><li>SAS au capital de 1 200 000 €</li><li>Activité : vente en ligne de cosmétiques</li><li>Siège social : Paris</li><li>Livraisons dans huit pays européens</li></ul><h4>STYLIA</h4><ul><li>SAS au capital de 45 000 €</li><li>Activité : application d'essayage virtuel</li><li>Siège social : Lille</li><li>9 salariés</li></ul>`],
      [`Extrait du projet d'acquisition`, `<p>MAISON ORIANE envisage :</p><ul><li>l'achat de 80 % des actions, le fondateur gardant 20 % ;</li><li>l'intégration de l'application à son site ;</li><li>le lancement d'une offre payante pour d'autres marques.</li></ul><p>Points d'attention :</p><ul><li>aucun pacte d'associés n'est prévu ;</li><li>le logo et l'interface ont été créés par une graphiste indépendante, payée sur simple facture ;</li><li>le modèle d'IA a été entraîné avec des photographies récupérées en ligne ;</li><li>des partenariats avec des influenceuses ont été conclus par messagerie.</li></ul>`],
      [`Extrait des conditions de STYLIA avec les marques`, `<p>« STYLIA peut modifier ses tarifs et les fonctionnalités à tout moment, sans préavis.</p><p>Le contrat est conclu pour 24 mois et se renouvelle tacitement.</p><p>La marque garantit STYLIA contre toute réclamation, quelle qu'en soit la cause.</p><p>STYLIA n'est tenue à aucun engagement de disponibilité et sa responsabilité est limitée à un mois d'abonnement. »</p>`],
      [`Situation des actifs numériques`, `<ul><li>Le nom de domaine essayage-beaute.com, exploité par STYLIA ;</li><li>le nom stylia.com, enregistré il y a deux mois par un ancien prestataire, qui propose de le revendre 25 000 € ;</li><li>une base de 210 000 comptes utilisateurs, avec photographies du visage ;</li><li>un compte de 180 000 abonnés ouvert au nom du fondateur ;</li><li>le code source hébergé sur le compte personnel du fondateur.</li></ul>`],
      [`Projet de développement`, `<p>Après l'acquisition, MAISON ORIANE souhaite :</p><ul><li>déposer « ESSAYAGE BEAUTÉ » comme marque européenne ;</li><li>proposer des recommandations de produits personnalisées ;</li><li>ouvrir la plateforme à des marques concurrentes.</li></ul>`]],
    parts: parts({
      risques: [`aux contrats commerciaux ;`, `aux prestations numériques ;`, `à la propriété intellectuelle ;`, `à la limitation de responsabilité.`],
      clauses: [[`clause de cession de droits de propriété intellectuelle ;`, 'cession-pi'], [`clause de non-concurrence du fondateur ;`, 'non-concurrence'], [`clause de médiation préalable ;`, 'mediation'], [`clause de protection des données personnelles.`, 'donnees']],
      r: [
        `Modification unilatérale du prix et du service | Le pouvoir de tout modifier sans préavis crée un déséquilibre : art. 1171 C. civ. dans un contrat d'adhésion, art. L. 442-1 I, 2° C. com. entre partenaires commerciaux. Prévoir préavis, motif et faculté de résiliation.`,
        `Garantie générale à la charge du client | Garantir STYLIA contre toute réclamation « quelle qu'en soit la cause », y compris ses propres fautes, aggrave ce déséquilibre et fragilise les contrats rachetés.`,
        `Plafond d'un mois d'abonnement | Combiné à l'absence de tout engagement de disponibilité, il prive l'obligation essentielle de sa substance (art. 1170 C. civ.). Il tombe en cas de dol ou de faute lourde (art. 1231-3) et n'est pas opposable aux utilisateurs dont les données sont concernées (art. 82 RGPD).`,
        `Logo et interface | Une facture ne vaut pas cession : sans écrit conforme à l'article L. 131-3 CPI, la graphiste garde ses droits. Risque de contrefaçon et blocage du dépôt de marque.`,
        `Données d'entraînement de l'IA | Photographies protégées par le droit d'auteur et le droit à l'image, et données personnelles. L'exception de fouille de textes et de données (art. L. 122-5-3 CPI) suppose un accès licite et l'absence d'opposition du titulaire. Garantie spécifique à exiger du cédant.`,
        `Influenceuses | La loi n° 2023-451 du 9 juin 2023 impose un contrat écrit au-delà d'un seuil réglementaire et l'affichage de l'intention commerciale ; l'annonceur et l'influenceuse sont solidairement responsables des dommages causés aux tiers.`,
        `Associé minoritaire à 20 % | Sans pacte : pas de règle de sortie, de non-concurrence ni de départ. Prévoir inaliénabilité temporaire, préemption, sortie conjointe et forcée, clause de départ (« leaver ») et engagement de présence.`],
      cl: CLAUSE_CRIT,
      statIntro: `MAISON ORIANE souhaite modifier les statuts de STYLIA après l'acquisition afin d'intégrer le développement d'activités numériques nouvelles.`,
      objet: [`Les logiciels et l'intelligence artificielle`, `Les services numériques aux marques`, `L'analyse de données`],
      s1: [
        `Couvrir le nouveau modèle | L'offre payante aux marques et les recommandations dépassent la simple édition d'une application.`,
        `Pouvoirs du président | La SAS est engagée même hors objet, sauf tiers de mauvaise foi (art. L. 227-6 C. com.) ; le président répond du dépassement envers la société.`,
        `Protéger le minoritaire et l'acquéreur | L'objet fixe la limite de ce que chacun a accepté : utile en cas de désaccord avec le fondateur.`],
      s2: [`Les trois activités demandées figurent | Logiciels et IA, services aux marques, analyse de données.`, `Formulation ni trop étroite ni illimitée | Éviter « toutes activités numériques » sans autre précision.`, `Activités connexes | Formule finale classique.`],
      objMod: `« La société a pour objet, en France et à l'étranger : la conception, l'édition et l'exploitation de logiciels, d'applications et de systèmes d'intelligence artificielle, notamment d'essayage virtuel ; la fourniture de services numériques, de conseil et de promotion aux marques ; la collecte, le traitement et l'analyse de données, dans le respect de la réglementation relative aux données personnelles ; et toutes opérations se rattachant directement ou indirectement à cet objet. »`,
      s3: [
        `Lire les statuts d'abord | Dans une SAS, ce sont les statuts qui fixent les conditions de leur propre modification. L'objet social ne figure pas dans la liste des décisions obligatoirement collectives de l'article L. 227-9 C. com. : attention à ne pas réciter la règle de la SARL.`,
        `Minorité de blocage | Avec 20 %, le fondateur peut bloquer si les statuts exigent une majorité supérieure à 80 % ou l'unanimité. À vérifier avant la signature.`,
        `Décision et statuts à jour | Convocation selon les statuts, décision des associés, procès-verbal, statuts certifiés conformes.`,
        `Publicité | Avis dans un support d'annonces légales, dépôt sur le guichet unique de l'INPI dans le mois, inscription modificative au RCS, BODACC.`,
        `Formalités de la cession elle-même | Ordre de mouvement et inscription en compte, droits d'enregistrement de 0,1 % sur les actions, déclaration du bénéficiaire effectif, information préalable des salariés (cession de plus de 50 %).`],
      procIntro: `MAISON ORIANE constate que STYLIA ne dispose d'aucune procédure claire de gestion contractuelle.`,
      p1: [`Adaptation au cas | Régulariser par écrit les accords conclus par messagerie (influenceuses, graphiste) et interdire toute commande sans contrat signé.`],
      p2: [`Indicateur propre au cas | Part des créations (visuels, code, contenus) couvertes par une cession de droits écrite, cible 100 %.`],
      marqueIntro: `La société STYLIA exploite son nom commercialement et dispose d'un dépôt français de la marque « STYLIA ». MAISON ORIANE envisage aussi de déposer « ESSAYAGE BEAUTÉ ».`,
      m1: [UE1(`MAISON ORIANE livre déjà dans huit pays européens.`), UE2, UE3, UE4],
      m2: [
        `« ESSAYAGE BEAUTÉ » est descriptif | Le signe désigne directement la caractéristique du service : refus probable pour défaut de distinctivité (art. 7 § 1 b) et c)). Conseil : déposer STYLIA, et n'utiliser l'autre expression que comme accroche ou dans un logo distinctif.`,
        `Logo | Ne pas déposer le logo avant la cession écrite des droits de la graphiste.`],
      m3: [
        `Classe 9 | Application téléchargeable et logiciels d'essayage virtuel.`, `Classe 42 | SaaS, conception de logiciels, intelligence artificielle.`, `Classe 35 | Publicité, services rendus aux marques, vente en ligne.`,
        `Classe 3 | Cosmétiques : seulement si des produits sont vendus sous la marque STYLIA.`, `Justification par l'usage | Relier chaque classe à une activité actuelle ou projetée du document 5.`],
      actifs: ACT,
      n: [
        `Code source et compte du fondateur | Transfert sur un compte de la société avant le closing, avec journal d'accès ; cession des droits du fondateur s'il n'était pas salarié (le mandataire social ne relève pas de l'article L. 113-9 CPI).`,
        `Nom stylia.com | Procédure UDRP devant l'OMPI : trois conditions cumulatives, soit un nom identique ou semblable à la marque, l'absence de droit ou d'intérêt légitime, l'enregistrement et l'usage de mauvaise foi. L'offre de revente à 25 000 € est un indice fort. Ne pas payer dans la précipitation.`,
        `Photographies du visage | Données personnelles, et données biométriques au sens de l'article 9 RGPD si elles servent à identifier la personne de façon unique : qualification à discuter. Traitement local sur le téléphone, conservation courte, analyse d'impact.`,
        `Intelligence artificielle | Transparence envers les utilisateurs (art. 50 du règlement (UE) 2024/1689, applicable depuis août 2026) et documentation des données d'entraînement.`]
    })
  });

  const b = (id, m, c, q, k, mod, lib) => ({ id, m, c, q, k, mod, lib });
  SUJETS.push({
    id: 'b2-blanc', b: 2, blanc: true, t: `Épreuve blanche ESAM : Nova Retail et Digilink`, sect: `Logiciel de gestion de stocks`, op: `Rachat de 100 % d'une SAS`,
    ctx: `<p>C'est l'épreuve blanche fournie par l'école. <b>L'énoncé n'est pas reproduit ici</b> : ouvrez « EC2 BLANCHE.pdf » dans votre dossier partagé (EC BLANC BLOC 2 ET 3), puis composez dans cette copie.</p><p>Le corrigé est une proposition d'entraînement, pas un corrigé officiel de l'école.</p>`,
    docs: [[`Repères pour la relecture`, `<p>Quatre faits commandent l'essentiel des points :</p><ul><li>des développeurs indépendants sans cession écrite ;</li><li>une responsabilité plafonnée à trois mois de versements ;</li><li>une marque déposée seulement en France ;</li><li>des prestataires cloud étrangers et une cybersécurité incomplète.</li></ul>`]],
    parts: [
      { t: `Analyse contractuelle`, qs: [
        b('p1q1', 40, 'b2c2', `<b>Question 1.</b> Analyse des risques contractuels (quatre familles de risques).`, [
          `Contrats non centralisés | Impossible de mesurer les engagements achetés : reconductions, pénalités, clauses de changement de contrôle. La cession d'actions laisse DIGILINK tenue de tous ses contrats et de tous ses passifs.`,
          `Modification unilatérale du logiciel | Pouvoir discrétionnaire et sans préavis dans un contrat vraisemblablement d'adhésion : art. 1171 C. civ., et art. L. 442-1 I, 2° C. com. entre partenaires commerciaux.`,
          `Tacite reconduction de 24 mois | Organisation des préavis indispensable ; le contrat reconduit est en principe à durée indéterminée, sauf clause contraire (art. 1214 et 1215 C. civ.).`,
          `Sécurité reportée sur le client | Le client gère ses identifiants, mais DIGILINK reste tenue de la sécurité de sa plateforme, notamment comme sous-traitant des données (art. 28 et 32 RGPD).`,
          `Cloud à l'étranger | Localiser les serveurs. Hors de l'Espace économique européen : décision d'adéquation ou garanties appropriées (art. 44 à 49 RGPD). Contrôler les contrats de sous-traitance et la réversibilité.`,
          `Droits des développeurs indépendants | Risque majeur : sans écrit conforme à l'article L. 131-3 CPI, les indépendants conservent leurs droits. L'article L. 113-9 ne vise que les salariés. NOVA RETAIL paierait un actif que DIGILINK ne possède pas entièrement.`,
          `Plafond de trois mois | Un plafond est en principe valable. Il est réputé non écrit s'il prive l'obligation essentielle de sa substance (art. 1170 C. civ.) : à discuter au regard du prix et du partage des risques (Com., 29 juin 2010, Faurecia). Il est écarté en cas de dol ou de faute lourde (art. 1231-3).`,
          `Recommandations à l'acquéreur | Audit complet, régularisation des droits en condition suspensive, garantie d'actif et de passif, séquestre d'une partie du prix.`]),
        b('p1q2', 25, 'b2c1', `<b>Question 2.</b> Rédaction d'une clause au choix.`, CLAUSE_CRIT, null, ['cession-pi', 'confidentialite', 'mediation', 'cyber'])] },
      { t: `Éléments statutaires`, qs: [
        b('p2q1', 8, 'b2c3', `<b>Question 1.</b> Intérêt d'une modification de l'objet social.`, [`Aligner statuts et activité | L'analyse prédictive et les services numériques nouveaux doivent entrer dans l'objet.`, `Pouvoirs du président | La SAS est engagée envers les tiers même hors objet, sauf mauvaise foi du tiers (art. L. 227-6 C. com.), mais le président engage sa responsabilité envers la société.`, `Sécuriser les tiers | Banques, assureurs et clients vérifient l'objet inscrit au registre.`]),
        b('p2q2', 12, 'b2c3', `<b>Question 2.</b> Rédaction du nouvel objet social.`, [`Les trois activités demandées figurent | Logiciels, services numériques, analyse de données.`, `L'intelligence artificielle et la gestion de stocks sont conservées | On complète l'existant.`, `Activités connexes | Formule finale classique.`], `« La société a pour objet, en France et à l'étranger : la conception, le développement, l'édition et la commercialisation de logiciels, notamment de gestion de stocks et d'intelligence artificielle ; la fourniture de services numériques, d'hébergement, de maintenance et de conseil ; la collecte, le traitement et l'analyse de données, y compris prédictive, dans le respect de la réglementation applicable ; et toutes opérations se rattachant directement ou indirectement à cet objet. »`),
        b('p2q3', 15, 'b2c3', `<b>Question 3.</b> Principales formalités juridiques.`, [`Repérer l'associé unique | Avec 100 % des actions, DIGILINK devient une SASU : décision de l'associé unique NOVA RETAIL, consignée par écrit. Pas d'assemblée à convoquer.`, `Statuts à jour | Modification de l'article « objet », statuts datés et certifiés conformes.`, `Publicité dans le mois | Avis dans un support d'annonces légales, dépôt sur le guichet unique de l'INPI, inscription modificative au RCS, avis au BODACC.`, `Formalités de la cession | Ordre de mouvement, droits d'enregistrement de 0,1 %, bénéficiaires effectifs, information préalable des 15 salariés (délai ramené à un mois en 2026).`])] },
      { t: `Procédure de suivi des contrats`, qs: [
        b('p3q1', 25, 'b2c4', `<b>Question 1.</b> Procédure simplifiée de suivi des contrats.`, PROC),
        b('p3q2', 15, 'b2c5', `<b>Question 2.</b> Au moins quatre indicateurs (KPI).`, KPI)] },
      { t: `Dépôt de marque`, qs: [
        b('p4q1', 12, 'b2c6', `<b>Question 1.</b> Intérêt d'un dépôt européen.`, [UE1(`NOVA RETAIL veut commercialiser DIGILINK en Europe.`), UE2, UE3, UE4]),
        b('p4q2', 12, 'b2c6', `<b>Question 2.</b> Précautions avant le dépôt.`, MARQUE_PREC),
        b('p4q3', 11, 'b2c6', `<b>Question 3.</b> Classes pertinentes.`, [`Classe 9 | Logiciels enregistrés ou téléchargeables.`, `Classe 42 | SaaS, conception de logiciels, hébergement, analyse technique de données : classe centrale ici.`, `Classe 35 | Gestion commerciale, gestion informatisée de stocks et de fichiers.`, `Justification par l'usage | Relier chaque classe à l'activité ; éviter les classes de pure précaution.`])] },
      { t: `Stratégie de protection des actifs numériques`, qs: [
        b('p5q1', 45, 'b2c7', `Note structurée sur la protection des actifs numériques (six familles d'actifs).`, [...ACTIFS, `Logiciels | Régularisation des cessions, dépôt du code auprès de l'APP ou par e-Soleau, audit open source, séquestre du code.`, `Données clients | Registre, information, contrats de sous-traitance, transferts hors UE, chiffrement, procédure de violation (72 h). La base peut aussi être protégée par le droit du producteur (art. L. 341-1 CPI) si l'investissement est substantiel.`])] }]
  });
  window.M2 = { parts, CLAUSE_CRIT, UE1, UE2, UE3, UE4, ACT };
}
