/* Cours des matières du M2. CO(id, résumé, plan, passerelles).
   Plan : [titre de partie, règles], une règle par ligne : étoiles | titre | ce qu'il faut savoir | textes et normes.
   5 étoiles : indispensable ; 4 : très important ; 3 : important ; 2 : utile ; 1 : pour aller plus loin.
   Passerelle : [règle maîtrisée, matière visée, problème qu'elle aide à résoudre, sujets de certification où cela se voit]. */
window.COURS = {};
window.CO = (id, r, p, l) => { COURS[id] = { r, l: l.map(([regle, vers, pb, s]) => ({ regle, vers, pb, s })),
  p: p.map(([t, x]) => ({ t, r: x.trim().split('\n').map(y => { const [n, a, b, c] = y.split('|').map(z => z.trim()); return { n: +n, t: a, x: b, a: c }; }) })) }; };

CO('europe', [
  `Entre États membres, aucun droit de douane ni taxe d'effet équivalent : le montant et le but ne comptent pas.`,
  `Une mesure nationale qui freine les échanges est interdite, sauf justification sérieuse, nécessaire et proportionnée.`,
  `Un produit légalement vendu dans un État membre circule en principe dans tous les autres.`,
  `Une taxe intérieure est permise si elle ne pèse pas plus lourd sur le produit importé.`,
  `Envers les pays tiers, l'Union parle d'une seule voix : tarif commun, antidumping, contrôle des exportations.`
], [
  [`Les principes du droit de l'Union`, `
5|Primauté|Le droit de l'Union l'emporte sur la règle nationale contraire, même postérieure. Le juge national écarte cette règle de lui-même.|CJCE, 15 juill. 1964, Costa ; CJCE, 9 mars 1978, Simmenthal
4|Effet direct|Un particulier peut invoquer devant son juge une règle européenne claire, précise et inconditionnelle. Une directive non transposée s'invoque contre l'État, pas contre une autre entreprise.|CJCE, 5 févr. 1963, Van Gend en Loos ; art. 288 TFUE
1|Réception en France|La Cour de cassation l'a admis en 1975, le Conseil d'État en 1989.|Cass. ch. mixte, 24 mai 1975, Jacques Vabre ; CE, 20 oct. 1989, Nicolo`],
  [`Les barrières tarifaires entre États membres`, `
5|Taxe d'effet équivalent|Toute charge pécuniaire, même minime, imposée unilatéralement parce qu'une marchandise franchit une frontière. L'interdiction est absolue.|art. 28 et 30 TFUE ; CJCE, 1er juill. 1969, Commission c/ Italie
4|Les trois exceptions|La charge échappe à l'interdiction si elle paie un service réel et individuel, finance un contrôle imposé par l'Union sans dépasser son coût, ou relève d'un impôt intérieur général.|art. 30 et 110 TFUE ; CJCE, 31 mai 1979, Denkavit
4|Imposition intérieure|Elle ne doit être ni discriminatoire envers le produit similaire importé, ni protectrice d'un produit national concurrent. L'article 110 et l'article 30 ne se cumulent pas.|art. 110 TFUE ; CJCE, 9 mai 1985, Humblot
3|Remboursement|La taxe interdite se rembourse selon la procédure nationale, qui ne doit pas rendre le remboursement impossible en pratique.|art. 30 TFUE`],
  [`Les barrières non tarifaires`, `
5|Mesure d'effet équivalent|Toute règle qui peut gêner, directement ou non, actuellement ou potentiellement, le commerce entre États membres.|art. 34 TFUE ; CJCE, 11 juill. 1974, Dassonville
5|Reconnaissance mutuelle|Un produit légalement fabriqué dans un État membre doit être accepté ailleurs, sauf exigence impérative nécessaire et proportionnée.|CJCE, 20 févr. 1979, Cassis de Dijon ; règlement (UE) 2019/515
4|Justifications|Santé, ordre public, propriété industrielle (texte) ; protection des consommateurs ou de l'environnement (jurisprudence). L'État prouve la nécessité et l'absence de mesure moins gênante.|art. 36 TFUE
3|Modalités de vente|Une règle sur la façon de vendre échappe à l'interdiction si elle vise tous les opérateurs et pèse autant sur les produits nationaux et importés.|CJCE, 24 nov. 1993, Keck et Mithouard`],
  [`Les échanges avec les pays tiers`, `
4|Libre pratique|Une fois les droits de douane payés et les formalités faites à l'entrée, la marchandise circule comme un produit de l'Union.|art. 28 et 29 TFUE ; règlement (UE) n° 952/2013
3|Trois questions douanières|Pour calculer les droits : quelle espèce tarifaire, quelle origine, quelle valeur ? Une erreur expose à un redressement et à des pénalités.|règlement (UE) n° 952/2013
3|Exportations contrôlées|Les biens à double usage exigent une autorisation ; les sanctions internationales interdisent certains clients, pays ou usages.|règlement (UE) 2021/821 ; règlement (UE) n° 833/2014
2|Antidumping|Trois conditions : un dumping, un préjudice pour l'industrie de l'Union, un lien entre les deux. L'intérêt de l'Union est aussi vérifié.|règlement (UE) 2016/1036`]
], [
  [`Reconnaissance mutuelle et justifications`, 'concurrence', `Un distributeur invoque une norme nationale pour refuser un produit étranger : faux obstacle technique ou vraie exigence de sécurité ?`, ['b3-croquine']],
  [`Exportations contrôlées et sanctions`, 'compliance', `Une commande passe par un pays tiers pour contourner un embargo : que vérifier sur le client et l'usage final ?`, ['b3-eb5']],
  [`Primauté du droit de l'Union`, 'num', `Le contrat de l'hébergeur contredit un règlement européen : quelle règle s'applique ?`, ['b2-v8','b3-eb6']],
  [`Origine des marchandises`, 'penal', `Une étiquette annonce une fausse origine : erreur douanière ou tromperie pénale ?`, ['b3-v5']],
  [`Franchissement de la frontière`, 'commint', `Qui paie les droits et dédouane, le vendeur ou l'acheteur ? La réponse est dans la règle Incoterms choisie.`, ['b3-v4']]
]);

CO('pi', [
  `L'idée seule n'est pas protégée ; c'est sa forme, son signe ou son application technique qui l'est.`,
  `Le droit d'auteur naît sans dépôt ; la marque et le brevet naissent d'un dépôt.`,
  `Une marque doit être distinctive, licite, non trompeuse et disponible.`,
  `Payer une création ne suffit pas : la cession s'écrit, droit par droit.`,
  `Divulguer avant de déposer détruit la nouveauté du brevet.`
], [
  [`Se repérer`, `
4|Choisir la protection|Un signe : la marque. Une forme : le dessin ou modèle, et le droit d'auteur. Une solution technique : le brevet. Un savoir-faire indétectable : le secret.|Code de la propriété intellectuelle
2|Les offices|INPI pour la France, EUIPO pour la marque et le dessin de l'Union, OEB pour le brevet européen, OMPI pour le système international.|règlement (UE) 2017/1001 ; système de Madrid
2|Preuve de date|Une enveloppe e-Soleau ou un dépôt privé ne crée aucun droit : ils prouvent une date.|service e-Soleau de l'INPI`],
  [`La marque`, `
5|Conditions de validité|Le signe doit être distinctif au regard des produits visés, licite et non trompeur. « POMME » est descriptif pour des pommes, pas pour des ordinateurs.|art. L. 711-2 CPI
5|Disponibilité|Le signe ne doit pas porter atteinte à un droit antérieur. On cherche les signes identiques et similaires, les sociétés, les noms de domaine.|art. L. 711-3 CPI
4|Spécialité et classes|La marque protège pour les produits et services désignés. Trop étroit, on est mal protégé ; trop large, on risque la déchéance.|art. L. 713-1 CPI ; classification de Nice
4|Usage sérieux|Cinq ans sans usage sérieux exposent à la déchéance. Gardez factures, catalogues et publicités datés.|art. L. 714-5 CPI
4|Opposition|Deux mois après la publication de la demande pour s'y opposer devant l'INPI. D'où l'intérêt d'une surveillance.|art. L. 712-4 CPI
3|Durée|Dix ans, renouvelables sans limite.|art. L. 712-1 CPI`],
  [`Le droit d'auteur et le logiciel`, `
5|Naissance du droit|L'auteur a des droits du seul fait de la création, si l'œuvre est originale, c'est-à-dire marquée par ses choix personnels.|art. L. 111-1 et L. 112-1 CPI
5|Cession écrite|Chaque droit cédé est mentionné, avec son étendue, sa destination, son lieu et sa durée. Ce qui n'est pas cédé est gardé par l'auteur.|art. L. 131-3 CPI
5|Logiciel de salarié|Les droits patrimoniaux vont à l'employeur, si le logiciel est créé dans les fonctions. La règle ne vise ni le prestataire, ni le dirigeant non salarié.|art. L. 113-9 CPI
3|Droit moral|Il est perpétuel et ne se cède pas : nom de l'auteur, respect de l'œuvre. Les droits patrimoniaux durent soixante-dix ans après la mort.|art. L. 121-1 et L. 123-1 CPI`],
  [`Le brevet et la défense des droits`, `
4|Brevetabilité|Nouveauté, activité inventive, application industrielle. Protection de vingt ans au plus après le dépôt.|art. L. 611-10 et L. 611-11 CPI
4|Invention de salarié|Mission inventive : à l'employeur, contre une rémunération supplémentaire. Hors mission mais liée à l'entreprise : l'employeur peut se la faire attribuer.|art. L. 611-7 CPI
3|Brevet ou secret|Le brevet donne un monopole mais publie l'invention. Le secret coûte peu, tant qu'il tient : mesures de protection à prouver.|art. L. 151-1 C. com.
4|Contrefaçon|Prouvez d'abord, par une saisie-contrefaçon autorisée par le juge, puis demandez l'arrêt et la réparation.|art. L. 713-2 et L. 716-4-7 CPI`]
], [
  [`Cession écrite des droits d'auteur`, 'fusaq', `La cible vend une société dont le logo ou le logiciel appartient encore à un prestataire : que vaut le rachat ?`, ['b2-eb1','b2-v1','b2-eb4']],
  [`Logiciel créé par un non-salarié`, 'societes', `Le fondateur mandataire social a écrit le code : la société n'en est pas propriétaire.`, ['b2-stylia','b2-v5']],
  [`Marque et disponibilité`, 'num', `Un tiers a réservé le nom de domaine : la marque antérieure ouvre la procédure UDRP.`, ['b2-stylia']],
  [`Secret des affaires`, 'projet', `L'équipe colle des contrats confidentiels dans un outil d'IA : quelle règle interne poser ?`, ['b4-ia','b1-novia']],
  [`Contrefaçon`, 'concurrence', `Pas de titre déposé ? La copie qui crée une confusion peut relever de la concurrence déloyale.`, ['b2-v4']]
]);

CO('num', [
  `Une donnée est personnelle dès qu'elle permet, même indirectement, de retrouver une personne.`,
  `Tout traitement a un but précis, une base légale, une durée et une sécurité adaptée.`,
  `Le consentement est libre, spécifique, éclairé et donné par un acte positif ; le silence ne vaut rien.`,
  `Violation avec un risque : la CNIL sous 72 heures ; risque élevé : les personnes aussi.`,
  `Un prestataire qui traite des données pour vous signe un contrat de sous-traitance.`
], [
  [`Les noms de domaine`, `
3|Premier arrivé, premier servi|Le nom va au premier demandeur. Réserver un nom ne donne pas un droit de marque.|Code des postes et des communications électroniques, art. L. 45-2
4|Procédure UDRP|Trois preuves : nom identique ou similaire à une marque, absence de droit du titulaire, enregistrement et usage de mauvaise foi. Résultat : transfert ou suppression, sans indemnité.|règles UDRP de l'ICANN ; centre de l'OMPI
2|Procédure pour le .fr|L'Afnic propose Syreli et une procédure devant un expert. Pour des dommages-intérêts, il faut le juge.|Code des postes et des communications électroniques, art. L. 45-6`],
  [`Les principes du RGPD`, `
5|Principes du traitement|Finalité, minimisation, exactitude, durée limitée, sécurité, transparence. Le responsable doit pouvoir prouver qu'il les respecte.|art. 5 RGPD
5|Bases légales|Consentement, contrat, obligation légale, intérêt vital, mission d'intérêt public, intérêt légitime. On choisit avant de collecter.|art. 6 RGPD
4|Consentement|Libre, spécifique, éclairé, univoque, aussi facile à retirer qu'à donner. Une case déjà cochée ne vaut rien.|art. 4 et 7 RGPD ; loi du 6 janvier 1978, art. 82
4|Données sensibles|Santé, opinions, syndicat, biométrie : interdiction de principe, avec exceptions limitées. Pensez à l'analyse d'impact.|art. 9 et 35 RGPD`],
  [`Les acteurs et les droits`, `
5|Responsable et sous-traitant|Le premier fixe les buts et les moyens, le second agit sur instruction. Un contrat écrit règle sécurité, sous-traitance, aide et sort des données.|art. 26 et 28 RGPD
4|Droits des personnes|Information, accès, rectification, effacement, opposition, portabilité. Réponse dans le mois, en principe.|art. 13, 14 et 22 RGPD ; règlement (UE) 2016/679, art. 12 à 21
3|Registre et délégué|Le registre recense les traitements. Le délégué, obligatoire dans trois cas, est compétent et indépendant ; il n'est pas responsable à la place de l'entreprise.|art. 30, 37 et 38 RGPD
4|Transferts hors de l'Union|Décision d'adéquation, ou garanties comme les clauses types, avec évaluation du pays.|art. 44, 46 et 49 RGPD`],
  [`Sécurité, sanctions et nouveaux textes`, `
5|Violation de données|Notifier la CNIL sous 72 heures s'il existe un risque ; informer les personnes si le risque est élevé ; tout noter dans un registre interne. Le sous-traitant prévient son client.|art. 33 et 34 RGPD
4|Sanctions|Rappel à l'ordre, mise en demeure, limitation, amende : jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires mondial. La victime peut demander réparation.|art. 82 et 83 RGPD
3|Intelligence artificielle|Le règlement classe les usages par risque : interdits, haut risque, transparence. Vérifiez les dates d'application, reportées en 2026 pour le haut risque.|règlement (UE) 2024/1689
2|Cybersécurité|NIS 2 et la cyberrésilience ajoutent leurs propres alertes, parfois sous 24 heures.|directive NIS 2 ; règlement (UE) 2024/2847
1|Histoire|Le projet Safari de 1974 a conduit à la loi de 1978 et à la création de la CNIL.|loi du 6 janvier 1978`]
], [
  [`Violation de données`, 'assurances', `Après une cyberattaque, trois délais courent ensemble : CNIL, dépôt de plainte, déclaration à l'assureur.`, ['b3-logitrans','b3-v7']],
  [`Finalité et base légale`, 'fusaq', `Le fichier clients est l'actif principal de la cible : peut-on l'utiliser après le rachat ?`, ['b2-v2','b2-v7','b2-clicdine']],
  [`Minimisation et information`, 'risques', `Géolocaliser les salariés : quel risque social et quelles preuves deviennent fragiles ?`, ['b3-v2','b3-logitrans','b3-sportea']],
  [`Sous-traitant`, 'mard', `Le client reproche une fuite causée par un prestataire : qui répond, et la médiation préalable s'impose-t-elle ?`, ['b3-blanc','b3-eb1','b3-v1']],
  [`Transferts hors de l'Union`, 'commint', `Un juge étranger demande des courriels : le RGPD et la loi de blocage encadrent la réponse.`, ['b3-v8']]
]);

CO('ingfisc', [
  `On part du résultat comptable, on réintègre et on déduit, on obtient le résultat fiscal.`,
  `Une charge se déduit si elle sert l'entreprise, est réelle, justifiée et non exclue par un texte.`,
  `Mère-fille évite de taxer deux fois les dividendes ; l'intégration compense bénéfices et pertes du groupe.`,
  `Les prix entre sociétés liées sont ceux du marché.`,
  `Optimiser est permis ; un montage sans substance, à but fiscal, est un abus de droit.`
], [
  [`Du comptable au fiscal`, `
5|Résultat fiscal|Résultat comptable, plus les réintégrations (amendes, charges non déductibles), moins les déductions (produits exonérés). L'impôt se calcule ensuite.|art. 38 et 39 CGI
5|Charge déductible|Engagée dans l'intérêt de l'entreprise, correspondant à une charge réelle, justifiée, rattachée à l'exercice et non exclue. Les sanctions ne se déduisent pas.|art. 39 CGI
4|Taux|Taux normal de l'impôt sur les sociétés : 25 %. Taux réduit de 15 % sur une première tranche pour certaines petites entreprises.|art. 219 CGI
3|Déficits|Ils se reportent sur les bénéfices suivants, avec un plafond : un million d'euros, plus la moitié du bénéfice au-delà.|art. 209 CGI`],
  [`La fiscalité du groupe`, `
5|Régime mère-fille|Participation d'au moins 5 % gardée deux ans : dividendes exonérés, sauf une quote-part de 5 %.|art. 145 et 216 CGI
4|Intégration fiscale|Détention d'au moins 95 % et option : la mère paie l'impôt sur le résultat d'ensemble, les pertes compensent les bénéfices.|art. 223 A et 223 B CGI
4|Cession de titres de participation|Plus-value à long terme exonérée après deux ans, sauf une quote-part de 12 %.|art. 219 CGI
4|Prix de transfert|Entre entreprises liées, prix de pleine concurrence et documentation. À défaut, le bénéfice transféré est réintégré.|art. 57 CGI ; principes de l'OCDE`],
  [`Les opérations de restructuration`, `
4|Régime de faveur des fusions|Les plus-values ne sont pas taxées tout de suite si l'absorbante prend des engagements dans l'acte.|art. 210 A CGI
3|Société holding|Elle rachète la cible et rembourse sa dette avec les dividendes. Vérifiez la capacité de remboursement et l'intérêt propre de la holding.|art. 145 et 223 A CGI
2|Crédit d'impôt recherche|Il finance une part des dépenses de recherche éligibles. Il exige un dossier technique solide.|art. 244 quater B CGI`],
  [`La limite et la sécurité`, `
5|Abus de droit|Acte fictif, ou recherchant le seul avantage fiscal contre l'intention du texte. L'administration l'écarte et majore de 80 % ou 40 %.|art. L. 64 LPF
4|But principalement fiscal|Un second texte vise les actes dont le motif principal est fiscal, sans majoration automatique.|art. L. 64 A LPF
3|Rescrit|Exposez loyalement le projet : la réponse engage l'administration sur cette situation.|art. L. 80 B LPF
1|Fraude fiscale|Se soustraire volontairement à l'impôt est un délit, distinct de l'erreur et de l'optimisation.|art. 1741 CGI`]
], [
  [`Régime de faveur et engagements`, 'fusaq', `Une fusion est prête : l'acte contient-il les engagements qui évitent l'impôt immédiat ?`, ['b2-solena','b2-imprim3']],
  [`Charge engagée dans l'intérêt social`, 'penal', `Une dépense personnelle du dirigeant est refusée par le fisc : c'est aussi l'indice d'un abus de biens sociaux.`, ['b2-v5']],
  [`Holding et dette d'acquisition`, 'banc', `Les cadres rachètent leur société par emprunt : les dividendes suffiront-ils, et quelles garanties sont permises ?`, ['b2-v7']],
  [`Prix de transfert`, 'compliance', `Une commission intragroupe sans service rendu : risque fiscal et indice de corruption.`, ['b3-eb5','b3-chimeos']],
  [`Résultat fiscal d'un groupe`, 'fiscal', `Avant de calculer l'impôt du groupe : quel régime et quel bénéfice pour chaque société ?`, ['b2-v5','b2-v7']],
  [`Contrôle fiscal en cours`, 'passation', `Le vendeur tait un contrôle : la garantie de passif et le dol prennent le relais.`, ['b2-kinelo']]
]);

CO('gouv', [
  `Le conseil oriente et contrôle, la direction générale agit, l'assemblée décide de l'essentiel.`,
  `Les limites internes aux pouvoirs du dirigeant ne s'opposent pas aux tiers de bonne foi.`,
  `Un conflit d'intérêts se déclare tôt : la personne concernée sort du dossier et du vote.`,
  `Une convention avec un dirigeant s'autorise avant, sauf si elle est courante et à des conditions normales.`,
  `Trois lignes : les équipes gèrent le risque, la conformité surveille, l'audit évalue.`
], [
  [`Les sources et les théories`, `
3|Appliquer ou expliquer|Les codes de gouvernement d'entreprise sont du droit souple. Une société cotée suit le sien ou explique ses écarts.|art. L. 22-10-10 C. com. ; code Afep-Medef ; code Middlenext
2|Théorie de l'agence|Le dirigeant peut servir ses intérêts plutôt que ceux des associés. D'où le contrôle, la transparence et une rémunération équilibrée.|principes de gouvernance de l'OCDE
1|Parties prenantes|La décision tient aussi compte des salariés, créanciers, clients et territoires. La loi vise les enjeux sociaux et environnementaux.|art. 1833 C. civ.`],
  [`La répartition des pouvoirs`, `
5|Conseil et direction|Dans la SA, le conseil fixe les orientations et veille à leur mise en œuvre. Le directeur général représente la société.|art. L. 225-35 et L. 225-56 C. com.
5|Actes au-delà des pouvoirs|La société reste engagée envers le tiers de bonne foi. Le dirigeant répond ensuite de sa faute envers elle.|art. L. 225-56 et L. 227-6 C. com.
4|Délégation de pouvoirs|Écrite, précise, donnée à une personne compétente qui a autorité et moyens. Elle organise et transfère une part du risque pénal.|art. 121-2 C. pén. ; jurisprudence
3|Comités|Audit, risques, rémunérations, éthique : ils préparent, avec un mandat écrit. Le conseil garde la décision.|code Afep-Medef`],
  [`Les conflits d'intérêts`, `
5|Conventions réglementées|Autorisation préalable et motivée du conseil, rapport, vote de l'assemblée sans l'intéressé. À défaut, annulation possible si la société subit un dommage.|art. L. 225-38 et L. 225-42 C. com.
4|SAS|Rapport aux associés sur les conventions avec les dirigeants ou les gros associés ; les associés statuent.|art. L. 227-10 C. com.
4|Prévention|Déclaration annuelle des intérêts, registre, abstention, séparation des fonctions. Le conflit potentiel se déclare aussi.|charte du conseil ; norme ISO 37000
3|Opérations interdites|Prêts et cautions de la SA à ses dirigeants personnes physiques sont nuls.|art. L. 225-43 C. com.`],
  [`Le contrôle, le risque et l'éthique`, `
5|Trois lignes|Opérationnels, puis risques et conformité, puis audit interne indépendant. La même personne ne vend pas et ne valide pas.|modèle des trois lignes de l'IIA
4|Devoir de vigilance|À partir de 5 000 salariés en France, ou 10 000 dans le monde : plan établi, publié et appliqué, filiales et sous-traitants compris.|art. L. 225-102-1 C. com.
4|Responsabilité des dirigeants|Infraction aux textes, violation des statuts, faute de gestion. Les associés peuvent agir au nom de la société.|art. L. 225-251 et L. 225-252 C. com.
3|Indicateurs de dérive|Réclamations, incidents, dossiers validés hors règle : ils remontent à la direction avec un seuil d'alerte.|norme ISO 31000`]
], [
  [`Conflit d'intérêts et convention réglementée`, 'societes', `La société mère fait garantir sa dette par une filiale : intérêt social, autorisation, abus de biens sociaux ?`, ['b1-caution']],
  [`Actes au-delà des pouvoirs`, 'passation', `Le président a signé au-dessus de son plafond : le contrat tient-il ?`, ['b2-eb4']],
  [`Trois lignes`, 'risques', `Aucun contrôle après un incident : qui devait voir, et qui devait corriger ?`, ['b3-finoria','b3-chimeos']],
  [`Devoir de vigilance`, 'commint', `Un fournisseur lointain viole des droits fondamentaux : quelle responsabilité pour le groupe français ?`, ['b3-v8']],
  [`Délégation de pouvoirs`, 'penal', `Un accident survient sur un chantier : le chef d'établissement répond-il pénalement ?`, ['b3-batirev','b3-v7']]
]);

CO('banc', [
  `Prêter de façon habituelle est réservé aux établissements autorisés ; la trésorerie de groupe fait exception.`,
  `La banque ne coupe pas un crédit durable sans préavis écrit.`,
  `Le cautionnement disproportionné d'une personne physique est réduit.`,
  `Un paiement non autorisé se rembourse, sauf fraude ou négligence grave prouvée.`,
  `Un projet crée de la valeur si ses flux actualisés dépassent son coût.`
], [
  [`Le cadre bancaire`, `
4|Monopole bancaire|Les opérations de crédit à titre habituel sont réservées. Exceptions : délais de paiement, trésorerie entre sociétés d'un groupe.|art. L. 511-5 et L. 511-7 CMF
3|Secret professionnel|La banque tait les informations de ses clients, sauf juge pénal, autorité de contrôle ou accord du client.|art. L. 511-33 CMF
3|Lutte contre le blanchiment|Identifier le client, comprendre l'opération, déclarer le soupçon à Tracfin sans prévenir le client.|art. L. 561-2 et L. 561-15 CMF`],
  [`Le crédit et les garanties`, `
5|Rupture de crédit|Concours durable à une entreprise : notification écrite et préavis d'au moins 60 jours, sauf comportement gravement répréhensible ou situation irrémédiablement compromise.|art. L. 313-12 CMF
5|Cautionnement|Signé par une personne physique au profit d'un créancier professionnel, il est réduit s'il était manifestement disproportionné. Le créancier met aussi en garde la caution.|art. 2299 et 2300 C. civ.
4|Cession Dailly|L'entreprise cède ses créances professionnelles par bordereau. Notifiez le débiteur, sinon il peut payer l'entreprise.|art. L. 313-23 CMF
3|Soutien abusif|En cas de procédure collective, la banque ne répond de ses crédits qu'en cas de fraude, d'immixtion caractérisée ou de garanties disproportionnées.|art. L. 650-1 C. com.
2|Achat de ses propres actions|La cible ne peut ni prêter ni garantir pour financer son propre rachat.|art. L. 225-216 C. com.`],
  [`Les paiements`, `
4|Opération non autorisée|Signaler sans tarder, treize mois au plus. La banque rembourse aussitôt et prouve la négligence grave si elle l'invoque.|art. L. 133-18, L. 133-19 et L. 133-24 CMF
2|Chèque|L'opposition n'est permise que pour perte, vol, usage frauduleux ou procédure collective du porteur.|art. L. 131-35 CMF`],
  [`Les décisions financières`, `
5|Valeur actuelle nette|Flux futurs actualisés moins investissement. Positive : le projet crée de la valeur au taux retenu.|méthode financière
4|Besoin en fonds de roulement|Stocks plus créances clients moins dettes fournisseurs. Raccourcir les délais clients libère de la trésorerie.|art. L. 441-10 C. com.
3|Coût moyen du capital|Moyenne du coût des fonds propres et de la dette, selon leur poids. Il sert de taux d'actualisation.|méthode financière
3|Effet de levier|La dette augmente le rendement si l'actif rapporte plus qu'elle ne coûte. Sinon, elle l'écrase.|méthode financière
1|Taux de rentabilité interne|Taux qui annule la valeur actuelle nette. À comparer au coût du capital, avec prudence si les tailles de projets diffèrent.|méthode financière`]
], [
  [`Rupture de crédit`, 'difficultes', `La banque coupe le découvert : l'entreprise est-elle déjà en cessation des paiements ?`, ['b1-orme']],
  [`Besoin en fonds de roulement`, 'concurrence', `Un client paie à 90 jours : le délai est illégal et crée le trou de trésorerie.`, ['b1-brasero','b3-v4']],
  [`Dette d'acquisition et garanties`, 'fusaq', `Rachat par endettement : les actifs de la cible peuvent-ils garantir l'emprunt ?`, ['b2-v7']],
  [`Paiement non autorisé et données`, 'num', `Des coordonnées bancaires ont fuité : remboursement, notification et sécurité se combinent.`, ['b3-finoria']],
  [`Garantie donnée par une filiale`, 'gouv', `La banque exige la caution d'une filiale : quel organe autorise et dans quel intérêt ?`, ['b1-caution']]
]);

CO('projet', [
  `Un projet a une fin, un résultat unique et des moyens limités.`,
  `Le cadrage écrit le besoin, le périmètre, les rôles, le calendrier et le budget avant de commencer.`,
  `Un retard sur le chemin critique retarde tout le projet.`,
  `Un écart s'explique, puis se fait arbitrer ; il ne se cache pas.`,
  `Le changement s'accompagne : écouter, associer, former, et consulter le CSE quand la loi l'exige.`
], [
  [`Cadrer`, `
5|Note de cadrage|Besoin, objectifs, périmètre et exclusions, livrables, acteurs, budget, planning, risques. Le commanditaire la valide.|norme ISO 21502
4|Objectif SMART|Précis, mesurable, accepté, réaliste, daté. « Saisir tous les contrats avant le 30 juin », pas « mieux gérer les contrats ».|méthode SMART
4|Parties prenantes|Classez-les par influence et intérêt : décideurs, utilisateurs, opposants, relais. La communication en découle.|matrice influence-intérêt`],
  [`Organiser et planifier`, `
5|Matrice RACI|Pour chaque tâche : qui réalise, qui répond du résultat, qui est consulté, qui est informé. Un seul responsable par tâche.|méthode RACI
4|Chemin critique|Suite de tâches sans marge, qui fixe la date de fin. C'est là qu'on met les moyens en cas de retard.|diagramme de Gantt ; méthode PERT
3|Découpage|Livrables, lots, tâches : on estime mieux ce qui est petit.|organigramme des tâches
2|Cycle en V ou agile|Besoin stable : étapes successives. Besoin mouvant : versions courtes, testées avec les utilisateurs.|Manifeste agile ; Scrum`],
  [`Piloter`, `
4|Indicateurs|Suivez l'avancement, le coût, la qualité et l'effet. Activité et résultat ne se confondent pas.|tableau de bord
4|Traiter un écart|Mesurer, trouver la cause, proposer deux options chiffrées, faire arbitrer, mettre à jour le plan.|comité de pilotage
3|Registre des risques|Cause, événement, conséquence, note, réponse, responsable, date.|norme ISO 31000
1|Retour d'expérience|En fin de projet, notez ce qui a marché et ce qu'il faut changer. C'est aussi un livrable.|norme ISO 21502`],
  [`Conduire le changement et l'équipe`, `
5|Consulter le CSE|Introduction de nouvelles technologies, projet important modifiant la santé ou les conditions de travail : consultation avant la décision, dans les entreprises d'au moins 50 salariés.|art. L. 2312-8 C. trav.
4|Santé et charge|L'employeur prévient les risques, charge de travail comprise. Un projet ne justifie pas de dépasser les durées maximales.|art. L. 4121-1, L. 3121-18 et L. 3121-20 C. trav.
3|Conflit dans l'équipe|Entendre chacun séparément, revenir aux faits, fixer une règle commune. Une sanction respecte un délai de deux mois après la connaissance des faits.|art. L. 1332-4 C. trav.
3|Télétravail|Accord collectif, charte ou accord avec le salarié. Le retour sur site se prépare avec les mêmes documents.|art. L. 1222-9 C. trav.`]
], [
  [`Note de cadrage et RACI`, 'fusaq', `Après la fusion, deux équipes et deux outils : qui décide quoi, et dans quel ordre ?`, ['b4-fusion','b4-contratheque']],
  [`Consultation du CSE`, 'num', `Un outil d'IA arrive dans le service : consulter, informer les salariés et protéger les données.`, ['b4-ia','b3-eb6','b4-teletravail']],
  [`Traiter un écart`, 'compliance', `Le plan de mise en conformité a trois mois de retard : quelles priorités présenter à la direction ?`, ['b4-objectifs','b3-eb1']],
  [`Registre et indicateurs`, 'passation', `Des contrats se renouvellent sans que personne ne le voie : quelle procédure de suivi, quels indicateurs ?`, ['b2-blanc','b2-v4']],
  [`Santé et charge`, 'risques', `Un manager épuise son équipe : risque humain, juridique et opérationnel.`, ['b4-epuisement','b4-handicap']]
]);

CO('fusaq', [
  `Acheter les titres, c'est acheter la société avec ses contrats et ses dettes, même cachées.`,
  `Acheter le fonds, c'est choisir l'activité ; les dettes restent en principe chez le vendeur, les salariés suivent.`,
  `L'audit trouve les risques ; le prix, les conditions et les garanties les répartissent.`,
  `Négocier est libre, rompre avec faute se paie, sans indemniser le gain espéré.`,
  `Entre signature et réalisation, les conditions suspensives protègent les deux parties.`
], [
  [`Choisir l'opération`, `
5|Cession de titres|La société garde sa personnalité, ses contrats, ses dettes. Cherchez les clauses de changement de contrôle.|art. L. 227-14 et L. 223-14 C. com.
5|Cession de fonds|Clientèle, bail, marque, matériel. Les contrats commerciaux ne suivent pas seuls ; les contrats de travail, si.|art. L. 141-5 C. com. ; art. 1216 C. civ. ; art. L. 1224-1 C. trav.
4|Fusion|Transmission universelle du patrimoine : actif, passif et contrats passent à l'absorbante, qui répond aussi des dettes inconnues.|art. L. 236-1 et L. 236-3 C. com.
3|Apport partiel d'actif|Une branche est apportée contre des titres. Soumis au régime des scissions, il transmet la branche en bloc.|art. L. 236-27 C. com.`],
  [`Négocier et auditer`, `
5|Pourparlers|Liberté de rompre, sauf faute : rupture brutale, tromperie, usage d'informations confidentielles. Le gain attendu du contrat ne se répare pas.|art. 1112 et 1112-2 C. civ.
5|Information et dol|Le vendeur révèle l'information déterminante qu'il connaît. Son silence voulu est un dol. L'estimation de la valeur n'est pas à révéler.|art. 1112-1, 1137 et 1139 C. civ.
4|Audit|Sociétés, contrats, propriété intellectuelle, social, données, fiscal, litiges. Chaque constat devient une action : corriger, garantir, baisser le prix ou renoncer.|liste d'audit
4|Lettre d'intention|Dites clairement ce qui lie (exclusivité, confidentialité, frais) et ce qui ne lie pas (prix, acquisition).|art. 1103 et 1104 C. civ.`],
  [`Protéger l'acquéreur`, `
5|Garantie d'actif et de passif|Le vendeur paie la dette née avant la vente et révélée après. À fixer : durée, seuil, plafond, procédure, sûreté.|art. 1103 C. civ. ; pratique contractuelle
4|Conditions suspensives|Financement, autorisation, accord d'un client. Tant qu'elles manquent, la vente ne produit pas ses effets.|art. 1304 C. civ.
4|Prix et complément|Le prix est déterminé ou déterminable. Un complément suppose une formule, des comptes et un expert en cas de désaccord.|art. 1591, 1592 et 1843-4 C. civ.
3|Non-concurrence du vendeur|Limitée dans le temps, l'espace et l'activité, proportionnée à ce qui est vendu.|jurisprudence`],
  [`Finir l'opération`, `
4|Autorisations|Concurrence au-delà des seuils ; ministre de l'Économie pour un investisseur étranger dans une activité sensible. Sans autorisation, l'opération est bloquée ou nulle.|art. L. 430-2 et L. 430-4 C. com. ; art. L. 151-3 et L. 151-4 CMF
3|Information des salariés|Dans les petites et moyennes entreprises, les salariés sont prévenus avant la vente ; le délai est d'un mois depuis la loi du 26 mai 2026.|art. L. 23-10-1 et L. 141-23 C. com.
2|Publicité de la vente de fonds|Publication dans les quinze jours ; les créanciers ont dix jours pour s'opposer au paiement du prix.|art. L. 141-12 et L. 141-14 C. com.
1|Après la signature|Registres, marques à inscrire, contrats à renégocier, équipes à réunir : l'intégration se planifie avant.|art. L. 714-7 CPI`]
], [
  [`Audit et changement de contrôle`, 'passation', `Le meilleur client peut résilier si la cible est vendue : quelle clause, quelle condition suspensive ?`, ['b2-eb1','b2-v1','b2-eb3']],
  [`Chaîne des droits`, 'pi', `Le logiciel de la cible appartient-il vraiment à la cible ?`, ['b2-v3','b2-eb6']],
  [`Seuils de concentration`, 'concurrence', `Deux concurrents se rapprochent : peut-on échanger des prix et signer avant l'accord de l'Autorité ?`, ['b2-v6']],
  [`Plan de cession`, 'difficultes', `Racheter une société en redressement : quels contrats, quels salariés, quelles dettes ?`, ['b2-verdon']],
  [`Transfert des contrats de travail`, 'projet', `Réunir les équipes après l'opération : que peut-on changer sans l'accord du salarié ?`, ['b4-fusion']]
]);

CO('risques', [
  `Un risque s'écrit : une cause, un événement, une conséquence.`,
  `Sa note combine probabilité et gravité ; une gravité extrême mérite l'attention même si elle est rare.`,
  `Quatre réponses : éviter, réduire, transférer, accepter.`,
  `Le risque qui reste après les mesures est le risque résiduel : la direction l'accepte ou non.`,
  `Une mesure sans responsable ni date n'existe pas.`
], [
  [`Identifier`, `
5|Décrire un risque|« Parce que… il se peut que… ce qui entraînerait… » Une cause n'est pas un risque, une conséquence non plus.|norme ISO 31000
4|Familles de risques|Juridique, financier, opérationnel, humain, cyber, réputation, environnement. Un même fait touche souvent plusieurs familles.|référentiel COSO
3|Sources d'information|Entretiens, incidents passés, contrats, réclamations, audits, veille.|norme IEC 31010`],
  [`Évaluer`, `
5|Criticité|Probabilité multipliée par gravité, sur des échelles définies avant de noter. On classe, puis on discute les cas extrêmes.|matrice des risques
4|Risque brut et résiduel|Brut : avant les mesures. Résiduel : après les mesures réellement efficaces, preuves à l'appui.|norme ISO 31000
3|Chiffrer un risque juridique|Fondement, probabilité de perdre, montant, délai, coût du procès, effet sur l'image. Donnez une fourchette.|art. 1231-3 C. civ.
2|Provision|Dette probable, d'origine antérieure à la clôture et estimable : elle entre dans les comptes.|plan comptable général`],
  [`Traiter`, `
5|Quatre réponses|Éviter l'activité, réduire la cause ou l'effet, transférer par contrat ou assurance, accepter en le disant.|norme ISO 31000
4|Répartir par le contrat|Plafond de responsabilité, garantie, pénalité, assurance. Une clause ne doit pas vider l'obligation essentielle.|art. 1170, 1171 et 1231-5 C. civ.
3|Continuité d'activité|Identifier l'essentiel, prévoir le secours, tester. Utile en cas de panne, de cyberattaque ou de fournisseur défaillant.|norme ISO 22301`],
  [`Suivre et rendre compte`, `
5|Plan d'action|Mesure, responsable, date, preuve, indicateur. Peu de priorités, mais tenues.|méthode
4|Cartographies obligatoires|Corruption, devoir de vigilance, santé au travail, traitements de données à risque : chacune a son objet et son texte.|loi du 9 décembre 2016, art. 17 ; art. L. 225-102-1 C. com. ; art. R. 4121-2 C. trav. ; art. 35 RGPD
4|Gestion d'incident|Alerter, contenir, prouver, décider, notifier, corriger. Un registre garde la trace de chaque étape.|art. 33 RGPD
1|Appétence au risque|Niveau de risque que la direction accepte pour atteindre ses objectifs. Il guide les arbitrages.|référentiel COSO`]
], [
  [`Décrire et noter un risque`, 'compliance', `Partie 1 du bloc 3 : transformer une liste de faits en risques qualifiés et classés.`, ['b3-blanc','b3-eb1','b3-v5']],
  [`Gestion d'incident`, 'num', `Rançongiciel : qui prévenir, dans quel ordre et sous quel délai ?`, ['b3-logitrans','b3-v7']],
  [`Répartir par le contrat`, 'passation', `Le plafond de responsabilité du prestataire résiste-t-il à une faute grave ?`, ['b3-eb1','b3-v3']],
  [`Transférer le risque`, 'assurances', `L'assurance couvre-t-elle vraiment ce sinistre, exclusions et délais compris ?`, ['b3-eb4','b3-v7']],
  [`Plan d'action`, 'projet', `Passer d'une cartographie à une feuille de route suivie par une équipe.`, ['b4-objectifs','b1-orme']]
]);
