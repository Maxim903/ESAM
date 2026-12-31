/* Textes à mobiliser : ce que dit chaque article, en une ligne. L'annexe « Articles de loi » de chaque sujet est construite
   à partir des articles cités dans son corrigé ; elle suit donc toute modification du corrigé. */
{
  const C = {}, code = (k, nom, t) => { C[k] = { nom, a: new Map(t.trim().split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })) }; };
  code('C. civ.', 'Code civil', `
1|La loi entre en vigueur le lendemain de sa publication, sauf autre date.
6|On ne déroge pas par contrat à l'ordre public.
9|Chacun a droit au respect de sa vie privée.
1103|Le contrat légalement formé tient lieu de loi aux parties.
1104|Le contrat se négocie, se forme et s'exécute de bonne foi.
1112|Négociations libres mais de bonne foi ; la rupture fautive n'indemnise pas le gain attendu.
1112-1|Celui qui connaît une information déterminante pour l'autre doit la lui donner.
1112-2|L'usage non autorisé d'une information confidentielle engage la responsabilité.
1114|L'offre comprend les éléments essentiels et la volonté d'être lié.
1116|L'offre ne peut être retirée avant son délai ; sinon, responsabilité sans gain attendu.
1118|L'acceptation non conforme à l'offre est une offre nouvelle.
1119|Conditions générales : opposables si connues et acceptées ; les clauses contradictoires sont sans effet.
1120|Le silence ne vaut pas acceptation, sauf exception.
1121|Le contrat est conclu quand l'acceptation parvient à l'offrant.
1123|Pacte de préférence : proposer en priorité au bénéficiaire.
1124|Promesse unilatérale : la révocation n'empêche pas la formation du contrat.
1128|Validité : consentement, capacité, contenu licite et certain.
1130|L'erreur, le dol et la violence vicient le consentement s'ils sont déterminants.
1131|Les vices du consentement sont une cause de nullité relative.
1136|L'erreur sur la valeur n'est pas une cause de nullité.
1137|Dol : manœuvres, mensonges ou dissimulation intentionnelle.
1138|Le dol peut venir du représentant ou d'un tiers de connivence.
1139|L'erreur née d'un dol est toujours excusable.
1143|Violence : abus d'un état de dépendance pour un avantage excessif.
1156|L'acte accompli sans pouvoir est inopposable au représenté, sauf croyance légitime du tiers.
1162|Le contrat ne peut déroger à l'ordre public, ni par ses stipulations, ni par son but.
1164|Contrat-cadre : le prix peut être fixé par une partie, qui doit le motiver.
1165|Prestation de services : à défaut d'accord, le créancier fixe le prix et le motive.
1170|La clause qui vide l'obligation essentielle de sa substance est réputée non écrite.
1171|Contrat d'adhésion : la clause non négociable créant un déséquilibre significatif est réputée non écrite.
1178|Le contrat qui ne remplit pas les conditions de validité est nul ; restitutions et réparation possibles.
1179|Nullité absolue pour l'intérêt général, relative pour un intérêt privé.
1181|La nullité relative n'est demandée que par la partie protégée ; elle peut être confirmée.
1184|Nullité partielle : la clause seule tombe si elle n'était pas déterminante.
1195|Imprévision : demander à renégocier un contrat devenu excessivement onéreux.
1210|Les engagements perpétuels sont interdits.
1211|Contrat à durée indéterminée : chacun peut y mettre fin avec un préavis raisonnable.
1214|Renouvellement : nouveau contrat, au contenu identique, à durée indéterminée.
1215|Tacite reconduction : la poursuite après le terme produit les effets d'un renouvellement.
1216|Cession de contrat : accord du cocontractant, qui peut être donné d'avance.
1217|Les sanctions de l'inexécution : suspendre, forcer, réduire le prix, résoudre, réparer.
1218|Force majeure : événement extérieur, imprévisible et irrésistible.
1219|Exception d'inexécution : ne pas exécuter si l'autre manque gravement à son obligation.
1223|Réduction du prix en cas d'exécution imparfaite.
1224|Résolution : clause, notification en cas d'inexécution grave, ou juge.
1226|Résolution par notification, après mise en demeure, aux risques du créancier.
1231|Les dommages-intérêts supposent une mise en demeure, sauf inexécution définitive.
1231-1|Le débiteur répond de l'inexécution ou du retard, sauf force majeure.
1231-3|Seul le dommage prévisible se répare, sauf faute lourde ou dolosive.
1231-5|Clause pénale : le juge peut modérer ou augmenter une somme manifestement excessive ou dérisoire.
1240|Toute faute qui cause un dommage oblige à le réparer.
1242|On répond aussi du fait des personnes et des choses dont on a la garde.
1245|Le producteur répond du dommage causé par un défaut de son produit.
1245-3|Un produit est défectueux s'il n'offre pas la sécurité attendue.
1245-6|Producteur inconnu : le vendeur répond, sauf à le désigner dans les trois mois.
1245-14|Entre professionnels, une clause peut limiter la réparation des biens professionnels, pas celle des personnes.
1246|Le responsable d'un préjudice écologique doit le réparer.
1304|L'obligation conditionnelle dépend d'un événement futur et incertain.
1591|Le prix de vente est déterminé et désigné par les parties.
1592|Le prix peut être laissé à l'estimation d'un tiers.
1641|Le vendeur garantit les défauts cachés qui rendent la chose impropre à l'usage.
1643|Le vendeur garantit même les vices qu'il ignorait, sauf clause contraire.
1644|L'acheteur choisit : rendre la chose ou garder et réduire le prix.
1645|Le vendeur qui connaissait les vices doit tous les dommages-intérêts.
1648|L'action en vices cachés s'exerce dans les deux ans de la découverte.
1792|Le constructeur répond de plein droit des dommages compromettant la solidité ou l'usage.
1792-5|La clause qui écarte la garantie des constructeurs est réputée non écrite.
1832|Société : apports, partage des bénéfices ou de l'économie, contribution aux pertes.
1843|Actes passés avant l'immatriculation : le signataire est tenu, sauf reprise.
1843-2|Les droits suivent les apports ; l'apport en industrie n'entre pas dans le capital.
1843-4|Prix des droits sociaux contesté : il est fixé par un expert.
2044|Transaction : contrat écrit, avec concessions réciproques, qui met fin au litige.
2048|La transaction se limite à son objet.
2052|La transaction empêche une nouvelle action ayant le même objet.
2061|La clause compromissoire est inopposable à qui n'a pas contracté comme professionnel.
2224|Prescription de droit commun : cinq ans.
2238|La médiation ou la conciliation suspend la prescription.
2300|Cautionnement disproportionné d'une personne physique : réduit à ses moyens.
1833|La société est gérée dans son intérêt social, en considérant les enjeux sociaux et environnementaux.
1835|Statuts écrits : apports, forme, objet, dénomination, siège, capital, durée.
1842|La société a la personnalité morale à compter de l'immatriculation.
1844-1|Partage des résultats ; la clause privant un associé de tout profit est réputée non écrite.
2062|Convention de procédure participative.
2299|Le créancier professionnel met en garde la caution personne physique.`);
  code('C. com.', 'Code de commerce', `
L. 110-1|Liste des actes de commerce.
L. 110-3|Entre commerçants, la preuve est libre.
L. 110-4|Prescription de cinq ans pour les obligations nées du commerce.
L. 121-1|Est commerçant celui qui exerce des actes de commerce à titre de profession habituelle.
L. 123-8|Le commerçant non immatriculé ne peut se prévaloir de sa qualité, mais en a les obligations.
L. 123-22|Documents comptables et pièces : conservation pendant dix ans.
L. 133-1|Le transporteur est garant de la perte et des avaries.
L. 133-2|Le transporteur répond du retard, sauf force majeure.
L. 133-6|Les actions nées du transport se prescrivent par un an.
L. 133-8|Transporteur : seule la faute inexcusable équivaut au dol.
L. 141-5|Privilège du vendeur : il ne porte que sur les éléments du fonds.
L. 141-12|La cession de fonds est publiée dans les quinze jours.
L. 141-14|Les créanciers du vendeur peuvent faire opposition au prix dans les dix jours.
L. 141-23|Vente du fonds : information préalable des salariés.
L. 145-1|Statut des baux commerciaux : local où un fonds est exploité par une personne immatriculée.
L. 145-4|Durée de neuf ans ; le locataire peut partir tous les trois ans.
L. 145-5|Bail dérogatoire : trois ans au plus.
L. 145-8|Droit au renouvellement du propriétaire du fonds.
L. 145-14|Refus de renouvellement : indemnité d'éviction égale au préjudice.
L. 145-17|Refus sans indemnité : motif grave et légitime, ou immeuble insalubre.
L. 145-28|Le locataire reste dans les lieux jusqu'au paiement de l'indemnité.
L. 145-32-1|Paiement mensuel du loyer à la demande de certains locataires.
L. 145-33|Le loyer renouvelé correspond à la valeur locative.
L. 145-34|Le loyer renouvelé est plafonné, sauf modification notable.
L. 145-60|Les actions relatives au statut se prescrivent par deux ans.
L. 151-1|Secret des affaires : information peu connue, de valeur, et protégée par des mesures raisonnables.
L. 210-6|La société a la personnalité morale à compter de son immatriculation.
L. 221-14|La cession de parts est opposable à la société puis, après publicité, aux tiers.
L. 223-14|SARL : la cession à un tiers suppose l'accord de la majorité des associés, représentant la moitié des parts.
L. 223-16|SARL : les parts sont librement cessibles entre associés, sauf clause contraire.
L. 223-17|SARL : la cession de parts suit les formes d'opposabilité de la SNC.
L. 223-18|SARL : le gérant engage la société envers les tiers.
L. 223-22|SARL : le gérant répond des infractions, violations des statuts et fautes de gestion.
L. 223-25|SARL : révocation du gérant ; dommages-intérêts si elle est sans juste motif.
L. 223-26|SARL : approbation des comptes dans les six mois de la clôture.
L. 223-30|SARL : modification des statuts à la majorité des deux tiers, avec quorum.
L. 223-31|SARL à associé unique : décisions consignées dans un registre.
L. 223-42|SARL : capitaux propres sous la moitié du capital, consultation dans les quatre mois.
L. 225-35|SA : le conseil fixe les orientations et autorise les garanties.
L. 225-38|SA : la convention entre la société et un dirigeant est autorisée par le conseil.
L. 225-39|SA : exception pour les opérations courantes à des conditions normales.
L. 225-42|SA : la convention non autorisée et dommageable peut être annulée.
L. 225-43|SA : prêts et cautions aux dirigeants personnes physiques interdits.
L. 225-56|SA : le directeur général a les pouvoirs les plus étendus ; leurs limites sont inopposables aux tiers.
L. 225-102-1|Grands groupes : plan de vigilance établi, publié et appliqué.
L. 225-102-2|Manquement à la vigilance : réparation du dommage évitable.
L. 225-132|Augmentation de capital : droit préférentiel de souscription des actionnaires.
L. 225-135|L'assemblée peut supprimer le droit préférentiel de souscription.
L. 225-138|L'augmentation de capital peut être réservée à des personnes désignées.
L. 225-216|Une société ne finance ni ne garantit l'achat de ses propres actions.
L. 225-251|Les dirigeants répondent de leurs fautes de gestion.
L. 225-252|Les actionnaires peuvent agir contre les dirigeants au nom de la société.
L. 227-1|La SAS suit certaines règles de la SA.
L. 227-5|SAS : les statuts fixent les conditions de la direction.
L. 227-6|SAS : le président engage la société, même hors de l'objet social, sauf mauvaise foi du tiers.
L. 227-9|SAS : les statuts fixent les décisions collectives et leurs formes.
L. 227-10|SAS : rapport aux associés sur les conventions avec les dirigeants.
L. 227-14|SAS : les statuts peuvent exiger un agrément pour céder des actions.
L. 227-15|SAS : la cession contraire aux statuts est nulle.
L. 227-19|SAS : certaines clauses ne s'adoptent ou ne se changent qu'à l'unanimité.
L. 22-10-10|Sociétés cotées : le rapport sur le gouvernement d'entreprise explique les écarts au code suivi.
L. 23-10-1|Vente de titres : information préalable des salariés des petites et moyennes entreprises.
L. 232-12|Distribution de dividendes : décision des associés après approbation des comptes.
L. 236-1|Fusion et scission : définition et régime général.
L. 236-3|Fusion : transmission universelle du patrimoine et dissolution sans liquidation.
L. 236-9|Fusion : décision des assemblées de chaque société.
L. 236-10|Fusion : rapport du commissaire à la fusion, sauf dispense.
L. 236-11|Fusion simplifiée avec une filiale à 100 %.
L. 236-27|Apport partiel d'actif placé sous le régime des scissions.
L. 241-3|SARL : abus de biens sociaux du gérant.
L. 242-6|SA : abus de biens sociaux et comptes infidèles.
L. 244-1|Les délits de la SA s'appliquent aux dirigeants de SAS.
L. 330-3|Avant d'exiger une exclusivité, remettre un document d'information vingt jours plus tôt.
L. 341-2|Commerce de détail : clause post-contractuelle limitée au local, à un an et au savoir-faire.
L. 420-1|Les ententes qui faussent la concurrence sont interdites.
L. 420-2|L'abus de position dominante et l'abus de dépendance économique sont interdits.
L. 420-3|Tout engagement lié à une pratique interdite est nul.
L. 420-6|Participer personnellement et frauduleusement à une entente est un délit.
L. 430-1|Concentration : fusion ou prise de contrôle durable.
L. 430-2|Seuils de chiffre d'affaires qui imposent la notification.
L. 430-4|La concentration notifiable attend l'accord de l'Autorité de la concurrence.
L. 430-8|Réalisation sans notification ou avant accord : sanction pécuniaire.
L. 441-10|Délais de paiement : 60 jours après la facture ou 45 jours fin de mois ; pénalités de retard.
D. 441-5|Indemnité de recouvrement : 40 € par facture en retard.
L. 441-16|Non-respect des délais de paiement : amende administrative.
L. 442-1|Avantage sans contrepartie, déséquilibre significatif (I) et rupture brutale (II).
L. 442-3|Sont nulles les clauses d'alignement automatique sur les conditions d'un concurrent.
L. 442-5|La revente à perte est interdite, sauf exceptions.
L. 442-6|Imposer un prix de revente minimal est interdit.
L. 464-2|Autorité de la concurrence : sanctions jusqu'à 10 % du chiffre d'affaires mondial, clémence.
L. 611-4|Conciliation : difficultés avérées ou prévisibles, cessation des paiements de 45 jours au plus.
L. 620-1|Sauvegarde : difficultés insurmontables, sans cessation des paiements.
L. 622-13|L'ouverture de la procédure ne met pas fin aux contrats en cours.
L. 622-21|L'ouverture arrête les poursuites individuelles.
L. 622-24|Les créanciers déclarent leurs créances.
R. 622-24|Délai de déclaration : deux mois après la publication au BODACC.
L. 624-9|Revendication d'un meuble : trois mois après la publication du jugement.
L. 624-16|Réserve de propriété : le bien encore présent en nature peut être revendiqué.
L. 631-1|Cessation des paiements : actif disponible insuffisant pour le passif exigible.
L. 631-4|L'ouverture est demandée dans les 45 jours de la cessation des paiements.
L. 631-14|Le redressement suit plusieurs règles de la sauvegarde.
L. 632-1|Actes nuls de plein droit passés depuis la cessation des paiements.
L. 632-2|Paiements annulables si le créancier connaissait la cessation des paiements.
L. 642-2|Contenu et date limite des offres de reprise.
L. 642-3|Le débiteur, ses dirigeants et leurs proches ne peuvent en principe acquérir.
L. 642-5|Le tribunal retient l'offre qui assure le mieux emploi, paiement et garanties.
L. 642-7|Le tribunal désigne les contrats cédés avec l'entreprise.
L. 642-12|Sort des sûretés sur les biens cédés.
L. 651-2|Faute de gestion : le dirigeant peut supporter l'insuffisance d'actif.
L. 653-8|Interdiction de gérer, notamment pour une déclaration sciemment omise.
L. 821-6|Entrave au contrôle du commissaire aux comptes (numérotation à vérifier).
L. 123-12|Comptabilité : enregistrement, inventaire, bilan, compte de résultat, annexe.
L. 142-2|Éléments du fonds de commerce pouvant être nantis.
L. 144-1|Location-gérance du fonds de commerce.
L. 210-2|Forme, durée, dénomination, siège, objet et capital figurent dans les statuts.
L. 221-1|SNC : associés commerçants, tenus indéfiniment et solidairement.
L. 223-7|SARL : un cinquième au moins des apports en numéraire est libéré.
L. 223-19|SARL : conventions entre la société et son gérant ou un associé.
L. 223-21|SARL : prêts et cautions interdits au profit des dirigeants et associés personnes physiques.
L. 224-2|SA : capital minimal de 37 000 euros.
L. 225-3|Actions en numéraire libérées de moitié au moins, le solde dans les cinq ans.
L. 227-12|SAS : prêts et cautions interdits au profit des dirigeants.
L. 234-1|Alerte du commissaire aux comptes dans la SA.
L. 410-2|Les prix sont librement déterminés par la concurrence.
L. 526-22|Entrepreneur individuel : patrimoine professionnel séparé.
L. 611-2|Le président du tribunal peut convoquer le dirigeant d'une entreprise en difficulté.
L. 611-3|Mandat ad hoc.
L. 640-1|Liquidation : cessation des paiements et redressement manifestement impossible.
L. 650-1|Soutien abusif : fraude, immixtion caractérisée ou garanties disproportionnées.
L. 654-2|Banqueroute.
L. 721-3|Compétence du tribunal de commerce.`);
  code('CPI', 'Code de la propriété intellectuelle', `
L. 111-1|L'auteur a un droit sur son œuvre du seul fait de sa création.
L. 112-1|Toutes les œuvres de l'esprit sont protégées, quels que soient genre et mérite.
L. 113-3|Œuvre de collaboration : propriété commune, exploitation d'un commun accord.
L. 113-5|Œuvre collective : propriété de celui qui la dirige et la divulgue.
L. 113-9|Logiciel créé par un salarié : droits à l'employeur.
L. 113-9-1|Logiciel créé par un stagiaire ou assimilé : droits à la structure, sous conditions.
L. 122-5-3|Fouille de textes et de données : permise, sauf opposition du titulaire.
L. 131-1|La cession globale des œuvres futures est nulle.
L. 131-2|Les contrats d'exploitation des droits d'auteur sont constatés par écrit.
L. 131-3|Chaque droit cédé est mentionné et délimité : étendue, destination, lieu, durée.
L. 131-4|Rémunération proportionnelle ou, dans certains cas, forfaitaire.
L. 132-34|Le droit d'exploitation d'un logiciel peut être nanti, par écrit et avec inscription.
L. 341-1|Base de données : le producteur protège son investissement substantiel.
L. 611-6|Le droit au brevet appartient à l'inventeur ou à son ayant cause.
L. 611-7|Invention de salarié : mission inventive, attribution, rémunération.
R. 611-7|L'employeur a quatre mois pour revendiquer l'invention attribuable.
R. 611-9|Déclaration d'invention : prouver sa réception.
L. 611-10|Brevet : nouveauté, activité inventive, application industrielle.
L. 611-11|Est nouveau ce qui n'a pas été rendu accessible au public avant le dépôt.
L. 711-2|Marque refusée : signe descriptif, usuel, trompeur ou sans distinctivité.
L. 711-3|Marque refusée si elle porte atteinte à un droit antérieur.
L. 712-1|Enregistrement pour dix ans, renouvelable.
L. 712-4|Opposition dans les deux mois de la publication de la demande.
L. 713-1|L'enregistrement donne la propriété de la marque pour les produits désignés.
L. 713-2|Usage interdit d'un signe identique ou similaire créant une confusion.
L. 714-5|Déchéance après cinq ans sans usage sérieux.
L. 714-7|La transmission ou la licence est opposable aux tiers après inscription.
L. 716-4-7|Saisie-contrefaçon en matière de marques.
L. 122-5|Exceptions au droit d'auteur, dont la courte citation.
L. 123-1|Droits patrimoniaux : vie de l'auteur et soixante-dix ans.`);
  code('C. conso.', 'Code de la consommation', `
L. 112-1-1|Réduction de prix : indiquer le prix le plus bas des trente derniers jours.
L. 121-2|Pratique commerciale trompeuse : par affirmation ou confusion.
L. 121-4|Pratiques réputées trompeuses, dont les faux avis.
L. 121-5|La pratique trompeuse est interdite aussi envers les professionnels.
L. 215-1|Reconduction : prévenir le consommateur avant l'échéance, sinon résiliation gratuite.
L. 215-1-1|Contrat conclu en ligne : résiliation possible en ligne.
L. 217-3|Garantie de conformité : deux ans.
L. 217-7|Le défaut est présumé exister à la livraison : 24 mois, ou 12 pour l'occasion.
L. 221-3|Petit professionnel démarché hors de son activité principale : protection étendue.
L. 221-10|Hors établissement : aucun paiement avant sept jours.
L. 221-15|Le vendeur à distance répond de la bonne exécution de la commande.
L. 221-18|Rétractation : quatorze jours, sans motif.
L. 221-20|Information omise : délai de rétractation prolongé de douze mois.
L. 221-21|Exercice de la rétractation, y compris par une fonctionnalité en ligne.
L. 221-24|Remboursement sous quatorze jours après la rétractation, sauf attente du bien.
L. 221-28|Contrats et biens exclus de la rétractation.
L. 223-1|Démarchage téléphonique : consentement préalable du consommateur.
L. 423-3|Produit dangereux : informer les autorités et agir.
L. 441-1|Tromperie sur la nature, l'origine ou la qualité d'un produit.
L. 454-3|Tromperie aggravée, notamment par le danger pour la santé.
L. 612-1|Le consommateur a droit à un médiateur gratuit.`);
  code('C. trav.', 'Code du travail', `
L. 1121-1|Toute restriction aux libertés est justifiée et proportionnée.
L. 1131-2|Formation à la non-discrimination des recruteurs, à partir de 300 salariés.
L. 1132-1|Liste des discriminations interdites.
L. 1133-1|Différences permises : exigence professionnelle essentielle et proportionnée.
L. 1152-1|Définition du harcèlement moral.
L. 1152-2|Protection de la personne qui subit ou relate un harcèlement moral.
L. 1152-3|Est nulle toute rupture contraire à cette protection.
L. 1152-4|L'employeur prévient le harcèlement moral.
L. 1152-5|Le salarié auteur de harcèlement moral est passible d'une sanction.
L. 1153-2|Protection de la personne qui relate un harcèlement sexuel.
L. 1153-5|L'employeur prévient, fait cesser et sanctionne le harcèlement sexuel.
L. 1153-5-1|Référent harcèlement dans l'entreprise à partir de 250 salariés.
L. 1221-6|Recrutement : les questions ont un lien direct avec l'emploi.
L. 1221-8|Le candidat est informé des méthodes de recrutement.
L. 1222-4|Aucune donnée n'est collectée par un dispositif inconnu du salarié.
L. 1222-9|Télétravail : accord, charte ou accord avec le salarié.
L. 1224-1|Transfert d'entreprise : les contrats de travail suivent.
L. 1233-3|Définition du motif économique de licenciement.
L. 1233-4|Le reclassement est recherché avant tout licenciement économique.
L. 1233-5|Critères d'ordre des licenciements.
L. 1235-3|Licenciement sans cause réelle et sérieuse : barème.
L. 1251-5|L'intérim ne pourvoit pas durablement un emploi permanent.
L. 1251-40|Intérim irrégulier : requalification en contrat à durée indéterminée.
L. 1262-4-1|Donneur d'ordre : vérifier les formalités de détachement.
L. 1331-1|Définition de la sanction disciplinaire.
L. 1332-4|Aucune poursuite plus de deux mois après la connaissance des faits.
L. 1471-1|Prescription : deux ans pour l'exécution, douze mois pour la rupture.
L. 2141-5|Aucune mesure ne tient compte de l'activité syndicale.
L. 2312-8|Le CSE est consulté sur la marche générale et les technologies nouvelles.
L. 2312-38|Le CSE est informé et consulté sur les moyens de contrôle des salariés.
L. 2314-1|Composition du CSE, dont le référent harcèlement.
L. 3121-18|Durée maximale : dix heures par jour.
L. 3121-20|Durée maximale : quarante-huit heures par semaine.
L. 3131-1|Repos quotidien : onze heures consécutives.
L. 4121-1|L'employeur protège la santé et la sécurité.
L. 4121-2|Les principes généraux de prévention.
R. 4121-2|Mise à jour du document unique d'évaluation des risques.
R. 4321-4|L'employeur fournit les équipements de protection.
L. 5213-6|Handicap : aménagements appropriés, sauf charge disproportionnée.
L. 5213-6-1|Référent handicap à partir de 250 salariés.
L. 6315-1|Entretien de parcours professionnel.
L. 8221-5|Travail dissimulé par dissimulation d'emploi salarié.
L. 8222-1|Le donneur d'ordre vérifie la situation de son cocontractant.
L. 8222-2|À défaut de vérification : solidarité financière.
D. 8222-5|Documents à demander, puis à renouveler tous les six mois.
L. 8223-1|Travail dissimulé : indemnité de six mois de salaire.
L. 3253-6|Assurance des créances de salaires en procédure collective.`);
  code('C. pén.', 'Code pénal', `
111-3|Pas d'infraction ni de peine sans texte.
111-4|La loi pénale est d'interprétation stricte.
112-1|La loi pénale plus sévère n'est pas rétroactive.
121-2|La personne morale répond des infractions commises pour son compte par ses organes.
222-19|Blessures involontaires, incapacité de plus de trois mois.
222-20|Blessures involontaires aggravées, incapacité de trois mois au plus.
223-1|Mise en danger délibérée de la vie d'autrui.
225-1|Définition pénale de la discrimination.
225-2|Peines de la discrimination, notamment à l'embauche.
226-1|Atteinte à la vie privée par captation de paroles ou d'images.
313-1|Escroquerie : tromper pour obtenir une remise.
314-1|Abus de confiance : détourner ce qui a été remis.
432-14|Favoritisme dans la commande publique.
433-1|Corruption active d'un agent public français.
434-4|Destruction ou altération de preuves.
435-3|Corruption active d'un agent public étranger.
441-1|Faux et usage de faux.
445-1|Corruption privée active.
445-2|Corruption privée passive.
121-3|Intention, et imprudence dans les cas prévus par la loi.
121-4|Auteur de l'infraction ou de sa tentative.
121-7|Complicité : aide, assistance, provocation ou instructions.
131-38|Personne morale : amende jusqu'au quintuple.
321-1|Recel.
324-1|Blanchiment.`);
  code('CPC', 'Code de procédure civile', `
122|Fin de non-recevoir : la demande est écartée sans examen au fond.
145|Mesure d'instruction avant tout procès, sur motif légitime.
1405|Injonction de payer : créances concernées.
1442|Convention d'arbitrage : clause compromissoire ou compromis.
1484|La sentence arbitrale a autorité de la chose jugée.
1528|Modes amiables : médiation, conciliation et procédure participative.
1528-3|Ce qui se dit pendant l'amiable est confidentiel.
1533|Le juge peut enjoindre de rencontrer un médiateur ou un conciliateur.
127|L'instance se prépare par accord ou devant le juge.
750-1|Tentative amiable préalable pour certains petits litiges.
873|Référé commercial : mesures urgentes et provision.
1447|La clause compromissoire est indépendante du contrat.
1448|Le juge saisi d'un litige soumis à l'arbitrage se déclare incompétent.
1465|L'arbitre statue sur sa propre compétence.`);
  code('RGPD', 'Règlement général sur la protection des données, (UE) 2016/679', `
4|Définitions : donnée, traitement, responsable, sous-traitant, consentement.
5|Principes : finalité, minimisation, exactitude, durée, sécurité.
6|Un traitement suppose une base légale.
7|Conditions du consentement.
8|Services en ligne : consentement des enfants.
9|Données sensibles : interdiction, sauf exceptions.
13|Information de la personne quand la donnée vient d'elle.
14|Information de la personne quand la donnée vient d'ailleurs.
22|Décision entièrement automatisée : interdite, sauf cas encadrés.
26|Responsables conjoints : répartir les rôles par accord.
28|Sous-traitant : garanties suffisantes et contrat écrit.
30|Registre des traitements.
32|Sécurité adaptée au risque.
33|Violation : CNIL sous 72 heures ; le sous-traitant alerte son client.
34|Risque élevé : informer les personnes.
35|Analyse d'impact pour les traitements à risque élevé.
37|Cas où un délégué est obligatoire.
38|Indépendance et moyens du délégué.
44|Principe général des transferts hors de l'Union.
46|Transferts hors Union avec garanties appropriées.
48|Demandes d'autorités étrangères : encadrées par un accord international.
49|Transferts : dérogations pour situations particulières.
82|Droit à réparation ; responsabilité du responsable et du sous-traitant.
83|Amendes administratives.`);
  code('TFUE', "Traité sur le fonctionnement de l'Union européenne", `
28|Union douanière et libre circulation des marchandises.
29|Marchandises de pays tiers en libre pratique.
30|Droits de douane et taxes d'effet équivalent interdits.
34|Restrictions quantitatives à l'importation et mesures équivalentes interdites.
36|Justifications : santé, ordre public, propriété industrielle.
101|Les ententes sont interdites.
102|L'abus de position dominante est interdit.
110|Pas d'imposition intérieure discriminatoire ou protectrice.
288|Règlement, directive, décision : leurs effets.
107|Aides d'État incompatibles avec le marché intérieur.
108|Contrôle et notification des aides d'État.`);
  code('C. assur.', 'Code des assurances', `
L. 12-10-1|Cyberattaque : plainte dans les 72 heures pour être indemnisé.
L. 112-4|Mentions de la police ; exclusions en caractères très apparents.
R. 112-1|La police rappelle notamment la prescription.
L. 113-1|Exclusion formelle et limitée ; faute intentionnelle non assurée.
L. 113-2|Obligations de l'assuré : payer, répondre, déclarer.
L. 113-4|Aggravation du risque : résiliation ou nouvelle prime.
L. 113-8|Fausse déclaration intentionnelle : nullité.
L. 113-9|Omission de bonne foi : indemnité réduite.
L. 114-1|Prescription de deux ans.
L. 114-2|Causes d'interruption de la prescription.
L. 121-1|Principe indemnitaire.
L. 121-12|L'assureur qui a payé agit contre le responsable.
L. 241-1|Assurance décennale obligatoire du constructeur.
L. 112-2|Information avant la conclusion du contrat.
L. 121-15|Assurance nulle si le bien a déjà péri ou ne peut plus être exposé au risque.
L. 124-3|Action directe de la victime contre l'assureur du responsable.`);
  code('CMF', 'Code monétaire et financier', `
L. 133-18|Paiement non autorisé : la banque rembourse.
L. 133-19|Limites de la responsabilité du payeur.
L. 133-24|Signalement sans tarder, treize mois au plus.
L. 151-3|Investissement étranger sensible : autorisation préalable.
L. 151-3-1|Pouvoirs d'injonction du ministre.
L. 151-3-2|Sanctions pécuniaires.
L. 151-4|L'opération sans autorisation est nulle.
R. 151-1|Définition de l'investisseur étranger.
R. 151-2|Définition de l'investissement.
R. 151-3|Liste des activités sensibles.
L. 313-12|Crédit à une entreprise : préavis avant toute rupture.
L. 313-23|Cession de créances professionnelles par bordereau (Dailly).
L. 465-1|Délit d'initié.
L. 465-3|Divulgation illicite d'une information privilégiée.
L. 465-3-6|Choix entre poursuite pénale et sanction de l'AMF.
L. 511-5|Le crédit habituel est réservé aux établissements autorisés.
L. 511-7|Exceptions, dont la trésorerie de groupe.
L. 561-2|Personnes soumises à la lutte contre le blanchiment.
L. 561-15|Déclaration de soupçon à Tracfin.
L. 131-35|Chèque : cas limités d'opposition.
L. 313-7|Crédit-bail.
L. 511-33|Secret professionnel bancaire.`);
  code('CCP', 'Code de la commande publique', `
L. 3|Égalité de traitement, liberté d'accès, transparence.
L. 6|Le contrat administratif : pouvoirs de l'acheteur et équilibre.
L. 1111-1|Définition du marché public.
L. 1121-1|Définition de la concession : transfert d'un risque.
L. 2141-1|Exclusions obligatoires pour certaines condamnations.
R. 2112-4|Reconductions prévues au départ et durée totale limitée.
R. 2121-1|Calcul de la valeur estimée du besoin.
R. 2122-8|Achat sans publicité sous un seuil.
L. 2152-6|Offre anormalement basse : demander des justifications.
L. 2152-7|Attribution à l'offre économiquement la plus avantageuse.
L. 2152-8|Critères objectifs, liés à l'objet et annoncés.
L. 2193-11|Paiement direct du sous-traitant.
L. 2194-1|Cas où un marché peut être modifié.
L. 3123-1|Concessions : exclusions pour condamnation.
L. 2113-10|Allotissement des marchés.
L. 2123-1|Procédure adaptée.
L. 2124-1|Procédure formalisée au-dessus des seuils européens.
L. 2181-1|Information des candidats évincés.
R. 2182-1|Délai minimal avant signature en procédure formalisée.`);
  code('CGI', 'Code général des impôts', `
8|Sociétés de personnes : l'associé est imposé sur sa part.
34|Définition des bénéfices industriels et commerciaux.
38|Définition du bénéfice net et rattachement des créances.
39|Charges déductibles ; amendes exclues.
57|Prix de transfert entre entreprises liées.
145|Régime mère-fille : conditions.
206|Sociétés soumises à l'impôt sur les sociétés.
210 A|Fusion : régime de faveur.
216|Régime mère-fille : exonération sauf quote-part.
219|Taux de l'impôt sur les sociétés et plus-values à long terme.
223 A|Intégration fiscale : groupe détenu à 95 %.
223 B|Intégration fiscale : résultat d'ensemble.
239|Option de certaines sociétés de personnes pour l'impôt sur les sociétés.
271|TVA déductible.
1741|Fraude fiscale.
50-0|Régime des micro-entreprises.
209|Territorialité de l'impôt sur les sociétés et report des déficits.
256|Opérations soumises à la TVA.
262|Exonération des exportations.`);
  code('LPF', 'Livre des procédures fiscales', `
L. 57|Proposition de rectification motivée.
R. 57-1|Trente jours pour répondre, avec prorogation possible.
L. 64|Abus de droit.
L. 64 A|Actes à motif principalement fiscal.
L. 80 B|Rescrit : prise de position opposable à l'administration.
L. 169|Délai de reprise.`);
  code('C. env.', "Code de l'environnement", `
L. 216-6|Pollution des eaux : délit.
L. 432-2|Déversement nuisible aux poissons : délit.
R. 512-69|Installation classée : déclarer sans délai l'accident.`);
  code('CSP', 'Code de la santé publique', `
L. 1111-8|Données de santé : hébergeur certifié.
L. 1121-10|Recherche médicale : assurance obligatoire du promoteur.
L. 1321-4|Eau potable : surveiller, corriger, informer.
R. 1321-26|Eau non conforme : mesures immédiates et information.`);
  code('C. séc. soc.', 'Code de la sécurité sociale', `
L. 441-2|L'employeur déclare tout accident du travail.
R. 441-3|Délai de déclaration : quarante-huit heures.`);
  code('CPP', 'Code de procédure pénale', `
8|Délits : prescription de six ans.
9-1|Infraction occulte ou dissimulée : point de départ reporté.
41-1-2|Convention judiciaire d'intérêt public.`);
  code('CPCE', 'Autres codes', `
L. 34-5|Code des postes et des communications électroniques : prospection électronique, consentement préalable.
L. 111-3|Code des procédures civiles d'exécution : liste des titres exécutoires.`);
  code('CJA', 'Code de justice administrative', `
L. 551-1|Référé précontractuel, avant la signature du contrat.`);
  /* Textes hors codes : [repère dans le corrigé, intitulé, ce qu'il dit]. */
  const T = [
    [/Convention de Vienne|de la Convention\)/, 'Convention de Vienne du 11 avril 1980', "Vente internationale de marchandises : conformité (art. 35 et 36), dénonciation du défaut (art. 39 et 40), réduction du prix (art. 50)."],
    [/593\/2008|Rome I(?!I)/, 'Règlement (CE) n° 593/2008, « Rome I »', "Loi du contrat : choix des parties (art. 3), à défaut art. 4, consommateur (art. 6), lois de police (art. 9)."],
    [/864\/2007|Rome II/, 'Règlement (CE) n° 864/2007, « Rome II »', 'Loi applicable au dommage hors contrat : en principe, celle du lieu du dommage (art. 4).'],
    [/1215\/2012|Bruxelles I/, 'Règlement (UE) n° 1215/2012, « Bruxelles I bis »', "Juge compétent : domicile du défendeur (art. 4), lieu d'exécution (art. 7), clause attributive (art. 25)."],
    [/9 décembre 2016|Sapin II/, 'Loi du 9 décembre 2016, dite « Sapin II »', "Alerte interne (art. 8), confidentialité (art. 9), protection de l'auteur (art. 10-1), programme anticorruption (art. 17)."],
    [/2022-1284/, 'Décret n° 2022-1284 du 3 octobre 2022', 'Alerte interne : accusé de réception sous sept jours ouvrés, retour sous trois mois.'],
    [/6 janvier 1978/, 'Loi du 6 janvier 1978, « Informatique et libertés »', 'Complète le RGPD : mineurs (art. 45), cookies et traceurs (art. 82).'],
    [/31 décembre 1975/, 'Loi du 31 décembre 1975 sur la sous-traitance', 'Sous-traitant accepté et agréé (art. 3) ; action directe en paiement (art. 12).'],
    [/27 mai 2008/, 'Loi du 27 mai 2008', 'Définition de la discrimination directe et indirecte (art. 1).'],
    [/6 juillet 1989|loi de 1989/, 'Loi du 6 juillet 1989 sur la location', 'Pièces qui peuvent être demandées à un candidat locataire (art. 22-2).'],
    [/26 juillet 1968|loi de blocage/, 'Loi du 26 juillet 1968, « loi de blocage »', "Interdit de communiquer des preuves à l'étranger hors des traités (art. 1 bis)."],
    [/La Haye/, 'Convention de La Haye du 18 mars 1970', "Obtention des preuves à l'étranger en matière civile et commerciale."],
    [/2024\/1689/, "Règlement (UE) 2024/1689 sur l'intelligence artificielle", 'Pratiques interdites (art. 5), systèmes à haut risque, transparence (art. 50), sanctions (art. 99).'],
    [/2024\/2847/, 'Règlement (UE) 2024/2847 sur la cyberrésilience', 'Produits numériques : sécurité, mises à jour, signalement des vulnérabilités exploitées (art. 14).'],
    [/2023\/2854/, 'Règlement (UE) 2023/2854, « Data Act »', "Accès aux données des objets connectés et changement d'hébergeur."],
    [/2022\/2554|DORA/, 'Règlement (UE) 2022/2554, « DORA »', 'Résilience informatique du secteur financier : incidents majeurs, contrats avec les prestataires.'],
    [/2022\/2555|NIS 2/, 'Directive (UE) 2022/2555, « NIS 2 », transposée par la loi du 23 décembre 2026', "Cybersécurité : alerte sous 24 heures, notification sous 72 heures, rapport final sous un mois (art. 23)."],
    [/2022\/720/, 'Règlement (UE) 2022/720', 'Accords verticaux : exemption, sauf restrictions caractérisées comme le prix imposé.'],
    [/2019\/1150/, 'Règlement (UE) 2019/1150', 'Plateformes : motiver et annoncer la suspension d’un vendeur (art. 4), expliquer le classement (art. 5).'],
    [/2017\/1001/, "Règlement (UE) 2017/1001 sur la marque de l'Union", "Motifs de refus (art. 7 et 8), ancienneté d'une marque nationale (art. 39)."],
    [/2017\/745|dispositifs médicaux/, 'Règlement (UE) 2017/745 sur les dispositifs médicaux', 'Définition (art. 2), évaluation et marquage CE.'],
    [/536\/2014/, 'Règlement (UE) n° 536/2014', 'Essais cliniques de médicaments : autorisation et protection des participants.'],
    [/596\/2014/, 'Règlement (UE) n° 596/2014 sur les abus de marché', "Information privilégiée (art. 7), interdictions (art. 8, 10 et 14), publication (art. 17), listes d'initiés (art. 18), dirigeants (art. 19)."],
    [/2023\/988/, 'Règlement (UE) 2023/988 sur la sécurité des produits', 'Produit dangereux : arrêt des ventes, information, rappel.'],
    [/2023\/1230/, 'Règlement (UE) 2023/1230 sur les machines', 'Exigences de sécurité des machines mises sur le marché.'],
    [/2024\/3015/, 'Règlement (UE) 2024/3015', 'Interdit les produits issus du travail forcé.'],
    [/833\/2014/, 'Règlement (UE) n° 833/2014', 'Mesures restrictives contre la Russie : interdictions d’exporter et clause de non-réexportation.'],
    [/2021\/821/, 'Règlement (UE) 2021/821', 'Exportation de biens à double usage : autorisation.'],
    [/376\/2014/, 'Règlement (UE) n° 376/2014', "Aviation civile : compte rendu d'événements."],
    [/178\/2002/, 'Règlement (CE) n° 178/2002', 'Sécurité des aliments (art. 14), traçabilité (art. 18), retrait et rappel (art. 19).'],
    [/1169\/2011/, 'Règlement (UE) n° 1169/2011', "Information du consommateur sur les denrées, dont les allergènes ; loyauté (art. 7)."],
    [/1924\/2006/, 'Règlement (CE) n° 1924/2006', 'Allégations nutritionnelles et de santé.'],
    [/1223\/2009/, 'Règlement (CE) n° 1223/2009 sur les cosmétiques', 'Sécurité, dossier du produit, notification des effets graves (art. 23).'],
    [/655\/2013/, 'Règlement (UE) n° 655/2013', 'Critères communs des allégations cosmétiques.'],
    [/2018\/848/, 'Règlement (UE) 2018/848', 'Production biologique et étiquetage.'],
    [/2016\/1036/, 'Règlement (UE) 2016/1036', 'Défense contre les importations en dumping.'],
    [/2024\/2831/, 'Directive (UE) 2024/2831', 'Travail de plateforme : présomption de salariat et gestion par algorithme.'],
    [/2024\/825/, 'Directive (UE) 2024/825', 'Allégations environnementales trompeuses.'],
    [/2026-122/, 'Loi n° 2026-122 du 23 février 2026', "Confidentialité de certaines consultations de juristes d'entreprise."],
    [/459 C\. douanes/, 'Code des douanes, art. 459', 'Délit : violation des relations financières et des mesures restrictives.']];
  /* Un petit numéro cité seul peut viser un contrat ou un autre règlement : on ne l'attribue au RGPD que s'il en est typique. */
  const SEULS = '22 28 30 32 33 34 35 37 38 44 46 48 49 83'.split(' '), rgpd = (n, id) => id !== 'm-commint' && (SEULS.includes(n) || id === 'b3-v8' && n === '9' || id === 'b3-v2' && (n === '5' || n === '13'));
  const ordre = Object.keys(C), res = Object.fromEntries(ordre.map(k => [k, new RegExp(k.replace(/\./g, '\\.').replace(/ /g, ' ') + '(?![\\wé])')]));
  /* Tous les renvois du texte : [code, numéro]. manque reçoit les articles cités mais absents de la table (contrôle hors ligne). */
  const relever = (texte, id, manque) => { const l = [], t = texte.replace(/<[^>]+>/g, ' ');
    const suite = i => { const s = t.slice(i, i + 70).split(/[|;)]/)[0]; let b = null, p = 99; for (const k of ordre) { const m = s.search(res[k]); if (m >= 0 && m < p) { p = m; b = k; } } return b; };
    for (const m of t.matchAll(/\b([LRD])\. ?(\d+(?:-\d+)*(?: [AB]\b)?)/g)) { let n = `${m[1]}. ${m[2]}`; const dans = () => ordre.filter(k => C[k].a.has(n)); if (!dans().length) n = n.replace(/ [AB]$/, '');
      const d = dans(), c = suite(m.index); if (d.length) l.push([d.includes(c) ? c : c === 'CPC' && d.includes('CPCE') ? 'CPCE' : d[0], n]); else manque?.push(n + ' ' + (c || '?') + ' ' + id); }
    for (const m of t.matchAll(/\b[Aa]rt(?:\.|icles?) ((?:\d[\d-]*(?: [AB]\b)?(?: § ?\d)?(?: s\.| et s\.| et suivants)?(?:, | et | à | ou )?)+)/g)) {
      const av = t.slice(Math.max(0, m.index - 60), m.index).split(/[.|;]\s/).pop(), ap = t.slice(m.index + m[0].length, m.index + m[0].length + 25);
      const c = suite(m.index + m[0].length - 1), ailleurs = /(règlement|[Ll]oi d|Rome|DORA|Sapin|Convention|CMR)/.test(av + ap.slice(0, 22));
      for (const n0 of m[1].match(/\d[\d-]*(?: [AB]\b)?/g).filter((x, i, a) => !m[1].includes('§ ' + x) || i === 0)) { const n = n0.replace(/-$/, '');
        const k = c && C[c].a.has(n) ? c : ailleurs ? null : +n.split('-')[0] > 999 ? ['C. civ.', 'CPC'].find(k => C[k].a.has(n)) : C['C. pén.'].a.has(n) ? 'C. pén.' : rgpd(n, id) ? 'RGPD' : null;
        if (k) l.push([k, n]); else if (!ailleurs) manque?.push(n + ' ' + (c || '?') + ' ' + id); } }
    return l; };
  const cmp = (a, b) => { const x = a.match(/\d+|[A-Z]/g), y = b.match(/\d+|[A-Z]/g); for (let i = 0; i < Math.max(x.length, y.length); i++) { if (x[i] === y[i]) continue; if (!x[i]) return -1; if (!y[i]) return 1; return isNaN(x[i]) || isNaN(y[i]) ? (x[i] < y[i] ? -1 : 1) : x[i] - y[i]; } return 0; };
  /* Articles d'un sujet, par code, avec les parties de l'épreuve où chacun sert. */
  window.articles = (s, manque) => { const vu = new Map(), txt = new Map(), noter = (M, k, v, p) => { if (!M.has(k)) M.set(k, { v, p: new Set() }); M.get(k).p.add(p); };
    s.parts.forEach((p, i) => { const t = p.qs.flatMap(q => q.k).join(' | ');
      relever(t, s.id, manque).forEach(([k, n]) => noter(vu, k + '|' + n, [k, n], i + 1));
      T.forEach(x => { if (x[0].test(t)) noter(txt, x[1], x, i + 1); }); });
    const g = ordre.map(k => [C[k].nom, [...vu.values()].filter(x => x.v[0] === k).sort((a, b) => cmp(a.v[1], b.v[1])).map(x => [(k === 'CPCE' ? '' : 'Art. ') + x.v[1], C[k].a.get(x.v[1]), [...x.p]])]).filter(x => x[1].length);
    if (txt.size) g.push(['Lois et textes européens ou internationaux', [...txt.values()].map(x => [x.v[1], x.v[2], [...x.p]])]);
    return g; };
}
