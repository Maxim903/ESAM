/* Niveaux de complexité, et raisonnement clé des premiers sujets. */
window.NIVEAUX = {
  1: { t: `Niveau 1, fondamental`, d: `Faits explicites, une règle par problème, un syllogisme simple.` },
  2: { t: `Niveau 2, intermédiaire`, d: `Plusieurs qualifications, un piège, deux syllogismes imbriqués.` },
  3: { t: `Niveau 3, avancé`, d: `Règles qui se combinent ou s'opposent, faits ambigus, arbitrage stratégique.` }
};
{
  const N = {
    'b2-blanc': [2, `Niveau de référence de l'école.`, [
      [`Le salarié qui crée un logiciel en transmet les droits à l'employeur (art. L. 113-9 CPI) ; pour toute autre personne, une cession écrite et détaillée est nécessaire (art. L. 131-3).`, `Des développeurs indépendants ont participé au logiciel sans cession écrite.`, `Ils conservent leurs droits : la cible n'est pas pleinement titulaire du logiciel.`],
      [`On ne peut transmettre plus de droits que l'on n'en a ; dans une cession de titres, la société conserve son patrimoine tel qu'il est.`, `La cible n'est pas pleinement titulaire (conclusion précédente) et le logiciel fait la valeur de l'opération.`, `La régularisation doit être une condition suspensive, complétée par une garantie de l'acquéreur.`]]],
    'b2-kinelo': [2, `Le rachat lui-même déclenche une clause du contrat.`, [
      [`Le contrat légalement formé tient lieu de loi aux parties (art. 1103 C. civ.) : une clause de changement de contrôle s'applique.`, `Les abonnements sont résiliés de plein droit en cas de changement de contrôle, sauf accord écrit ; MEDIVIA achète 100 % des parts.`, `Sans accord des praticiens, les abonnements prennent fin.`],
      [`Une condition suspensive fait dépendre l'obligation d'un événement futur et incertain (art. 1304 C. civ.).`, `La valeur de la cible dépend du maintien des abonnements (conclusion précédente).`, `Il faut subordonner la vente à l'accord d'un pourcentage défini de praticiens.`]]],
    'b2-solena': [3, `Fusion, intuitu personae et priorité expirée se cumulent.`, [
      [`La fusion transmet universellement le patrimoine de l'absorbée (art. L. 236-3 C. com.).`, `SOLENA sera absorbée par ALTIVERT.`, `En principe, ses contrats passent à ALTIVERT sans formalité particulière.`],
      [`Par exception, le contrat conclu en considération de la personne ne se transmet qu'avec l'accord du cocontractant.`, `La transmission est de principe (conclusion précédente), mais le contrat de la foncière est stipulé intuitu personae et vise toute transmission.`, `L'exception s'applique : l'accord de la foncière est nécessaire.`],
      [`Une opération se sécurise avant sa date d'effet : après la fusion, l'absorbée n'existe plus.`, `L'accord est nécessaire (conclusion précédente) et concerne le principal client.`, `Il doit être obtenu avant les décisions des associés, par avenant ; à défaut, revoir la parité.`]]],
    'b2-stylia': [3, `Un minoritaire puissant, des actifs mal titrés et une IA.`, [
      [`Dans la SAS, les statuts fixent les conditions de leur modification.`, `MAISON ORIANE aura 80 % ; le fondateur 20 % ; la majorité statutaire est inconnue.`, `La majorité de 80 % ne garantit pas le pouvoir de modifier l'objet : lire les statuts d'abord.`],
      [`Le mandataire social non salarié reste titulaire des droits sur ses créations, faute de cession écrite.`, `Le fondateur garde un pouvoir de blocage possible (conclusion précédente) et le code est sur son compte personnel.`, `Il cumule pouvoir politique et pouvoir technique : la cession des droits doit précéder le paiement.`],
      [`Le pacte d'associés organise ce que la loi et les statuts laissent ouvert.`, `Ce cumul de pouvoirs (conclusion précédente) n'est encadré par aucun pacte.`, `Pacte, engagement de présence et non-concurrence doivent être signés en même temps que la cession.`]]],
    'b3-blanc': [2, `Niveau de référence de l'école.`, [
      [`Les données de santé sont des données sensibles (art. 4 et 9 RGPD).`, `L'entreprise édite des logiciels utilisés par des hôpitaux et traite des données médicales.`, `Le régime renforcé s'applique.`],
      [`Le responsable notifie la violation à la CNIL sous 72 heures ; le sous-traitant alerte le responsable dans les meilleurs délais (art. 33 RGPD).`, `Les données divulguées sont sensibles (conclusion précédente) ; l'entreprise agit souvent pour le compte des établissements.`, `Elle doit d'abord déterminer son rôle, puis alerter les établissements ou notifier elle-même.`]]],
    'b3-finoria': [3, `Trois autorités et des délais différents.`, [
      [`Constitue une décision automatisée le refus fondé exclusivement sur un algorithme et affectant significativement la personne (art. 22 RGPD ; CJUE, 7 déc. 2023, C-634/21).`, `L'algorithme accepte ou refuse automatiquement les demandes.`, `L'article 22 s'applique.`],
      [`Une telle décision n'est permise que dans des cas limités, avec droit à une intervention humaine.`, `Elle relève de l'article 22 (conclusion précédente) et aucun recours humain n'est prévu.`, `Le dispositif est irrégulier en l'état.`],
      [`Le lieu de résidence est un critère de discrimination prohibé (art. 225-1 C. pén.).`, `Le dispositif, déjà irrégulier (conclusion précédente), écarte davantage certains quartiers.`, `Deux fondements se cumulent : suspendre le critère, tester les biais et rétablir un examen humain.`]]],
    'b3-logitrans': [3, `Seuils franchis, régime spécial du transport et preuves détruites.`, [
      [`Le transporteur est garant des pertes, sauf force majeure (art. L. 133-1 C. com.).`, `Des marchandises ont été perdues pendant l'attaque.`, `LOGITRANS est présumée responsable et doit prouver la force majeure.`],
      [`La force majeure suppose des effets que des mesures appropriées ne pouvaient éviter (art. 1218 C. civ.).`, `La preuve lui incombe (conclusion précédente) ; un accès oublié et des sauvegardes sur le même réseau étaient évitables.`, `L'exonération échouera probablement.`],
      [`Le plafond cède devant la faute inexcusable du transporteur (art. L. 133-8 C. com.).`, `Sans force majeure (conclusion précédente), seul le plafond protège encore ; les négligences sont documentées.`, `Négocier vite, avant que l'expertise n'établisse une faute plus grave.`]]],
    'b3-verdalia': [2, `La faute et le préjudice obéissent à deux raisonnements.`, [
      [`Rompre brutalement une relation commerciale établie sans préavis tenant compte de sa durée engage la responsabilité (art. L. 442-1 II C. com.).`, `Onze ans de relation, un mois de préavis par courriel.`, `La rupture est brutale.`],
      [`Le préjudice réparable est la marge perdue pendant le préavis qui aurait dû être respecté.`, `La rupture est brutale (conclusion précédente) ; NATURÉO réalisait 60 % de son activité avec VERDALIA.`, `Il faut évaluer le préavis dû, déduire un mois, puis appliquer la marge : ni plus, ni la perte définitive du contrat.`]]]
  };
  for (const s of SUJETS) if (N[s.id]) [s.niv, s.diff, s.syl] = N[s.id];
}
