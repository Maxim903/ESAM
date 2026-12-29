/* Référentiel, méthode, clauses, fiches et cartes. */
window.COMP = {
  b1c1: `Organiser la veille juridique`, b1c2: `Gérer la documentation numérique`, b1c3: `Conseiller la direction par syllogisme`, b1c4: `Prescrire des solutions aux services`,
  b1c5: `Informer sur les risques`, b1c6: `Créer des fiches en legal design`, b1c7: `Concevoir des formations`,
  b2c1: `Rédiger les clauses et documents légaux`, b2c2: `Auditer les contrats, y compris digitaux`, b2c3: `Accomplir les formalités statutaires`,
  b2c4: `Gérer les conséquences et le suivi d'un contrat`, b2c5: `Définir des indicateurs de suivi`, b2c6: `Protéger la propriété intellectuelle`, b2c7: `Protéger les actifs numériques`,
  b3c1: `Cartographier et hiérarchiser les risques`, b3c2: `Bâtir le programme et la culture de conformité`, b3c3: `Piloter la stratégie contentieuse`, b3c4: `Détecter et traiter incidents et litiges`,
  b4c1: `Établir la feuille de route`, b4c2: `Suivre le projet et résoudre les blocages`, b4c3: `Communiquer avec les parties prenantes`, b4c4: `Recruter, fixer des objectifs, répartir`,
  b4c5: `Animer l'équipe et garantir la déontologie`, b4c6: `Mettre en place le contrôle interne`, b4c7: `Apprécier le climat social et appliquer le droit du travail`
};
window.BLOCS = [
  { n: 1, t: `Conseiller et accompagner les partenaires de l'organisation`, e: `Étude de cas sur l'accompagnement de la direction et des services`, d: `5 et 6 juillet 2027, à confirmer` },
  { n: 2, t: `Gérer l'activité juridique opérationnelle`, e: `Cas pratique dans un contexte d'acquisition ou de fusion`, d: `28 janvier 2027, 9 h à 13 h` },
  { n: 3, t: `Gérer le risque et la conformité`, e: `Cas pratique : process de conformité et gestion d'un contentieux`, d: `19 février 2027, 9 h à 13 h` },
  { n: 4, t: `Manager l'équipe d'un service ou d'un projet juridique`, e: `Rapport d'analyse professionnelle`, d: `Soutenance le 7 juillet 2027` }
];

window.METHODE = [
  [`L'ordre de réflexion juridique`, `<p>Quel que soit le sujet, posez les mêmes questions dans le même ordre.</p><ol><li><b>Faits</b> : qui, quoi, quand, combien ? Écartez ce qui ne servira à aucune règle.</li><li><b>Qualification</b> : quel nom juridique pour les personnes, l'acte, l'événement ?</li><li><b>Problème</b> : une question générale, sans nom propre, qui contient la difficulté.</li><li><b>Règle</b> : la règle spéciale avant la règle générale, puis ses exceptions.</li><li><b>Application</b> : une condition de la règle, un fait en face.</li><li><b>Conclusion</b> : la réponse à la question posée.</li><li><b>Stratégie</b> : que faire, dans quel délai, à quel coût, avec quelle solution de repli ?</li></ol>`],
  [`Le syllogisme simple`, `<p>Une règle, des faits, une réponse.</p><div class="syl"><p><b>Majeure</b>La cession de droits d'auteur doit être écrite et détaillée (art. L. 131-3 CPI).</p><p><b>Mineure</b>Or la facture de la graphiste mentionne seulement « création logo ».</p><p><b>Conclusion</b>Donc la société n'a pas acquis les droits sur le logo.</p></div><p>Trois contrôles : la majeure ne contient aucun fait du cas ; la mineure ne contient aucune règle nouvelle ; la conclusion n'ajoute rien qui ne vienne des deux premières.</p>`],
  [`Le syllogisme imbriqué`, `<p>Quand une réponse est nécessaire pour appliquer la règle suivante, la conclusion du premier raisonnement devient un élément de la mineure du second.</p><div class="syl"><p><b>Majeure 1</b>Le lien de subordination caractérise le contrat de travail.</p><p><b>Mineure 1</b>Or le prestataire reçoit des ordres, est contrôlé et a été sanctionné.</p><p class="lien"><b>Conclusion 1</b>Donc il est salarié.</p><p><b>Majeure 2</b>La rupture du contrat de travail exige une procédure et une cause réelle et sérieuse.</p><p><b>Mineure 2</b>Or ce prestataire, <mark>qui est salarié</mark>, a été écarté par un simple courriel.</p><p><b>Conclusion 2</b>Donc la rupture s'analyse en licenciement sans cause réelle et sérieuse.</p></div><p><b>Pour trouver l'ordre</b>, partez de la question finale et remontez : « Pour répondre, que dois-je savoir d'abord ? » <b>Pour vérifier la solidité</b>, supprimez un maillon : si la suite tombe, il fallait le démontrer. Ajoutez alors un raisonnement subsidiaire : « À supposer même que… »</p>`],
  [`Lire en 15 minutes, dans le bon ordre`, `<ol><li>Les questions d'abord : elles disent quoi chercher.</li><li>Les documents ensuite, en notant en marge le numéro de la partie concernée.</li><li>Relevez les <b>chiffres et formes sociales</b> : SAS ou SARL, nombre de salariés, chiffre d'affaires, pourcentage racheté, dates. Chacun déclenche une règle.</li></ol>`],
  [`Répondre à une question d'examen en quatre temps`, `<ol><li><b>Fait</b> : « Le document 3 prévoit un plafond de 100 €. »</li><li><b>Règle</b> : « Est réputée non écrite la clause qui prive de sa substance l'obligation essentielle (art. 1170 C. civ.). »</li><li><b>Application</b> : « Un montant sans rapport avec le prix du service vide l'engagement de sa portée. »</li><li><b>Conseil</b> : « Renégocier un plafond égal à douze mois d'abonnement, avec exceptions. »</li></ol><p>Une réponse sans conseil reste une réponse d'étudiant ; le sujet s'adresse à un juriste d'entreprise.</p>`],
  [`Gérer les quatre heures`, `<p>Les temps affichés sur chaque question sont une répartition conseillée, car les sujets ne donnent pas de barème. Lecture et relecture comprises, ils totalisent 4 heures.</p><p>Quand le temps d'une partie est écoulé, passez à la suivante : une compétence non traitée ne peut pas être validée, alors que tout bloc exige que <b>toutes</b> les compétences atteignent C.</p>`],
  [`Présenter une note`, `<p>En-tête (de, à, date, objet), une phrase de conclusion dès le début, puis trois sous-titres : mesures juridiques, organisationnelles, techniques. Finissez par un tableau « action, responsable, délai ».</p>`],
  [`Six erreurs qui coûtent cher`, `<ul><li>Réciter le cours sans citer un document.</li><li>Appliquer la règle de la SARL à une SAS.</li><li>Oublier l'associé unique après un rachat à 100 %.</li><li>Écrire que le logiciel d'un indépendant appartient au client parce qu'il l'a payé.</li><li>Dire qu'une clause limitative est toujours nulle : elle est valable par principe.</li><li>Invoquer Sapin II (article 17) sans vérifier les deux seuils.</li></ul>`]
];

window.NOUVEAU = [
  [`Juristes d'entreprise`, `Loi n° 2026-122 du 23 février 2026 : certaines consultations deviennent <b>confidentielles</b>, sous conditions. Décrets de novembre 2026 ; vérifiez la date d'effet, au plus tard le 1er février 2027.`],
  [`Vente en ligne`, `Depuis le <b>19 juin 2026</b>, une fonction de rétractation en ligne est obligatoire (art. L. 221-21 C. conso.).`],
  [`Bail commercial`, `Loi du 26 mai 2026 : paiement mensuel à la demande de certains locataires et garanties limitées à un trimestre de loyer (art. L. 145-32-1 C. com.).`],
  [`Entretien de parcours`, `Loi du 24 octobre 2025 : il remplace l'entretien professionnel, dans l'année d'embauche puis tous les <b>quatre ans</b>.`],
  [`Transparence des salaires`, `La directive devait être transposée le 7 juin 2026. Un projet de loi a été présenté en septembre ; adoption non trouvée à fin décembre 2026.`],
  [`Cession d'entreprise`, `Loi n° 2026-403 du 26 mai 2026 : information préalable des salariés ramenée de deux mois à <b>un mois</b>, amende civile plafonnée à 0,5 % du prix (2 % auparavant).`],
  [`Concentrations`, `Même loi : seuils de notification portés à <b>250 M€</b> (total mondial) et <b>80 M€</b> (en France, pour deux entreprises au moins), depuis septembre 2026.`],
  [`Cybersécurité`, `Loi n° 2026-1234 du 23 décembre 2026 : la directive NIS 2 est transposée. Des décrets d'application sont encore attendus.`],
  [`Intelligence artificielle`, `Règlement « omnibus » de juillet 2026 : obligations « haut risque » reportées au <b>2 décembre 2027</b> (annexe III) et au 2 août 2028 (produits réglementés). Transparence applicable depuis août 2026.`],
  [`Violation de données`, `Le passage à 96 heures est <b>seulement proposé</b> : le délai reste de 72 heures.`],
  [`Produits défectueux`, `La directive (UE) 2024/2853 inclut les logiciels. L'échéance du 9 décembre 2026 est passée sans transposition française complète : les articles 1245 et suivants du Code civil restent la référence.`],
  [`Modes amiables`, `Décret n° 2025-660 du 18 juillet 2025 : médiation et conciliation recodifiées aux articles 1528 et suivants CPC.`]
];

window.CLAUSES = [
  { id: 'cession-pi', b: 2, t: `Cession de droits de propriété intellectuelle`, w: `Un indépendant ou un stagiaire a participé au logiciel, au logo ou à l'interface.`,
    x: `<p><b>Article X. Cession des droits de propriété intellectuelle</b></p><p>X.1 Le Prestataire cède à titre exclusif à la Société l'ensemble des droits patrimoniaux attachés aux créations réalisées au titre du Contrat, notamment le code source, le code objet, la documentation et les interfaces (les « Créations »).</p><p>X.2 Les droits cédés comprennent : (a) le droit de reproduction, permanente ou provisoire, sur tout support ; (b) le droit de représentation, par tout moyen de communication ; (c) le droit d'adaptation, de traduction, de modification et de correction ; (d) le droit de distribution, de location et de mise sur le marché.</p><p>X.3 La cession est consentie pour toute exploitation commerciale ou interne des Créations, pour le monde entier et pour la durée légale de protection des droits.</p><p>X.4 En contrepartie, la Société verse au Prestataire la somme forfaitaire de [montant] € HT, distincte du prix de la prestation.</p><p>X.5 Le Prestataire garantit la jouissance paisible des droits cédés, déclare les composants sous licence libre utilisés et remet l'intégralité du code source à la signature.</p>`,
    v: [`Écrit (art. L. 131-2 et L. 131-3 CPI)`, `Chaque droit cédé est mentionné distinctement`, `Étendue, destination, lieu, durée`, `Prix de cession distinct ; forfait admis pour le logiciel (art. L. 131-4)`, `Garantie d'éviction et open source`] },
  { id: 'confidentialite', b: 2, t: `Confidentialité`, w: `Des informations sensibles sont échangées pendant l'audit d'acquisition.`,
    x: `<p><b>Article X. Confidentialité</b></p><p>X.1 Sont confidentielles toutes les informations, quels qu'en soient la nature et le support, communiquées par une Partie à l'autre dans le cadre de l'Opération, notamment les données financières, les codes sources, les contrats et les données relatives aux clients.</p><p>X.2 La Partie qui les reçoit s'engage à ne les utiliser que pour évaluer et réaliser l'Opération, à ne les communiquer qu'aux personnes ayant besoin d'en connaître et tenues à la même obligation, et à les protéger par des mesures au moins équivalentes à celles qu'elle applique à ses propres informations.</p><p>X.3 Ne sont pas concernées les informations publiques sans faute de la Partie qui les reçoit, déjà connues d'elle, ou dont la loi ou une autorité impose la communication.</p><p>X.4 L'obligation s'applique pendant les négociations et cinq ans après leur terme. En cas d'échec de l'Opération, les informations sont restituées ou détruites sous quinze jours, avec attestation écrite.</p><p>X.5 Tout manquement donne lieu au versement d'une pénalité de [montant] €, sans préjudice du droit de demander réparation d'un préjudice supérieur.</p>`,
    v: [`Définition large, exceptions listées`, `Usage limité à l'opération`, `Durée déterminée`, `Restitution ou destruction`, `Sanction ; rappel de l'art. 1112-2 C. civ. et du secret des affaires`] },
  { id: 'mediation', b: 2, t: `Médiation préalable`, w: `Les parties veulent préserver la relation et éviter un procès immédiat.`,
    x: `<p><b>Article X. Médiation préalable obligatoire</b></p><p>X.1 Tout différend relatif à la formation, à l'exécution ou à la fin du Contrat est soumis, avant toute action en justice et à peine d'irrecevabilité, à une médiation.</p><p>X.2 La Partie la plus diligente notifie le différend par lettre recommandée avec avis de réception. À défaut d'accord sur le nom du médiateur sous quinze jours, celui-ci est désigné par [centre de médiation], selon son règlement.</p><p>X.3 La médiation dure au plus deux mois à compter de l'acceptation de sa mission par le médiateur, sauf prolongation écrite. Ses frais sont partagés par moitié.</p><p>X.4 Les échanges sont confidentiels. La prescription est suspendue dans les conditions de la loi.</p><p>X.5 Le présent article ne fait pas obstacle aux mesures urgentes, conservatoires ou d'instruction. À l'issue de la médiation, le litige non résolu est porté devant [juridiction].</p>`,
    v: [`Caractère obligatoire et sanction exprimés`, `Désignation du médiateur sans blocage possible`, `Durée maximale`, `Exception pour l'urgence`, `Coût et confidentialité`] },
  { id: 'cyber', b: 2, t: `Cybersécurité`, w: `Un prestataire héberge ou exploite un système critique.`,
    x: `<p><b>Article X. Sécurité des systèmes d'information</b></p><p>X.1 Le Prestataire met en œuvre et maintient, pendant toute la durée du Contrat, des mesures conformes à l'état de l'art, comprenant au minimum : authentification multifacteur, chiffrement des données en transit et au repos, correction des failles critiques sous sept jours, journalisation des accès et sauvegardes isolées testées chaque trimestre.</p><p>X.2 Il notifie à la Société tout incident susceptible d'affecter ses données ou ses services dans les vingt-quatre heures de sa découverte, avec les informations utiles aux notifications légales, et conserve les éléments de preuve.</p><p>X.3 La Société peut réaliser ou faire réaliser un audit une fois par an, avec un préavis de dix jours, et à tout moment après un incident.</p><p>X.4 Le Prestataire impose les mêmes obligations à ses sous-traitants et demeure responsable de leur exécution.</p><p>X.5 Un manquement grave ou répété autorise la résiliation sans indemnité, quinze jours après une mise en demeure restée sans effet. La réversibilité des données est assurée sans frais.</p>`,
    v: [`Mesures concrètes et mesurables`, `Alerte sous 24 h, compatible avec les 72 h de la CNIL`, `Droit d'audit`, `Sous-traitants inclus`, `Résiliation et réversibilité`] },
  { id: 'limitation', b: 2, t: `Limitation de responsabilité équilibrée`, w: `Le plafond existant est dérisoire ou exclut tout.`,
    x: `<p><b>Article X. Responsabilité</b></p><p>X.1 Chaque Partie répond des dommages directs et prévisibles résultant de l'inexécution de ses obligations.</p><p>X.2 La responsabilité totale du Prestataire est limitée, par année contractuelle, à [150] % des sommes versées par le Client au cours des douze mois précédant le fait générateur. Ce plafond a été négocié en considération du prix et de la répartition des risques entre les Parties.</p><p>X.3 Le plafond ne s'applique pas en cas de faute lourde ou dolosive, de dommage corporel, de manquement à la confidentialité ou de violation des obligations relatives aux données personnelles, pour laquelle un plafond spécifique de [montant] € est prévu.</p><p>X.4 Le Prestataire justifie d'une assurance de responsabilité civile professionnelle et cyber couvrant ces montants.</p>`,
    v: [`Plafond en rapport avec le prix (art. 1170)`, `Exceptions : dol, faute lourde, dommage corporel`, `Trace de la négociation`, `Assurance`] },
  { id: 'changement', b: 2, t: `Transmission et changement de contrôle`, w: `Fusion, ou contrat conclu en considération de la personne.`,
    x: `<p><b>Article X. Restructuration des Parties</b></p><p>X.1 Le Client accepte dès à présent que le Contrat soit transmis à toute société venant aux droits du Prestataire par l'effet d'une fusion, d'une scission ou d'un apport partiel d'actif, sous réserve que le bénéficiaire conserve les moyens humains et techniques nécessaires à l'exécution du Contrat.</p><p>X.2 Le Prestataire informe le Client par écrit au moins trente jours avant la date d'effet de l'opération.</p><p>X.3 Si l'opération profite à un concurrent direct du Client, celui-ci peut résilier le Contrat sans indemnité dans les soixante jours de l'information, avec un préavis de trois mois.</p>`,
    v: [`Accord donné par avance`, `Information préalable`, `Sortie encadrée, et non automatique`, `Continuité du service`] },
  { id: 'non-concurrence', b: 2, t: `Non-concurrence du cédant`, w: `Le fondateur vend mais pourrait se rétablir.`,
    x: `<p><b>Article X. Non-concurrence et non-sollicitation</b></p><p>X.1 Le Cédant s'interdit, directement ou par personne interposée, d'exercer une activité d'édition de logiciels d'essayage virtuel concurrente de celle de la Société et de solliciter ses salariés ou ses clients.</p><p>X.2 Cet engagement s'applique sur le territoire de la France et des États où la Société est active à la date de la cession, pendant trois ans à compter de la date de réalisation ou, si elle est postérieure, de la fin des fonctions du Cédant.</p><p>X.3 Il a été pris en compte dans la fixation du prix. Tout manquement donne lieu à une pénalité de [montant] € par infraction constatée, sans préjudice de la cessation sous astreinte.</p>`,
    v: [`Limitée dans le temps, l'espace et l'activité`, `Proportionnée aux intérêts légitimes de l'acquéreur`, `Contrepartie propre si le cédant est aussi salarié`, `Sanction`] },
  { id: 'donnees', b: 2, t: `Protection des données (sous-traitance)`, w: `Un prestataire traite des données pour le compte de la société.`,
    x: `<p><b>Article X. Données à caractère personnel</b></p><p>X.1 Le Prestataire agit en qualité de sous-traitant de la Société, responsable de traitement. L'annexe [n°] décrit l'objet, la durée, la nature et la finalité du traitement, les données et les personnes concernées.</p><p>X.2 Il ne traite les données que sur instruction documentée, garantit la confidentialité, met en œuvre les mesures de sécurité de l'annexe, aide la Société à répondre aux demandes d'exercice des droits et à réaliser les analyses d'impact.</p><p>X.3 Il ne recourt à un autre sous-traitant et ne transfère de données hors de l'Espace économique européen qu'avec l'autorisation écrite préalable de la Société.</p><p>X.4 Il notifie toute violation de données dans les vingt-quatre heures de sa connaissance.</p><p>X.5 À la fin du Contrat, il restitue puis détruit les données sous trente jours et en atteste. Il met à disposition les informations démontrant sa conformité et se soumet aux audits.</p>`,
    v: [`Toutes les mentions de l'art. 28 § 3 RGPD`, `Sous-traitance ultérieure autorisée`, `Transferts hors EEE`, `Délai d'alerte chiffré`, `Sort des données et audit`] }
];

window.FICHES = [
  { b: 1, t: `Relations entre professionnels et consommateurs`, l: [
    [`Délais de paiement entre professionnels`, `60 jours après l'émission de la facture au maximum, ou 45 jours fin de mois (art. L. 441-10 C. com.).`], [`Rétractation du consommateur`, `14 jours à distance (art. L. 221-18 C. conso.), 12 mois de plus sans information ; fonction en ligne depuis le 19 juin 2026.`],
    [`Pourparlers`, `Liberté et bonne foi ; pas d'indemnisation du gain attendu (art. 1112 C. civ.).`], [`Vices cachés`, `Deux ans dès la découverte ; le vendeur professionnel est présumé connaître le vice.`]] },
  { b: 1, t: `Contrat bouleversé : force majeure ou imprévision ?`, l: [
    [`Force majeure (art. 1218)`, `L'exécution est empêchée : suspension ou résolution.`], [`Imprévision (art. 1195)`, `L'exécution est possible mais ruineuse : renégociation, en continuant d'exécuter.`], [`Clause contraire`, `Vérifier si le risque a été accepté : l'article 1195 n'est pas d'ordre public.`]] },
  { b: 1, t: `Entreprise en difficulté : quelle porte est ouverte ?`, l: [
    [`Pas de cessation des paiements`, `Mandat ad hoc, conciliation, sauvegarde.`], [`Cessation depuis 45 jours au plus`, `Conciliation ou redressement ; plus de sauvegarde.`], [`Au-delà`, `Redressement ou liquidation ; le retard expose le dirigeant.`]] },
  { b: 2, t: `Racheter une société : que transmet-on ?`, l: [
    [`Cession de titres`, `La société reste la même : contrats, dettes, litiges et salariés demeurent. Vérifier les clauses de changement de contrôle et d'agrément.`],
    [`Fusion`, `Transmission universelle du patrimoine et dissolution sans liquidation de l'absorbée (art. L. 236-3 C. com.). Attention aux contrats conclus en considération de la personne.`],
    [`Protection de l'acquéreur`, `Audit, conditions suspensives, garantie d'actif et de passif, séquestre, ajustement du prix.`],
    [`Négociation`, `Bonne foi (art. 1112 C. civ.), information déterminante (art. 1112-1), confidentialité (art. 1112-2).`]] },
  { b: 2, t: `SAS ou SARL : ne pas confondre`, l: [
    [`Titres`, `SAS : actions, ordre de mouvement, droits de 0,1 %. SARL : parts sociales, droits de 3 % après abattement.`],
    [`Agrément`, `SAS : seulement si les statuts le prévoient. SARL : obligatoire pour un tiers (art. L. 223-14 C. com.).`],
    [`Modifier les statuts`, `SAS : conditions fixées par les statuts. SARL : deux tiers des parts des présents ou représentés, avec quorum (art. L. 223-30).`],
    [`Associé unique`, `Rachat à 100 % : SASU ou EURL, décision unilatérale consignée par écrit.`],
    [`Publicité`, `Annonce légale, guichet unique de l'INPI dans le mois, RCS, BODACC.`]] },
  { b: 2, t: `Clause limitative de responsabilité`, l: [
    [`Principe`, `Valable entre professionnels.`], [`Art. 1170 C. civ.`, `Réputée non écrite si elle prive l'obligation essentielle de sa substance (Chronopost 1996, Faurecia 2010).`],
    [`Art. 1171 C. civ.`, `Déséquilibre significatif dans un contrat d'adhésion.`], [`Art. L. 442-1 I, 2° C. com.`, `Déséquilibre significatif entre partenaires commerciaux.`],
    [`Art. 1231-3 C. civ.`, `Écartée en cas de dol ou de faute lourde.`]] },
  { b: 2, t: `Qui possède le logiciel ?`, l: [
    [`Salarié`, `Droits patrimoniaux dévolus à l'employeur (art. L. 113-9 CPI).`], [`Stagiaire accueilli par convention`, `Dévolution possible sous conditions (art. L. 113-9-1 CPI).`],
    [`Indépendant ou agence`, `Rien sans cession écrite et détaillée (art. L. 131-3 CPI). Payer ne suffit pas.`], [`Mandataire social non salarié`, `Cession écrite nécessaire.`],
    [`Preuve de la création`, `Dépôt APP, e-Soleau (5 ans renouvelables), constat, horodatage.`]] },
  { b: 2, t: `Marque : France, Union, international`, l: [
    [`France (INPI)`, `190 € la première classe, 40 € par classe supplémentaire ; opposition dans les 2 mois.`], [`Union (EUIPO)`, `850 €, puis 50 €, puis 150 € par classe ; opposition dans les 3 mois ; 27 États.`],
    [`International (OMPI)`, `Suppose une marque de base et en dépend pendant 5 ans.`], [`Priorité`, `6 mois à compter du premier dépôt.`], [`Durée`, `10 ans renouvelables ; déchéance après 5 ans sans usage sérieux.`],
    [`Classes utiles`, `9 logiciels, 35 publicité et gestion, 38 télécommunications, 42 SaaS et informatique, 44 santé.`]] },
  { b: 2, t: `Nom de domaine contesté`, l: [
    [`Règle`, `Premier arrivé, premier servi : l'enregistrement est technique, aucun contrôle des droits.`], [`UDRP (.com, .net, .org…)`, `Trois conditions cumulatives : similitude avec la marque, absence d'intérêt légitime, enregistrement et usage de mauvaise foi.`],
    [`.fr`, `Procédures de l'AFNIC, dont Syreli.`], [`Action judiciaire`, `Plus longue et plus coûteuse, mais permet des dommages-intérêts.`]] },
  { b: 3, t: `Violation de données : qui prévenir, quand ?`, l: [
    [`CNIL`, `72 heures au plus après la prise de connaissance, si risque (art. 33 RGPD).`], [`Personnes concernées`, `Dans les meilleurs délais, si risque élevé (art. 34).`],
    [`Client, si l'on est sous-traitant`, `Dans les meilleurs délais (art. 33 § 2).`], [`Assureur cyber`, `Plainte dans les 72 heures (art. L. 12-10-1 C. assur.).`], [`Registre interne`, `Toujours, même sans notification.`]] },
  { b: 3, t: `Les seuils qui déclenchent une obligation`, l: [
    [`11 salariés`, `Mise en place du CSE (effectif atteint 12 mois consécutifs).`], [`50 salariés`, `Procédure de recueil des alertes ; attributions élargies du CSE.`],
    [`500 salariés et 100 M€`, `Programme anticorruption, article 17 de la loi Sapin II : les deux conditions sont cumulatives.`], [`5 000 salariés en France ou 10 000 dans le monde`, `Plan de vigilance (art. L. 225-102-1 C. com. et suivants).`]] },
  { b: 3, t: `Les huit mesures anticorruption`, l: [
    [`Prévenir`, `Engagement traduit dans un code de conduite, cartographie des risques, formation, évaluation des tiers.`], [`Détecter`, `Dispositif d'alerte, contrôles comptables, contrôle interne du dispositif.`], [`Corriger`, `Régime disciplinaire.`], [`Contrôle`, `Agence française anticorruption.`]] },
  { b: 3, t: `Lanceur d'alerte`, l: [
    [`Qui ?`, `Personne physique, sans contrepartie financière directe et de bonne foi (loi du 9 décembre 2016, art. 6).`], [`Procédure`, `Accusé de réception sous 7 jours ouvrés, retour dans les 3 mois.`],
    [`Protection`, `Confidentialité, nullité des représailles, irresponsabilité civile et pénale sous conditions.`], [`Canal externe`, `Autorités compétentes et Défenseur des droits, sans obligation de passer d'abord par l'interne.`]] },
  { b: 3, t: `Contentieux : les réflexes`, l: [
    [`Mise en demeure`, `Fait courir les intérêts et ouvre les sanctions (art. 1344 s. C. civ.).`], [`Sanctions de l'inexécution`, `Exception, exécution forcée, réduction du prix, résolution, dommages-intérêts (art. 1217).`],
    [`Preuve`, `Libre entre commerçants (art. L. 110-3 C. com.). Une preuve déloyale n'est plus écartée automatiquement : contrôle de proportionnalité (Ass. plén., 22 déc. 2023, n° 20-20.648).`],
    [`Avant le procès`, `Mesures d'instruction (art. 145 CPC).`], [`Prescription`, `5 ans en droit commun ; 1 an en transport.`]] },
  { b: 3, t: `Surveiller les salariés`, l: [
    [`Proportionnalité`, `Restriction justifiée et proportionnée au but (art. L. 1121-1 C. trav.).`], [`Transparence`, `Information préalable du salarié (art. L. 1222-4).`],
    [`Collectif`, `Information-consultation du CSE (art. L. 2312-38).`], [`Données`, `Finalité, durée, analyse d'impact si surveillance systématique.`]] },
  { b: 3, t: `Droit de la concurrence`, l: [
    [`Ententes`, `Art. L. 420-1 C. com. et 101 TFUE : prix, marchés, échanges d'informations sensibles.`], [`Abus de position dominante`, `Art. L. 420-2 C. com. et 102 TFUE.`],
    [`Sanction`, `Jusqu'à 10 % du chiffre d'affaires mondial ; clémence possible pour qui révèle l'entente.`], [`Rupture brutale`, `Préavis selon la durée de la relation ; pas de contestation de durée à partir de 18 mois (art. L. 442-1 II C. com.).`]] },
  { b: 4, t: `Droit du travail du manager`, l: [
    [`Modifier le contrat`, `Accord du salarié nécessaire ; les conditions de travail relèvent du pouvoir de direction.`], [`Sanctionner`, `Dans les deux mois de la connaissance des faits, une seule fois (art. L. 1332-4 C. trav.).`],
    [`Durées maximales`, `10 heures par jour, 48 heures par semaine, 11 heures de repos quotidien, sauf dérogations.`], [`Objectifs et prime`, `Réalisables et connus en début d'exercice ; à défaut, variable dû.`]] },
  { b: 4, t: `Santé, harcèlement, handicap`, l: [
    [`Obligation de sécurité`, `Prévenir et réagir (art. L. 4121-1 C. trav.), sans attendre la preuve du harcèlement.`], [`Dénonciation de bonne foi`, `Aucune mesure défavorable, à peine de nullité (art. L. 1152-2 et L. 1152-3).`], [`Handicap`, `Aménagement approprié, sauf charge disproportionnée (art. L. 5213-6).`]] },
  { b: 4, t: `Feuille de route en une page`, l: [
    [`Objectif`, `Résultat, indicateur, date.`], [`Actions`, `Lots, jalons, responsable unique, livrable.`], [`Ressources`, `Charge comparée à la capacité, budget, compétences.`], [`Risques`, `Probabilité, gravité, parade, plan B.`], [`Pilotage`, `Point hebdomadaire, comité mensuel, registre des décisions.`]] }
];

window.CARTES = [
  [2, `Rachat de 100 % des actions d'une SAS : qui modifie ensuite les statuts ?`, `L'associé unique, par décision consignée par écrit : la SAS est devenue SASU.`],
  [2, `Dans une SAS, qui fixe la majorité requise pour modifier l'objet social ?`, `Les statuts. La loi n'impose pas de majorité légale pour ce point.`],
  [2, `Majorité pour modifier les statuts d'une SARL constituée après août 2005 ?`, `Deux tiers des parts détenues par les associés présents ou représentés (quorum d'un quart, puis d'un cinquième).`],
  [2, `Quel article exige l'écrit et le détail des droits cédés ?`, `L'article L. 131-3 du Code de la propriété intellectuelle.`],
  [2, `L'article L. 113-9 CPI s'applique-t-il à un développeur indépendant ?`, `Non, seulement aux salariés (et agents publics). Il faut une cession écrite.`],
  [2, `Effet de l'article 1170 du Code civil ?`, `La clause qui prive de sa substance l'obligation essentielle du débiteur est réputée non écrite.`],
  [2, `Quand une clause limitative est-elle écartée malgré sa validité ?`, `En cas de dol ou de faute lourde (art. 1231-3 C. civ.).`],
  [2, `Délai de priorité pour étendre une marque à l'étranger ?`, `6 mois à compter du premier dépôt.`],
  [2, `Délai d'opposition : INPI et EUIPO ?`, `2 mois en France, 3 mois devant l'EUIPO, à compter de la publication.`],
  [2, `Coût d'une marque de l'Union pour trois classes ?`, `850 + 50 + 150 = 1 050 €.`],
  [2, `Classe centrale pour un logiciel en ligne (SaaS) ?`, `La classe 42. La classe 9 vise les logiciels téléchargeables.`],
  [2, `Les trois conditions de l'UDRP ?`, `Similitude avec une marque, absence de droit ou d'intérêt légitime, enregistrement et usage de mauvaise foi.`],
  [2, `Conditions du secret des affaires ?`, `Information secrète, ayant une valeur commerciale de ce fait, protégée par des mesures raisonnables (art. L. 151-1 C. com.).`],
  [2, `Effet principal d'une fusion-absorption ?`, `Dissolution sans liquidation de l'absorbée et transmission universelle de son patrimoine.`],
  [2, `Salariés de la société absorbée : que deviennent leurs contrats ?`, `Transfert automatique à l'absorbante (art. L. 1224-1 C. trav.).`],
  [2, `Information des salariés avant la vente de plus de 50 % des titres : quel délai depuis 2026 ?`, `Un mois (deux mois avant la loi du 26 mai 2026).`],
  [2, `Délai pour déclarer une modification statutaire ?`, `Un mois, sur le guichet unique de l'INPI.`],
  [2, `Une donnée d'usage produite par un objet connecté appartient-elle au seul fabricant ?`, `Non : l'utilisateur a un droit d'accès (Data Act, applicable depuis le 12 septembre 2025).`],
  [2, `Que doit contenir un bon KPI ?`, `Une formule, une cible, une fréquence, un responsable.`],
  [2, `Contrat tacitement reconduit : quelle durée ?`, `Indéterminée, sauf clause ou usage contraire (art. 1215 C. civ.).`],
  [3, `Délai de notification d'une violation à la CNIL ?`, `72 heures au plus après en avoir pris connaissance. Le passage à 96 heures n'est qu'une proposition.`],
  [3, `Quand faut-il informer les personnes concernées ?`, `Quand la violation présente un risque élevé pour leurs droits et libertés (art. 34 RGPD).`],
  [3, `Sous-traitant victime d'une violation : qui prévient-il ?`, `Le responsable de traitement, dans les meilleurs délais (art. 33 § 2 RGPD).`],
  [3, `Plafonds des amendes du RGPD ?`, `10 M€ ou 2 % ; 20 M€ ou 4 % du chiffre d'affaires mondial pour les manquements les plus graves.`],
  [3, `Hébergement de données de santé pour un tiers : quelle exigence ?`, `Un hébergeur certifié (art. L. 1111-8 CSP).`],
  [3, `Seuils de l'article 17 de la loi Sapin II ?`, `Au moins 500 salariés et plus de 100 M€ de chiffre d'affaires, cumulativement.`],
  [3, `À partir de quel effectif une procédure d'alerte interne est-elle obligatoire ?`, `50 salariés.`],
  [3, `Délais de traitement d'une alerte ?`, `Accusé de réception sous 7 jours ouvrés, retour dans les 3 mois.`],
  [3, `Effet d'une clause de médiation préalable obligatoire ignorée ?`, `Fin de non-recevoir (Ch. mixte, 14 févr. 2003).`],
  [3, `Peut-on organiser la médiation après avoir assigné ?`, `Non, l'irrecevabilité ne se régularise pas en cours d'instance (Ch. mixte, 12 déc. 2014).`],
  [3, `Trois conditions de la responsabilité contractuelle ?`, `Inexécution, préjudice, lien de causalité.`],
  [3, `Quels dommages contractuels sont réparés ?`, `Les dommages prévisibles lors de la conclusion, sauf faute lourde ou dolosive (art. 1231-3 C. civ.).`],
  [3, `Trois critères de la force majeure contractuelle ?`, `Hors du contrôle du débiteur, raisonnablement imprévisible, effets inévitables (art. 1218 C. civ.).`],
  [3, `Trois textes à citer sur la surveillance des salariés ?`, `Art. L. 1121-1, L. 1222-4 et L. 2312-38 du Code du travail.`],
  [3, `Quels sont les trois types de mesures attendus dans la note de conformité ?`, `Juridiques, organisationnelles et techniques.`],
  [3, `Préavis de rupture d'une relation commerciale : durée au-delà de laquelle elle n'est plus contestable ?`, `18 mois (art. L. 442-1 II C. com.).`],
  [3, `Assurance cyber : dans quel délai déposer plainte ?`, `72 heures après la connaissance de l'atteinte.`],
  [3, `Mesure permettant d'obtenir une preuve avant tout procès ?`, `L'article 145 du Code de procédure civile.`],
  [3, `Litige avec un hôpital public : quel juge ?`, `En principe le juge administratif, le contrat relevant de la commande publique.`],
  [3, `Comment hiérarchiser des risques ?`, `Matrice gravité × probabilité, puis ordre de priorité et moyens affectés.`],
  [1, `Délai de paiement maximal entre professionnels ?`, `60 jours après l'émission de la facture ou, par dérogation expresse, 45 jours fin de mois.`],
  [1, `Peut-on réclamer le bénéfice attendu d'un contrat jamais signé ?`, `Non (art. 1112 C. civ.) : seulement les dépenses et pertes causées par la faute.`],
  [1, `Force majeure ou imprévision : quel critère les sépare ?`, `L'exécution empêchée, ou seulement excessivement onéreuse.`],
  [1, `Que contient la mineure d'un syllogisme ?`, `Les faits du cas, qualifiés et placés face aux conditions de la règle. Aucune règle nouvelle.`],
  [1, `Que devient la première conclusion dans un syllogisme imbriqué ?`, `Un élément de la mineure du raisonnement suivant.`],
  [1, `Délai pour déclarer la cessation des paiements ?`, `45 jours, sauf conciliation demandée dans ce délai (art. L. 631-4 C. com.).`],
  [1, `Caution donnée par une SA : qui autorise ?`, `Le conseil d'administration (art. L. 225-35 C. com.).`],
  [1, `Trois indices de subordination ?`, `Le pouvoir de donner des ordres, de contrôler et de sanctionner.`],
  [4, `Délai pour engager une procédure disciplinaire ?`, `Deux mois à compter de la connaissance des faits (art. L. 1332-4 C. trav.).`],
  [4, `Objectifs communiqués en cours d'année : conséquence ?`, `En principe inopposables : la rémunération variable est due en totalité.`],
  [4, `Changer le lieu de travail sans clause de mobilité ?`, `Possible dans le même secteur géographique ; sinon l'accord du salarié est nécessaire.`],
  [4, `Quatre critères d'ordre des licenciements économiques ?`, `Charges de famille, ancienneté, difficultés de réinsertion, qualités professionnelles (art. L. 1233-5 C. trav.).`],
  [4, `Faut-il attendre la preuve du harcèlement pour agir ?`, `Non : l'obligation de sécurité impose de protéger et d'enquêter immédiatement.`],
  [4, `Que contient un reporting utile ?`, `Avancement, réussites, risques et décisions attendues, en une page.`],
  [4, `Le manager partie au conflit peut-il être médiateur ?`, `Non, il faut un tiers neutre.`],
  [4, `Confidentialité des consultations du juriste d'entreprise : quel texte ?`, `La loi n° 2026-122 du 23 février 2026, sous conditions strictes.`]
];
