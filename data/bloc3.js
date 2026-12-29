/* Bloc 3 : sujets et corrigés originaux. Chaque point de corrigé s'écrit "Critère | développement". */
window.SUJETS = window.SUJETS || [];
{
  const PROCESS = [
    `Structure de la note | Objet, constat, mesures (juridiques, organisationnelles, techniques), calendrier, pilotage. Un tableau croisant thème et type de mesure répond exactement à la consigne.`,
    `Accès numériques | Juridique : charte informatique opposable aux salariés. Organisationnel : habilitations par fonction, revue trimestrielle, retrait au départ. Technique : authentification multifacteur, gestionnaire de mots de passe, VPN, chiffrement des postes, journalisation.`,
    `Protection des données | Registre (art. 30 RGPD), analyse d'impact (art. 35), DPO s'il est obligatoire (art. 37), durées de conservation, minimisation, sauvegardes testées, mesures de sécurité adaptées au risque (art. 32).`,
    `Sous-traitants | Évaluation préalable, contrat conforme à l'article 28 RGPD (instructions, sécurité, sous-traitance ultérieure, audit, sort des données), encadrement des transferts hors UE (art. 44 à 49), contrôle annuel.`,
    `Gestion des incidents | Cellule désignée, registre des violations, notification à la CNIL sous 72 heures en cas de risque (art. 33), information des personnes en cas de risque élevé (art. 34).`,
    `Pratiques contractuelles | Modèles à jour et verrouillés, clausier, validation juridique des dérogations, revue annuelle, formation des commerciaux.`,
    `Culture de conformité | Code de conduite, formation à l'embauche puis chaque année, référent par service, comité de conformité trimestriel, indicateurs présentés à la direction.`
  ];
  const INCIDENT = [
    `Signalement | Un canal unique, connu de tous (adresse dédiée, formulaire, téléphone d'astreinte), un délai court (immédiat, au plus tard dans l'heure pour une suspicion cyber) et aucune sanction pour un signalement de bonne foi.`,
    `Qualification et traitement | Tri en trois niveaux (mineur, majeur, critique) sous 4 heures, confinement, désignation d'un pilote, escalade à la cellule de crise si le niveau est critique.`,
    `Obligations externes et délais | CNIL : 72 heures après la prise de connaissance. Client responsable de traitement : dans les meilleurs délais (art. 33 § 2 RGPD). Assureur cyber : plainte dans les 72 heures pour conserver l'indemnisation (art. L. 12-10-1 C. assur.).`,
    `Conservation des preuves | Copie des journaux et des disques avant toute remise en état, horodatage, empreinte numérique, constat de commissaire de justice si nécessaire, accès restreint au dossier de preuve.`,
    `Suivi et retour d'expérience | Registre des incidents, plan d'action avec responsable et date, bilan sous 30 jours, indicateurs : délai de détection, délai de résolution, taux de récidive.`,
    `Information des responsables | Matrice d'alerte : qui prévient qui, pour quel niveau, dans quel délai (direction, DPO, sécurité informatique, juridique, communication, CSE le cas échéant).`,
    `Lisibilité | Un schéma en 5 étapes ou un tableau « étape, responsable, délai, preuve » est explicitement admis par la consigne et se corrige plus favorablement qu'un long paragraphe.`
  ];
  const CLAUSE_LIM = [
    `Intérêt | Clause en principe valable entre professionnels : elle rend le risque prévisible et assurable, et plafonne la réparation.`,
    `Limite 1 : l'obligation essentielle | Réputée non écrite si elle prive de sa substance l'obligation essentielle du débiteur (art. 1170 C. civ. ; Com., 22 oct. 1996, Chronopost ; Com., 29 juin 2010, Faurecia).`,
    `Limite 2 : la faute | Inopérante en cas de dol ou de faute lourde (art. 1231-3 C. civ.). La répétition de manquements connus et non traités nourrit la faute lourde.`,
    `Limite 3 : le déséquilibre | Art. 1171 C. civ. dans un contrat d'adhésion ; art. L. 442-1 I, 2° C. com. entre partenaires commerciaux.`,
    `Limite 4 : les tiers et les autorités | Sans effet sur les sanctions de la CNIL ni sur le droit à réparation des personnes concernées (art. 82 RGPD).`
  ];
  const MEDIATION = [
    `Effet sur l'action | La clause qui institue un préalable obligatoire et suffisamment précis constitue une fin de non-recevoir (Ch. mixte, 14 févr. 2003, n° 00-19.423 ; art. 122 CPC).`,
    `Pas de rattrapage en cours de procès | Le défaut de médiation préalable ne se régularise pas pendant l'instance (Ch. mixte, 12 déc. 2014, n° 13-19.684) : l'adversaire devrait recommencer.`,
    `Effet sur la prescription | Elle est suspendue à compter de l'accord écrit ou, à défaut, de la première réunion de médiation (art. 2238 C. civ.).`,
    `Usage stratégique | Gain de temps, confidentialité, maintien de la relation. L'accord peut être rendu exécutoire. Les modes amiables ont été recodifiés aux articles 1528 et suivants CPC par le décret du 18 juillet 2025.`
  ];
  const STRAT = [
    `Étape 1 : figer la situation | Conservation des preuves, chronologie, consigne de ne rien reconnaître par écrit, déclaration à l'assureur.`,
    `Étape 2 : évaluer | Chiffrer trois scénarios (favorable, médian, défavorable) avec les coûts de procédure et l'effet d'image, puis provisionner.`,
    `Étape 3 : proposer | Plan de remédiation immédiat, geste commercial sans reconnaissance de responsabilité, médiation, puis protocole transactionnel avec concessions réciproques et confidentialité (art. 2044 C. civ.).`,
    `Étape 4 : préparer le contentieux | Avocat saisi, pièces classées, juridiction identifiée, mesures d'instruction avant procès si nécessaire (art. 145 CPC).`,
    `Image | Un porte-parole unique, un message factuel, une information des clients concernés cohérente avec les notifications officielles.`
  ];
  const T = [`Identification des risques`, `Mise en place de process de conformité`, `Gestion du contentieux`, `Procédure interne de gestion des incidents`];
  const mk = v => [
    { t: T[0], qs: [{ id: 'p1q1', m: 50, c: 'b3c1', q: `À partir des documents fournis, identifiez et qualifiez les principaux risques juridiques auxquels ${v.nom} est exposée. Vous justifierez vos réponses.`, k: v.r }] },
    { t: T[1], intro: `La direction vous demande de proposer des procédures permettant de sécuriser les pratiques internes.`, qs: [{ id: 'p2q1', m: 75, c: 'b3c2', q: `Rédigez une note structurée présentant les mesures à mettre en place afin de :<ul>${v.but.map(x => `<li>${x}</li>`).join('')}</ul>Votre réponse devra intégrer des mesures juridiques, organisationnelles et techniques.`, k: [...PROCESS, ...v.p] }] },
    { t: T[2], intro: v.litige, qs: [
      { id: 'p3q1', m: 20, c: 'b3c3', q: `Analysez les responsabilités susceptibles d'être engagées.`, k: v.c1 },
      { id: 'p3q2', m: 15, c: 'b3c3', q: `Expliquez l'intérêt et les limites de la clause de limitation de responsabilité.`, k: [...CLAUSE_LIM, ...v.c2] },
      { id: 'p3q3', m: 10, c: 'b3c4', q: `La clause de médiation préalable peut-elle avoir un impact sur la gestion du litige ?`, k: MEDIATION },
      { id: 'p3q4', m: 15, c: 'b3c3', q: `Proposez une stratégie de gestion du différend permettant de limiter les risques financiers, de préserver, si possible, la relation commerciale et de protéger l'image de l'entreprise.`, k: [...STRAT, ...v.c4] }] },
    { t: T[3], intro: `${v.nom} ne dispose actuellement d'aucune procédure claire de traitement des incidents internes.`, qs: [{ id: 'p4q1', m: 35, c: 'b3c4', q: `Proposez une procédure simplifiée permettant :<ul><li>le signalement des incidents ;</li><li>leur traitement ;</li><li>leur suivi ;</li><li>la conservation des preuves ;</li><li>l'information des responsables concernés.</li></ul>Vous pourrez présenter votre réponse sous forme de procédure ou de schéma organisationnel.`, k: [...INCIDENT, ...v.i] }] }
  ];
  const BUT = [`sécuriser les accès numériques ;`, `protéger les données ;`, `encadrer les relations avec les sous-traitants ;`, `améliorer la gestion des incidents ;`, `renforcer les pratiques contractuelles.`];
  const HIER = `Hiérarchisation | Terminer par une matrice gravité × probabilité et un ordre de priorité. Le référentiel évalue la cartographie et la hiérarchisation : une simple liste ne suffit pas.`;

  SUJETS.push({
    id: 'b3-finoria', b: 3, t: `Finoria`, sect: `Paiement et crédit en ligne`, op: `Données bancaires, algorithme de score, prestataires`,
    ctx: `<p>La société FINORIA est une entreprise française agréée comme établissement de paiement. Elle propose aux commerçants en ligne une solution de paiement fractionné.</p><p>L'entreprise connaît une croissance rapide et se développe dans plusieurs pays européens. Plusieurs incidents récents ont révélé des fragilités dans son organisation interne.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'analyser les risques et de proposer des solutions juridiques et organisationnelles adaptées.</p>`,
    docs: [
      [`Situation générale de l'entreprise`, `<p>FINORIA emploie 120 salariés. L'entreprise :</p><ul><li>collecte des données bancaires et de revenus ;</li><li>utilise un algorithme qui accepte ou refuse automatiquement les demandes de paiement fractionné ;</li><li>confie son support client à un prestataire établi hors de l'Union européenne ;</li><li>travaille avec 700 sites marchands.</li></ul><p>La direction reconnaît que :</p><ul><li>les contrôles sur l'identité des clients sont allégés en période de forte activité ;</li><li>le registre des prestataires informatiques n'est pas tenu ;</li><li>plusieurs contrats marchands datent d'avant l'agrément.</li></ul>`],
      [`Incident de cybersécurité`, `<p>Une salariée du service client a communiqué ses identifiants après avoir reçu un faux courriel de la direction informatique.</p><p>Trois jours plus tard, des paiements frauduleux sont constatés et les coordonnées de 9 000 clients circulent en ligne.</p><p>L'enquête interne révèle :</p><ul><li>l'absence d'authentification multifacteur sur l'outil interne ;</li><li>une alerte technique restée sans suite pendant deux jours ;</li><li>aucune formation à l'hameçonnage depuis deux ans.</li></ul>`],
      [`Difficultés contractuelles`, `<p>Le site marchand BELLORA reproche à FINORIA :</p><ul><li>trois interruptions de service pendant les soldes ;</li><li>des reversements effectués avec dix jours de retard ;</li><li>l'absence de réponse de l'assistance.</li></ul><p>BELLORA évalue sa perte de chiffre d'affaires à 280 000 €. Le contrat prévoit une clause limitant la responsabilité à 5 000 € et une clause de médiation préalable obligatoire.</p>`],
      [`Signalement interne`, `<p>Un analyste adresse un signalement à la direction. Il affirme que :</p><ul><li>l'algorithme refuse plus souvent les habitants de certains quartiers ;</li><li>le directeur des achats a choisi un prestataire dirigé par son frère, sans le déclarer ;</li><li>des opérations suspectes n'ont pas été examinées, faute de temps.</li></ul><p>Son supérieur lui a demandé de « retirer son message ».</p>`],
      [`Projet de développement`, `<p>La direction souhaite :</p><ul><li>renforcer la conformité interne ;</li><li>s'implanter en Italie et en Allemagne ;</li><li>rassurer ses investisseurs ;</li><li>préserver la confiance des sites marchands.</li></ul>`]],
    parts: mk({
      nom: `FINORIA`, but: BUT, litige: `Le litige avec BELLORA risque désormais d'évoluer vers un contentieux.`,
      r: [
        `Violation de données | Coordonnées de 9 000 clients diffusées : manquement probable à l'obligation de sécurité (art. 32 RGPD), notification à la CNIL sous 72 heures et information des personnes (art. 33 et 34). Sanction jusqu'à 10 M€ ou 2 % du chiffre d'affaires mondial ; 20 M€ ou 4 % pour les principes de base (art. 83).`,
        `Résilience opérationnelle | Établissement de paiement : le règlement (UE) 2022/2554 (DORA), applicable depuis le 17 janvier 2025, impose la gestion du risque informatique, la déclaration des incidents majeurs et un registre des prestataires informatiques, ici inexistant.`,
        `Paiements frauduleux | Les opérations non autorisées doivent en principe être remboursées immédiatement au payeur (art. L. 133-18 CMF), sauf fraude ou négligence grave de sa part. L'hameçonnage a visé la salariée, pas les clients.`,
        `Lutte contre le blanchiment | Contrôles d'identité allégés et opérations suspectes non examinées : manquement aux obligations de vigilance et de déclaration à Tracfin (art. L. 561-2 s. CMF), sanctionné par l'ACPR.`,
        `Décision automatisée et discrimination | Refus entièrement automatique : art. 22 RGPD (CJUE, 7 déc. 2023, SCHUFA, C-634/21), droit à une intervention humaine. Le lieu de résidence est un critère de discrimination prohibé (art. 225-1 C. pén.). L'évaluation de la solvabilité est un système d'IA à haut risque ; ces obligations sont reportées au 2 décembre 2027.`,
        `Lanceur d'alerte | Demander de « retirer le message » expose à la qualification d'entrave et de représailles. Dès 50 salariés, une procédure de recueil est obligatoire (loi du 9 décembre 2016 modifiée en 2022, art. 8) ; l'identité de l'auteur est confidentielle.`,
        `Conflit d'intérêts | Prestataire dirigé par le frère du directeur des achats : manquement à la loyauté, risque de surcoût et, selon les faits, corruption privée (art. 445-1 et 445-2 C. pén.).`,
        `Sous-traitant hors UE | Transfert de données à encadrer (clauses contractuelles types, évaluation du pays) et contrat de l'article 28 RGPD à vérifier.`, HIER],
      p: [
        `Adaptation au cas : l'algorithme | Test de biais périodique, suppression du critère géographique, intervention humaine sur demande, documentation : mesures à la fois juridiques et techniques.`,
        `Adaptation au cas : conflits d'intérêts | Déclaration annuelle d'intérêts, abstention de la personne concernée, double validation des achats, registre tenu par la conformité.`],
      c1: [
        `Responsabilité contractuelle envers BELLORA | Inexécution (interruptions, retards, silence) : art. 1217 et 1231-1 C. civ. BELLORA doit prouver l'inexécution, le préjudice et le lien de causalité.`,
        `Étendue du préjudice | Seul le dommage prévisible est réparé, sauf faute lourde ou dolosive (art. 1231-3) : la perte de marge se répare, pas le chiffre d'affaires brut de 280 000 €.`,
        `Obligation de moyens ou de résultat | À déterminer selon la rédaction : un délai de reversement ferme relève plutôt du résultat, la disponibilité d'un service en ligne dépend du taux promis.`,
        `Responsabilité envers les clients victimes | Art. 82 RGPD : violation, dommage et lien de causalité doivent être établis. Le remboursement des opérations non autorisées obéit à un régime propre.`,
        `Recours et responsabilités internes | Recours contre le prestataire défaillant. La salariée piégée n'engage pas sa responsabilité pécuniaire, sauf faute lourde ; l'employeur répond de l'organisation défaillante.`],
      c2: [`Application au cas | 5 000 € pour un enjeu de 280 000 € et trois pannes en pleine période de soldes : plafond contestable sur le terrain de la substance de l'obligation et de la faute lourde.`],
      c4: [`Adaptation au cas | Proposer à BELLORA un calendrier de reversement garanti et des pénalités de service pour l'avenir, plutôt qu'un simple chèque.`],
      i: [
        `Double notification sectorielle | Ajouter la déclaration de l'incident majeur à l'autorité financière compétente (ACPR) au titre de DORA, distincte de celle faite à la CNIL.`,
        `Circuit séparé pour les alertes | Accusé de réception sous 7 jours ouvrés, retour dans les 3 mois, confidentialité (décret n° 2022-1284) : ne pas confondre avec l'incident technique.`]
    })
  });

  SUJETS.push({
    id: 'b3-logitrans', b: 3, t: `Logitrans`, sect: `Transport et logistique`, op: `Corruption, géolocalisation, rançongiciel`,
    ctx: `<p>La société LOGITRANS est une entreprise française spécialisée dans le transport et l'entreposage de produits alimentaires pour la grande distribution.</p><p>Elle vient d'ouvrir deux plateformes à l'étranger. Plusieurs incidents récents ont révélé des fragilités importantes dans son organisation interne.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'analyser les risques et de proposer des solutions juridiques et organisationnelles adaptées.</p>`,
    docs: [
      [`Situation générale de l'entreprise`, `<p>LOGITRANS emploie <b>640 salariés</b> et réalise un chiffre d'affaires de <b>130 millions d'euros</b>. L'entreprise :</p><ul><li>géolocalise ses camions en continu, y compris pendant les pauses ;</li><li>recourt à 85 transporteurs sous-traitants ;</li><li>fait appel à des intermédiaires pour obtenir des autorisations à l'étranger.</li></ul><p>La direction reconnaît que :</p><ul><li>il n'existe ni cartographie des risques de corruption, ni code de conduite ;</li><li>les documents sociaux des sous-traitants ne sont pas vérifiés ;</li><li>les agences utilisent leurs propres modèles de contrats.</li></ul>`],
      [`Incident de cybersécurité`, `<p>Un rançongiciel a bloqué le système d'exploitation pendant quatre jours. Une rançon est demandée.</p><p>L'enquête interne révèle :</p><ul><li>un accès à distance resté ouvert au nom d'un ancien prestataire ;</li><li>des sauvegardes stockées sur le même réseau ;</li><li>la copie des dossiers du personnel par les attaquants.</li></ul><p>Le service informatique a commencé à réinstaller les serveurs avant toute analyse.</p>`],
      [`Difficultés contractuelles`, `<p>L'enseigne FRAÎCHEVAL reproche à LOGITRANS :</p><ul><li>42 livraisons manquées ou tardives pendant l'attaque ;</li><li>la perte de marchandises réfrigérées ;</li><li>une information reçue seulement au troisième jour.</li></ul><p>Elle retient 190 000 € de factures. Le contrat-cadre prévoit une clause de limitation de responsabilité à 20 % du prix du transport et une clause de médiation préalable obligatoire.</p>`],
      [`Signalement interne`, `<p>Une comptable adresse un signalement à la direction. Elle affirme que :</p><ul><li>un intermédiaire étranger a été payé 60 000 € sans justificatif ;</li><li>un acheteur de la grande distribution a reçu un séjour offert ;</li><li>un sous-traitant ferait travailler des chauffeurs non déclarés.</li></ul>`],
      [`Projet de développement`, `<p>La direction souhaite :</p><ul><li>mettre en place un programme de conformité ;</li><li>réduire l'empreinte carbone de la flotte ;</li><li>répondre aux questionnaires éthiques de ses clients ;</li><li>protéger la réputation de l'entreprise.</li></ul>`]],
    parts: mk({
      nom: `LOGITRANS`, but: [`sécuriser les accès numériques ;`, `protéger les données ;`, `encadrer les relations avec les sous-traitants et les intermédiaires ;`, `prévenir la corruption ;`, `améliorer la gestion des incidents ;`, `renforcer les pratiques contractuelles.`],
      litige: `Le litige avec l'enseigne FRAÎCHEVAL risque désormais d'évoluer vers un contentieux.`,
      r: [
        `Seuils Sapin II atteints | 640 salariés et 130 M€ : les deux seuils (500 salariés et 100 M€) sont dépassés. L'article 17 de la loi du 9 décembre 2016 impose huit mesures. Leur absence est un manquement en soi, sanctionné par l'AFA (jusqu'à 1 M€ pour la société, 200 000 € pour le dirigeant).`,
        `Faits de corruption possibles | Paiement sans justificatif à un intermédiaire et séjour offert à un acheteur : corruption d'agent public étranger ou corruption privée (art. 445-1 C. pén.). Enquête interne, suspension des paiements, étude d'une convention judiciaire d'intérêt public.`,
        `Travail dissimulé chez un sous-traitant | Obligation de vigilance du donneur d'ordre : documents à demander à la conclusion puis tous les six mois, pour les contrats d'au moins 5 000 € HT (art. L. 8222-1 s. et D. 8222-5 C. trav.). À défaut, solidarité financière.`,
        `Géolocalisation continue | Atteinte disproportionnée aux libertés (art. L. 1121-1 C. trav.) : le salarié doit pouvoir désactiver le dispositif pendant ses pauses. Information individuelle (art. L. 1222-4) et consultation du CSE (art. L. 2312-38).`,
        `Violation de données du personnel | Dossiers copiés : confidentialité et disponibilité atteintes, notification à la CNIL sous 72 heures, information des salariés si le risque est élevé.`,
        `Continuité et cybersécurité | Accès d'un ancien prestataire et sauvegardes sur le même réseau : manquement à l'article 32 RGPD. Vérifier l'assujettissement à la loi n° 2026-1234 du 23 décembre 2026 (transposition de NIS 2), selon le secteur et la taille.`,
        `Preuves compromises | La réinstallation immédiate des serveurs détruit les traces utiles à la plainte, à l'assureur et au litige.`,
        `Lanceuse d'alerte | Protection contre les représailles et confidentialité ; procédure de recueil obligatoire dès 50 salariés.`, HIER],
      p: [
        `Adaptation au cas : les huit mesures de l'article 17 | Code de conduite, dispositif d'alerte, cartographie des risques, évaluation des tiers, contrôles comptables, formation, régime disciplinaire, contrôle et évaluation du dispositif. À citer toutes, elles sont attendues.`,
        `Adaptation au cas : cadeaux et intermédiaires | Seuil chiffré, registre, validation préalable, paiement seulement sur facture et preuve du service rendu.`,
        `Dimension ESG | Clause environnementale et sociale dans les contrats de sous-traitance, suivie par un indicateur.`],
      c1: [
        `Le transporteur est présumé responsable | Il est garant de la perte et de l'avarie (art. L. 133-1 C. com.), sauf force majeure, vice propre de la chose ou faute de l'expéditeur. Ce régime spécial prime sur le droit commun : le repérer fait la différence.`,
        `Une cyberattaque est-elle une force majeure ? | Elle suppose un événement échappant au contrôle du débiteur, raisonnablement imprévisible et aux effets inévitables (art. 1218 C. civ.). Un accès oublié et des sauvegardes non isolées rendent l'argument très fragile.`,
        `Défaut d'information | Trois jours de silence : manquement distinct, à la loyauté dans l'exécution (art. 1104 C. civ.), qui aggrave le dommage.`,
        `Rétention des factures | FRAÎCHEVAL invoque l'exception d'inexécution (art. 1219 C. civ.) : elle suppose une inexécution suffisamment grave et une réponse proportionnée. La compensation exige des créances certaines, liquides et exigibles.`,
        `Prescription courte | Les actions nées du contrat de transport se prescrivent par un an (art. L. 133-6 C. com.) : à inscrire tout de suite au calendrier.`],
      c2: [`Application au cas | En transport, un plafond est usuel, mais il cède devant la faute inexcusable du transporteur (art. L. 133-8 C. com.). 20 % du prix du transport pour des marchandises perdues est un plafond à discuter.`],
      c4: [`Adaptation au cas | Obtenir le paiement de la part non contestée des factures, consigner le reste et proposer un plan de continuité partagé.`],
      i: [
        `Ne pas réinstaller avant copie | L'erreur du document 2 doit être corrigée explicitement : isoler les machines, ne pas les éteindre sans avis technique, copier, puis restaurer.`,
        `Rançon | Déconseiller le paiement (aucune garantie, financement d'activités criminelles) ; décision réservée à la direction ; plainte dans les 72 heures pour l'assurance.`]
    })
  });

  SUJETS.push({
    id: 'b3-verdalia', b: 3, t: `Verdalia`, sect: `Alimentation et vente en ligne`, op: `Concurrence, avis en ligne, rupture de contrat`,
    ctx: `<p>La société VERDALIA est une entreprise française qui fabrique des compléments alimentaires, vendus en ligne et par un réseau de distributeurs.</p><p>Sa croissance est rapide et elle exporte dans quatre pays européens. Plusieurs incidents récents ont révélé des fragilités dans ses pratiques commerciales et son organisation interne.</p><p>Vous intervenez en qualité de juriste d'entreprise chargé d'analyser les risques et de proposer des solutions juridiques et organisationnelles adaptées.</p>`,
    docs: [
      [`Situation générale de l'entreprise`, `<p>VERDALIA emploie 62 salariés. L'entreprise :</p><ul><li>vend sur son site et par 30 distributeurs indépendants ;</li><li>impose à ses distributeurs un « prix public à respecter » ;</li><li>participe à un groupe professionnel où sont échangées des prévisions de tarifs ;</li><li>envoie des courriels publicitaires à toute personne ayant créé un compte.</li></ul><p>La direction reconnaît que :</p><ul><li>aucune formation au droit de la concurrence n'a été organisée ;</li><li>les contrats de distribution n'ont pas été mis à jour depuis 2019 ;</li><li>aucun registre des traitements n'est tenu.</li></ul>`],
      [`Incident de cybersécurité`, `<p>Un fichier de 38 000 clients, mentionnant leurs objectifs de santé (« sommeil », « diabète », « grossesse »), a été laissé accessible en ligne pendant trois semaines par l'agence chargée du site.</p><p>L'enquête interne révèle :</p><ul><li>l'absence de contrat écrit sur les données avec l'agence ;</li><li>aucune règle de durée de conservation ;</li><li>une découverte de l'incident par un client, et non par l'entreprise.</li></ul>`],
      [`Difficultés contractuelles`, `<p>VERDALIA a mis fin par simple courriel, avec un mois de préavis, à une relation commerciale de onze ans avec le distributeur NATURÉO, qui réalisait 60 % de son activité avec elle.</p><p>NATURÉO invoque :</p><ul><li>un préavis insuffisant ;</li><li>des retards de livraison répétés ;</li><li>des stocks invendus.</li></ul><p>Le contrat prévoit une clause de limitation de responsabilité à 10 000 € et une clause de médiation préalable obligatoire.</p>`],
      [`Signalement interne`, `<p>Une salariée du service marketing adresse un signalement à la direction. Elle affirme que :</p><ul><li>de faux avis positifs ont été publiés par des collègues ;</li><li>une étiquette promet de « prévenir le diabète » ;</li><li>un distributeur a été menacé de ne plus être livré s'il baissait ses prix.</li></ul>`],
      [`Projet de développement`, `<p>La direction souhaite :</p><ul><li>créer un programme de conformité incluant la concurrence ;</li><li>obtenir un label environnemental ;</li><li>sécuriser son réseau de distribution ;</li><li>protéger la réputation de la marque.</li></ul>`]],
    parts: mk({
      nom: `VERDALIA`, but: [`respecter les règles de concurrence ;`, `protéger les données ;`, `encadrer les relations avec les sous-traitants ;`, `fiabiliser la communication commerciale ;`, `améliorer la gestion des incidents ;`, `renforcer les pratiques contractuelles.`],
      litige: `Le litige avec NATURÉO risque désormais d'évoluer vers un contentieux.`,
      r: [
        `Prix de revente imposé | Imposer un prix aux distributeurs : entente verticale (art. L. 420-1 C. com. ; art. 101 TFUE), restriction caractérisée exclue de l'exemption par catégorie (règlement (UE) 2022/720), et infraction propre de prix minimum imposé (art. L. 442-6 C. com.). La menace de ne plus livrer aggrave le dossier.`,
        `Échange de prévisions de tarifs | Pratique concertée entre concurrents, même sans accord écrit. Sanction jusqu'à 10 % du chiffre d'affaires mondial (art. L. 464-2 C. com.). Conseil : quitter publiquement le groupe et étudier une demande de clémence.`,
        `Violation de données sensibles | « Diabète » et « grossesse » révèlent l'état de santé (art. 9 RGPD). Notification sous 72 heures et information des clients (risque élevé).`,
        `Sous-traitance sans contrat | Absence du contrat exigé par l'article 28 RGPD et de registre (art. 30) : le traitement de données sensibles exclut la dispense prévue pour les moins de 250 salariés.`,
        `Prospection électronique | Consentement préalable exigé, sauf client ayant déjà acheté un produit analogue et mis en mesure de s'opposer (art. L. 34-5 CPCE). Créer un compte n'est pas acheter.`,
        `Faux avis | Pratique commerciale trompeuse réputée telle en toutes circonstances (art. L. 121-4 C. conso.) : jusqu'à 2 ans d'emprisonnement et 300 000 € d'amende, montant porté au quintuple pour la personne morale.`,
        `Allégation thérapeutique | Une denrée ne peut pas se voir attribuer la propriété de prévenir une maladie (règlement (UE) n° 1169/2011, art. 7 ; règlement (CE) n° 1924/2006). Risque de qualification de médicament par présentation, et de retrait des produits.`,
        `Rupture brutale | Onze ans de relation, un mois de préavis (art. L. 442-1 II C. com.) : voir la partie 3.`, HIER],
      p: [
        `Adaptation au cas : programme concurrence | Cartographie des contacts avec les concurrents, règles de participation aux réunions professionnelles (ordre du jour, départ et protestation consignés), formation des commerciaux, prix conseillés seulement et sans pression.`,
        `Adaptation au cas : communication | Validation juridique des étiquettes et des allégations, interdiction écrite des faux avis, information sur les modalités de contrôle des avis.`,
        `Dimension ESG | Dossier de preuve avant toute allégation environnementale.`],
      c1: [
        `Rupture brutale de relation commerciale établie | Relation de onze ans, stable : préavis tenant compte de sa durée et des usages (art. L. 442-1 II C. com.). Un mois est manifestement insuffisant. L'auteur de la rupture ne peut plus être recherché pour durée insuffisante s'il a respecté 18 mois.`,
        `Préjudice réparable | La marge que NATURÉO aurait réalisée pendant le préavis manquant, et non la perte définitive du contrat. La dépendance économique (60 %) pèse sur la durée du préavis dû.`,
        `Retards de livraison | Responsabilité contractuelle distincte (art. 1231-1 C. civ.) : à prouver livraison par livraison.`,
        `Exception possible | La rupture sans préavis n'est admise qu'en cas d'inexécution suffisamment grave ou de force majeure : rien de tel dans les documents.`,
        `Juridiction spécialisée | Ces litiges relèvent de juridictions désignées par décret, avec la cour d'appel de Paris seule compétente en appel : à vérifier avant d'assigner.`],
      c2: [`Application au cas | L'article L. 442-1 II est d'ordre public : une clause limitant d'avance à 10 000 € la réparation d'une rupture brutale a peu de chances de prospérer ; elle garde de l'intérêt pour les retards de livraison.`],
      c4: [`Adaptation au cas | Proposer de rétablir les livraisons pendant un préavis raisonnable et de reprendre les stocks : la meilleure réduction du préjudice, donc du risque financier.`],
      i: [`Détection par un tiers | L'incident a été révélé par un client : prévoir une adresse publique de signalement, une surveillance des accès et l'obligation contractuelle de l'agence d'alerter dans les 24 heures.`]
    })
  });

  const b = (id, m, c, q, k) => ({ id, m, c, q, k });
  SUJETS.push({
    id: 'b3-blanc', b: 3, blanc: true, t: `Épreuve blanche ESAM : Alphatech`, sect: `Logiciels de santé`, op: `Données de santé, contentieux avec un établissement`,
    ctx: `<p>C'est l'épreuve blanche fournie par l'école. <b>L'énoncé n'est pas reproduit ici</b> : ouvrez « EC3 BLANCHE.pdf » dans votre dossier partagé (EC BLANC BLOC 2 ET 3), puis composez dans cette copie.</p><p>Le corrigé est une proposition d'entraînement, pas un corrigé officiel de l'école.</p>`,
    docs: [[`Repères pour la relecture`, `<p>Quatre faits commandent l'essentiel des points :</p><ul><li>les données traitées sont des données de santé ;</li><li>85 salariés : le seuil de 50 est franchi, celui de Sapin II ne l'est pas ;</li><li>les clients sont des hôpitaux et des cliniques : public ou privé, le juge change ;</li><li>le contrat contient un plafond et une médiation obligatoire.</li></ul>`]],
    parts: [
      { t: T[0], qs: [b('p1q1', 50, 'b3c1', `Identification et qualification des principaux risques juridiques.`, [
        `Données de santé et violation | Données sensibles (art. 9 RGPD), défaut de sécurité (art. 32), notification sous 72 heures (art. 33) et information des personnes (art. 34). Sanctions de l'article 83.`,
        `Rôle d'ALPHATECH | Pour les données des patients, elle agit souvent comme sous-traitant des établissements : elle doit alors les alerter dans les meilleurs délais (art. 33 § 2) et respecter l'article 28. Distinction rarement faite, donc valorisée.`,
        `Sous-traitants étrangers et hébergement | Transferts hors UE (art. 44 à 49) et certification de l'hébergeur de données de santé (art. L. 1111-8 CSP).`,
        `Surveillance des salariés | Proportionnalité (art. L. 1121-1 C. trav.), information préalable (art. L. 1222-4), consultation du CSE (art. L. 2312-38), analyse d'impact si nécessaire. Un dispositif illicite fragilise aussi la preuve disciplinaire.`,
        `Contrats anciens | Clauses obsolètes ou non conformes : risque de clause réputée non écrite et engagements incohérents d'un client à l'autre.`,
        `Contentieux avec l'établissement | Dysfonctionnements, retards de maintenance, absence de réponse : responsabilité contractuelle.`,
        `Signalement interne | 85 salariés : procédure de recueil obligatoire dès 50 (loi du 9 décembre 2016, art. 8), confidentialité, interdiction des représailles. La transmission par erreur au prestataire est elle-même une violation de données.`,
        `Ce qui ne s'applique pas | L'article 17 de la loi Sapin II vise les entreprises d'au moins 500 salariés et de plus de 100 M€ de chiffre d'affaires. Le dire montre la maîtrise des seuils ; un programme volontaire reste recommandé.`, HIER])] },
      { t: T[1], qs: [b('p2q1', 75, 'b3c2', `Note structurée : accès, données, sous-traitants, incidents, pratiques contractuelles.`, [...PROCESS, `Adaptation au cas | Règles d'usage personnel de l'ordinateur professionnel, travail à distance par VPN, hébergeur certifié pour les données de santé, réduction du nombre d'habilités signalé au document 4.`])] },
      { t: T[2], qs: [
        b('p3q1', 20, 'b3c3', `<b>Question 1.</b> Responsabilités susceptibles d'être engagées.`, [
          `Responsabilité contractuelle | Art. 1217 et 1231-1 C. civ. : inexécution, préjudice, lien de causalité. Distinguer le dysfonctionnement (moyens ou résultat selon le contrat) et les délais de maintenance (engagement mesurable).`,
          `Préjudice réparable | Dommage prévisible seulement, sauf faute lourde ou dolosive (art. 1231-3). L'établissement doit chiffrer l'interruption.`,
          `Quel juge ? | Clinique privée : juge judiciaire (en principe le tribunal de commerce). Hôpital public : le contrat relève en principe de la commande publique et du juge administratif. Point fin, très valorisé.`,
          `Responsabilité liée aux données | Art. 82 RGPD envers les personnes ; manquements administratifs devant la CNIL.`,
          `Salarié et prestataires | Le salarié n'engage sa responsabilité pécuniaire qu'en cas de faute lourde ; recours possible contre le prestataire défaillant.`]),
        b('p3q2', 15, 'b3c3', `<b>Question 2.</b> Intérêt et limites de la clause de limitation de responsabilité.`, CLAUSE_LIM),
        b('p3q3', 10, 'b3c4', `<b>Question 3.</b> Impact de la clause de médiation préalable.`, MEDIATION),
        b('p3q4', 15, 'b3c3', `<b>Question 4.</b> Stratégie de gestion du différend.`, [...STRAT, `Adaptation au cas | Équipe dédiée au rétablissement du service de l'établissement : la continuité des soins prime et réduit le préjudice.`])] },
      { t: T[3], qs: [b('p4q1', 35, 'b3c4', `Procédure de gestion des incidents.`, INCIDENT)] }]
  });
  window.M3 = { mk, BUT, HIER };
}
