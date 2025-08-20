// Classe DataManager - Gestion des données en localStorage
class DataManager {
  constructor() {
    this.storageKeys = {
      classes: 'app_classes',
      niveaux: 'app_niveaux',
      tps: 'app_tps',
      evaluations: 'app_evaluations',
      competences: 'app_competences',
      eleves: 'app_eleves',
      sessionsEvaluation: 'app_sessions_evaluation',
      groupesEvaluation: 'app_groupes_evaluation',
      evaluationsEleves: 'app_evaluations_eleves',
      resultatsGroupe: 'app_resultats_groupe', // Anciennement resultatsEvaluation
      resultats: 'app_resultats_evaluation_eleves' // Nouveaux résultats individuels
    };
    
    this.initializeStorage();
  }

  initializeStorage() {
    // Initialiser le stockage si nécessaire
    Object.values(this.storageKeys).forEach(key => {
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify([]));
      }
    });
  }

  // Méthodes utilitaires
  generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
  }

  saveData(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      return false;
    }
  }

  loadData(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erreur chargement:', error);
      return [];
    }
  }

  // Gestion des niveaux
  getNiveaux() {
    return this.loadData(this.storageKeys.niveaux);
  }

  getNiveauById(id) {
    const niveaux = this.getNiveaux();
    return niveaux.find(niveau => niveau.id === id);
  }

  createNiveau(nom, description = '') {
    const niveaux = this.getNiveaux();
    const nouveauNiveau = {
      id: this.generateId(),
      nom: nom.trim(),
      description: description.trim(),
      dateCreation: new Date().toISOString()
    };
    
    niveaux.push(nouveauNiveau);
    return this.saveData(this.storageKeys.niveaux, niveaux);
  }

  updateNiveau(id, donnees) {
    const niveaux = this.getNiveaux();
    const index = niveaux.findIndex(niveau => niveau.id === id);
    
    if (index === -1) return false;
    
    niveaux[index] = { ...niveaux[index], ...donnees };
    return this.saveData(this.storageKeys.niveaux, niveaux);
  }

  deleteNiveau(id) {
    const niveaux = this.getNiveaux();
    const nouveauxNiveaux = niveaux.filter(niveau => niveau.id !== id);
    return this.saveData(this.storageKeys.niveaux, nouveauxNiveaux);
  }

  niveauExists(nom) {
    const niveaux = this.getNiveaux();
    return niveaux.some(niveau => niveau.nom.toLowerCase() === nom.toLowerCase());
  }

  // Gestion des classes
  getClasses() {
    return this.loadData(this.storageKeys.classes);
  }

  getClasseById(id) {
    const classes = this.getClasses();
    return classes.find(classe => classe.id === id);
  }

  createClasse(nom, niveauId) {
    const classes = this.getClasses();
    const nouvelleClasse = {
      id: this.generateId(),
      nom: nom.trim(),
      niveauId: niveauId,
      dateCreation: new Date().toISOString()
    };
    
    classes.push(nouvelleClasse);
    return this.saveData(this.storageKeys.classes, classes);
  }

  updateClasse(id, donnees) {
    const classes = this.getClasses();
    const index = classes.findIndex(classe => classe.id === id);
    
    if (index === -1) return false;
    
    classes[index] = { ...classes[index], ...donnees };
    return this.saveData(this.storageKeys.classes, classes);
  }

  deleteClasse(id) {
    const classes = this.getClasses();
    const nouvellesClasses = classes.filter(classe => classe.id !== id);
    return this.saveData(this.storageKeys.classes, nouvellesClasses);
  }

  classeExists(nom, niveauId) {
    const classes = this.getClasses();
    return classes.some(classe => 
      classe.nom.toLowerCase() === nom.toLowerCase() && 
      classe.niveauId === niveauId
    );
  }

  // Gestion des élèves
  getEleves() {
    return this.loadData(this.storageKeys.eleves);
  }

  getEleveById(id) {
    const eleves = this.getEleves();
    return eleves.find(eleve => eleve.id === id);
  }

  getElevesByClasse(classeId) {
    const eleves = this.getEleves();
    return eleves.filter(eleve => eleve.classeId === classeId);
  }

  createEleve(donnees) {
    const eleves = this.getEleves();
    const nouvelEleve = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    
    eleves.push(nouvelEleve);
    return this.saveData(this.storageKeys.eleves, eleves);
  }

  updateEleve(id, donnees) {
    const eleves = this.getEleves();
    const index = eleves.findIndex(eleve => eleve.id === id);
    
    if (index === -1) return false;
    
    eleves[index] = { ...eleves[index], ...donnees };
    return this.saveData(this.storageKeys.eleves, eleves);
  }

  deleteEleve(id) {
    const eleves = this.getEleves();
    const nouveauxEleves = eleves.filter(eleve => eleve.id !== id);

    // Nettoyage des résultats associés à l'élève
    const resultats = this.getResultats().filter(r => r.eleveId !== id);
    this.saveData(this.storageKeys.resultats, resultats);
    
    /**  Avant gestion indiv des résultats
    let evaluationsEleves = this.getEvaluationsEleves();
    evaluationsEleves = evaluationsEleves.filter(ev => ev.eleveId !== id);
    this.saveData(this.storageKeys.evaluationsEleves, evaluationsEleves);
    */
    
    return this.saveData(this.storageKeys.eleves, nouveauxEleves);
  }

  deleteElevesByClasse(classeId) {
    const eleves = this.getEleves();
    const nouveauxEleves = eleves.filter(eleve => eleve.classeId !== classeId);
    return this.saveData(this.storageKeys.eleves, nouveauxEleves);
  }

  eleveExists(nom, prenom, classeId) {
    const eleves = this.getEleves();
    return eleves.some(eleve => 
      eleve.nom.toLowerCase() === nom.toLowerCase() && 
      eleve.prenom.toLowerCase() === prenom.toLowerCase() &&
      eleve.classeId === classeId
    );
  }

  // Gestion des compétences
  getCompetences() {
    return this.loadData(this.storageKeys.competences);
  }

  getCompetenceById(id) {
    const competences = this.getCompetences();
    return competences.find(competence => competence.id === id);
  }

  getCompetencesByCategorie(categorie) {
    const competences = this.getCompetences();
    return competences.filter(competence => competence.categorie === categorie);
  }

  createCompetence(donnees) {
    const competences = this.getCompetences();
    const nouvelleCompetence = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    
    competences.push(nouvelleCompetence);
    return this.saveData(this.storageKeys.competences, competences);
  }

  updateCompetence(id, donnees) {
    const competences = this.getCompetences();
    const index = competences.findIndex(competence => competence.id === id);
    
    if (index === -1) return false;
    
    competences[index] = { ...competences[index], ...donnees };
    return this.saveData(this.storageKeys.competences, competences);
  }

  deleteCompetence(id) {
    const competences = this.getCompetences();
    const nouvellesCompetences = competences.filter(competence => competence.id !== id);
    
    // Nettoyer les références dans les TP et évaluations
    this.cleanCompetenceReferences(id);

    // Nettoyage des résultats associés à la compétence
    const resultats = this.getResultats().filter(r => r.competenceId !== id);
    this.saveData(this.storageKeys.resultats, resultats);
    
    /** Ajout de cette section pour nettoyer les évaluations associées
    let evaluationsEleves = this.getEvaluationsEleves();
    evaluationsEleves = evaluationsEleves.filter(ev => ev.competenceId !== id);
    this.saveData(this.storageKeys.evaluationsEleves, evaluationsEleves);
    */
    
    return this.saveData(this.storageKeys.competences, nouvellesCompetences);
  }

  competenceExists(code) {
    const competences = this.getCompetences();
    return competences.some(competence => 
      competence.code.toLowerCase() === code.toLowerCase()
    );
  }

  cleanCompetenceReferences(competenceId) {
    // Nettoyer les TP
    const tps = this.getTPs();
    const tpsUpdated = tps.map(tp => ({
      ...tp,
      competences: (tp.competences || []).filter(id => id !== competenceId)
    }));
    this.saveData(this.storageKeys.tps, tpsUpdated);

    // Nettoyer les évaluations
    const evaluations = this.getEvaluations();
    const evaluationsUpdated = evaluations.map(evaluation => ({
      ...evaluation,
      competences: (evaluation.competences || []).filter(id => id !== competenceId)
    }));
    this.saveData(this.storageKeys.evaluations, evaluationsUpdated);
  }

  // Gestion des TP
  getTPs() {
    return this.loadData(this.storageKeys.tps);
  }

  getTPById(id) {
    const tps = this.getTPs();
    return tps.find(tp => tp.id === id);
  }

  getTPsByNiveau(niveauId) {
    const tps = this.getTPs();
    return tps.filter(tp => tp.niveauId === niveauId);
  }

  getTPsUsingCompetence(competenceId) {
    const tps = this.getTPs();
    return tps.filter(tp => (tp.competences || []).includes(competenceId));
  }

  createTP(donnees) {
    const tps = this.getTPs();
    const nouveauTP = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    
    tps.push(nouveauTP);
    return this.saveData(this.storageKeys.tps, tps);
  }

  updateTP(id, donnees) {
    const tps = this.getTPs();
    const index = tps.findIndex(tp => tp.id === id);
    
    if (index === -1) return false;
    
    tps[index] = { ...tps[index], ...donnees };
    return this.saveData(this.storageKeys.tps, tps);
  }

  deleteTP(id) {
    const tps = this.getTPs();
    const nouveauxTPs = tps.filter(tp => tp.id !== id);

    // Nettoyage des résultats associés au TP
    const resultats = this.getResultats().filter(r => !(r.sourceType === 'tp' && r.sourceId === id));
    this.saveData(this.storageKeys.resultats, resultats);

  /** Ajout de cette section pour nettoyer les évaluations associées
    let evaluationsEleves = this.getEvaluationsEleves();
    evaluationsEleves = evaluationsEleves.filter(ev => !(ev.sourceType === 'tp' && ev.sourceId === id));
    this.saveData(this.storageKeys.evaluationsEleves, evaluationsEleves);
    */
    
    return this.saveData(this.storageKeys.tps, nouveauxTPs);
  }

  tpExists(code) {
    const tps = this.getTPs();
    return tps.some(tp => tp.code.toLowerCase() === code.toLowerCase());
  }

  // Gestion des évaluations
  getEvaluations() {
    return this.loadData(this.storageKeys.evaluations);
  }

  getEvaluationById(id) {
    const evaluations = this.getEvaluations();
    return evaluations.find(evaluation => evaluation.id === id);
  }

  getEvaluationsByNiveau(niveauId) {
    const evaluations = this.getEvaluations();
    return evaluations.filter(evaluation => evaluation.niveauId === niveauId);
  }

  getEvaluationsUsingCompetence(competenceId) {
    const evaluations = this.getEvaluations();
    return evaluations.filter(evaluation => (evaluation.competences || []).includes(competenceId));
  }

  createEvaluation(donnees) {
    const evaluations = this.getEvaluations();
    const nouvelleEvaluation = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    
    evaluations.push(nouvelleEvaluation);
    return this.saveData(this.storageKeys.evaluations, evaluations);
  }

  updateEvaluation(id, donnees) {
    const evaluations = this.getEvaluations();
    const index = evaluations.findIndex(evaluation => evaluation.id === id);
    
    if (index === -1) return false;
    
    evaluations[index] = { ...evaluations[index], ...donnees };
    return this.saveData(this.storageKeys.evaluations, evaluations);
  }

  deleteEvaluation(id) {
    const evaluations = this.getEvaluations();
    const nouvellesEvaluations = evaluations.filter(evaluation => evaluation.id !== id);

    // Nettoyage des résultats associés à l'évaluation
    const resultats = this.getResultats().filter(r => !(r.sourceType === 'evaluation' && r.sourceId === id));
    this.saveData(this.storageKeys.resultats, resultats);

    /** Ajout de cette section pour nettoyer les évaluations associées
    let evaluationsEleves = this.getEvaluationsEleves();
    evaluationsEleves = evaluationsEleves.filter(ev => !(ev.sourceType === 'evaluation' && ev.sourceId === id));
    this.saveData(this.storageKeys.evaluationsEleves, evaluationsEleves);
    */
    
    return this.saveData(this.storageKeys.evaluations, nouvellesEvaluations);
  }

  evaluationExists(code) {
    const evaluations = this.getEvaluations();
    return evaluations.some(evaluation => evaluation.code.toLowerCase() === code.toLowerCase());
  }

  // Gestion des sessions d'évaluation
  getSessionsEvaluation() {
    return this.loadData(this.storageKeys.sessionsEvaluation);
  }

  getSessionEvaluationById(id) {
    const sessions = this.getSessionsEvaluation();
    return sessions.find(session => session.id === id);
  }

  createSessionEvaluation(donnees) {
    const sessions = this.getSessionsEvaluation();
    const nouvelleSession = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    
    sessions.push(nouvelleSession);
    return this.saveData(this.storageKeys.sessionsEvaluation, sessions);
  }

  updateSessionEvaluation(id, donnees) {
    const sessions = this.getSessionsEvaluation();
    const index = sessions.findIndex(session => session.id === id);
    
    if (index === -1) return false;
    
    sessions[index] = { ...sessions[index], ...donnees };
    return this.saveData(this.storageKeys.sessionsEvaluation, sessions);
  }

  deleteSessionEvaluation(id) {
    const sessions = this.getSessionsEvaluation();
    const nouvellesSessions = sessions.filter(session => session.id !== id);
    
    // Supprimer aussi les groupes associés
    this.deleteGroupesBySession(id);
    
    return this.saveData(this.storageKeys.sessionsEvaluation, nouvellesSessions);
  }

  // Gestion des groupes d'évaluation
  getGroupesEvaluation() {
    return this.loadData(this.storageKeys.groupesEvaluation);
  }

  getGroupeEvaluationById(id) {
    const groupes = this.getGroupesEvaluation();
    return groupes.find(groupe => groupe.id === id);
  }

  getGroupesBySession(sessionId) {
    const groupes = this.getGroupesEvaluation();
    return groupes.filter(groupe => groupe.sessionId === sessionId);
  }

  createGroupeEvaluation(donnees) {
    const groupes = this.getGroupesEvaluation();
    const nouveauGroupe = {
      id: this.generateId(),
      ...donnees,
      eleves: donnees.eleves || [],
      dateCreation: new Date().toISOString()
    };
    
    groupes.push(nouveauGroupe);
    return this.saveData(this.storageKeys.groupesEvaluation, groupes);
  }

  updateGroupeEvaluation(id, donnees) {
    const groupes = this.getGroupesEvaluation();
    const index = groupes.findIndex(groupe => groupe.id === id);
    
    if (index === -1) return false;
    
    groupes[index] = { ...groupes[index], ...donnees };
    return this.saveData(this.storageKeys.groupesEvaluation, groupes);
  }

  deleteGroupeEvaluation(id) {
    const groupes = this.getGroupesEvaluation();
    const nouveauxGroupes = groupes.filter(groupe => groupe.id !== id);
    return this.saveData(this.storageKeys.groupesEvaluation, nouveauxGroupes);
  }

  deleteGroupesBySession(sessionId) {
    const groupes = this.getGroupesEvaluation();
    const nouveauxGroupes = groupes.filter(groupe => groupe.sessionId !== sessionId);
    return this.saveData(this.storageKeys.groupesEvaluation, nouveauxGroupes);
  }

  addEleveToGroupe(groupeId, eleveId) {
    const groupes = this.getGroupesEvaluation();
    const groupe = groupes.find(g => g.id === groupeId);
    
    if (!groupe) return false;
    
    if (!groupe.eleves.includes(eleveId)) {
      groupe.eleves.push(eleveId);
      return this.saveData(this.storageKeys.groupesEvaluation, groupes);
    }
    
    return true;
  }

  removeEleveFromGroupe(groupeId, eleveId) {
    const groupes = this.getGroupesEvaluation();
    const groupe = groupes.find(g => g.id === groupeId);
    
    if (!groupe) return false;
    
    groupe.eleves = groupe.eleves.filter(id => id !== eleveId);
    return this.saveData(this.storageKeys.groupesEvaluation, groupes);
  }

  removeEleveFromAllGroupes(sessionId, eleveId) {
    const groupes = this.getGroupesBySession(sessionId);
    
    groupes.forEach(groupe => {
      this.removeEleveFromGroupe(groupe.id, eleveId);
    });
  }

  getElevesNonAssignes(sessionId, classeId) {
    const tousEleves = this.getElevesByClasse(classeId);
    const groupes = this.getGroupesBySession(sessionId);
    
    const elevesAssignes = new Set();
    groupes.forEach(groupe => {
      groupe.eleves.forEach(eleveId => elevesAssignes.add(eleveId));
    });
    
    return tousEleves.filter(eleve => !elevesAssignes.has(eleve.id));
  }

  // Gestion des résultats d'évaluation
  getResultatsEvaluation() {
    return this.loadData(this.storageKeys.resultatsEvaluation);
  }

  getResultatsBySession(sessionId) {
    const resultats = this.getResultatsEvaluation();
    return resultats.filter(resultat => resultat.sessionId === sessionId);
  }

  getResultat(sessionId, groupeId, competenceId) {
    const resultats = this.getResultatsEvaluation();
    return resultats.find(resultat => 
      resultat.sessionId === sessionId && 
      resultat.groupeId === groupeId && 
      resultat.competenceId === competenceId
    );
  }

  saveResultat(sessionId, groupeId, competenceId, niveau) {
    const resultats = this.getResultatsEvaluation();
    const existingIndex = resultats.findIndex(resultat => 
      resultat.sessionId === sessionId && 
      resultat.groupeId === groupeId && 
      resultat.competenceId === competenceId
    );

    const resultat = {
      id: existingIndex >= 0 ? resultats[existingIndex].id : this.generateId(),
      sessionId,
      groupeId,
      competenceId,
      niveau,
      dateModification: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      resultats[existingIndex] = resultat;
    } else {
      resultats.push(resultat);
    }

    return this.saveData(this.storageKeys.resultatsEvaluation, resultats);
  }

  // Méthodes utilitaires pour les relations
  getClassesByNiveau(niveauId) {
    const classes = this.getClasses();
    return classes.filter(classe => classe.niveauId === niveauId);
  }

  // Nettoyage et maintenance
  cleanupData() {
    // Nettoyer les références orphelines
    const niveaux = this.getNiveaux();
    const niveauIds = niveaux.map(n => n.id);
    
    // Nettoyer les classes avec des niveaux supprimés
    const classes = this.getClasses().filter(classe => 
      niveauIds.includes(classe.niveauId)
    );
    
    this.saveData(this.storageKeys.classes, classes);

    // Nettoyer les élèves avec des classes supprimées
    const classeIds = classes.map(c => c.id);
    const eleves = this.getEleves().filter(eleve => 
      classeIds.includes(eleve.classeId)
    );
    
    this.saveData(this.storageKeys.eleves, eleves);

    // Nettoyer les TP avec des niveaux supprimés
    const tps = this.getTPs().filter(tp => 
      niveauIds.includes(tp.niveauId)
    );
    
    this.saveData(this.storageKeys.tps, tps);

    // Nettoyer les évaluations avec des niveaux supprimés
    const evaluations = this.getEvaluations().filter(evaluation => 
      niveauIds.includes(evaluation.niveauId)
    );
    
    this.saveData(this.storageKeys.evaluations, evaluations);

    // Nettoyer les sessions d'évaluation avec des classes supprimées
    const sessions = this.getSessionsEvaluation().filter(session => 
      classeIds.includes(session.classeId)
    );
    
    this.saveData(this.storageKeys.sessionsEvaluation, sessions);

    // Nettoyer les groupes avec des sessions supprimées
    const sessionIds = sessions.map(s => s.id);
    const groupes = this.getGroupesEvaluation().filter(groupe => 
      sessionIds.includes(groupe.sessionId)
    );
    
    this.saveData(this.storageKeys.groupesEvaluation, groupes);
  }

  
// Gestion des évaluations d'élèves
getEvaluationsEleves() {
  return this.loadData(this.storageKeys.evaluationsEleves);
}

getEvaluationEleveById(id) {
  const evaluations = this.getEvaluationsEleves();
  return evaluations.find(evaluation => evaluation.id === id);
}

getEvaluationsByEleve(eleveId) {
  const evaluations = this.getEvaluationsEleves();
  return evaluations.filter(evaluation => evaluation.eleveId === eleveId);
}


  // #################################################
  // ### GESTION DES RÉSULTATS D'ÉVALUATION (ÉLÈVES) ###
  // #################################################

  /**
   * Récupère tous les résultats d'évaluation individuels.
   * @returns {Array} La liste de tous les résultats.
   */
  getResultats() {
    return this.loadData(this.storageKeys.resultats);
  }

  /**
   * Récupère un résultat d'évaluation par son ID.
   * @param {string} id - L'ID du résultat.
   * @returns {object|undefined} Le résultat trouvé ou undefined.
   */
  getResultatById(id) {
    return this.getResultats().find(r => r.id === id);
  }

  /**
   * Récupère tous les résultats pour un élève donné.
   * @param {string} eleveId - L'ID de l'élève.
   * @returns {Array} La liste des résultats pour cet élève.
   */
  getResultatsByEleve(eleveId) {
    return this.getResultats().filter(r => r.eleveId === eleveId);
  }

  /**
   * Récupère tous les résultats pour une compétence donnée.
   * @param {string} competenceId - L'ID de la compétence.
   * @returns {Array} La liste des résultats pour cette compétence.
   */
  getResultatsByCompetence(competenceId) {
    return this.getResultats().filter(r => r.competenceId === competenceId);
  }

  /**
   * Récupère tous les résultats liés à une source (TP ou Évaluation).
   * @param {string} sourceType - Le type de la source ('tp' ou 'evaluation').
   * @param {string} sourceId - L'ID de la source.
   * @returns {Array} La liste des résultats pour cette source.
   */
  getResultatsBySource(sourceType, sourceId) {
    return this.getResultats().filter(r => r.sourceType === sourceType && r.sourceId === sourceId);
  }

  /**
   * Crée un nouveau résultat d'évaluation.
   * @param {object} donnees - Les données du résultat à créer.
   * @returns {boolean} True si la création a réussi.
   */
  createResultat(donnees) {
    const resultats = this.getResultats();
    const nouveauResultat = {
      id: this.generateId(),
      ...donnees,
      dateCreation: new Date().toISOString()
    };
    resultats.push(nouveauResultat);
    return this.saveData(this.storageKeys.resultats, resultats);
  }

  /**
   * Met à jour un résultat d'évaluation existant.
   * @param {string} id - L'ID du résultat à mettre à jour.
   * @param {object} donnees - Les nouvelles données.
   * @returns {boolean} True si la mise à jour a réussi.
   */
  updateResultat(id, donnees) {
    const resultats = this.getResultats();
    const index = resultats.findIndex(r => r.id === id);
    if (index === -1) return false;
    
    resultats[index] = { ...resultats[index], ...donnees, dateModification: new Date().toISOString() };
    return this.saveData(this.storageKeys.resultats, resultats);
  }

  /**
   * Supprime un résultat d'évaluation.
   * @param {string} id - L'ID du résultat à supprimer.
   * @returns {boolean} True si la suppression a réussi.
   */
  deleteResultat(id) {
    const resultats = this.getResultats();
    const nouveauxResultats = resultats.filter(r => r.id !== id);
    return this.saveData(this.storageKeys.resultats, nouveauxResultats);
  }
  
/**
 * Crée un nouvel enregistrement d'évaluation pour un élève.
 * @param {object} donnees - Les données pour la nouvelle évaluation.
 * @param {string} donnees.eleveId - L'ID de l'élève concerné.
 * @param {string} donnees.competenceId - L'ID de la compétence évaluée.
 * @param {string} donnees.sourceId - L'ID du TP ou de l'évaluation spécifique.
 * @param {string} donnees.sourceType - Le type de source ('tp' ou 'evaluation').
 * @param {string} donnees.niveauAcquisition - Le niveau d'acquisition (ex: 'A', 'EVA', 'NA').
 * @param {string} donnees.dateEvaluation - La date de l'évaluation (format ISO).
 * @param {string} [donnees.commentaire] - Commentaire ou note optionnel.
 * @returns {boolean} - True si la création a réussi, false sinon.
 */
createEvaluationEleve(donnees) {
  // Valider les champs requis
  if (!donnees.eleveId || !donnees.competenceId || !donnees.sourceId || !donnees.sourceType || !donnees.niveauAcquisition || !donnees.dateEvaluation) {
    console.error("Champs requis manquants pour l'évaluation de l'élève.");
    return false;
  }

  const evaluations = this.getEvaluationsEleves();

  const nouvelleEvaluation = {
    id: this.generateId(),
    eleveId: donnees.eleveId,
    competenceId: donnees.competenceId,
    sourceId: donnees.sourceId,
    sourceType: donnees.sourceType,
    niveauAcquisition: donnees.niveauAcquisition,
    dateEvaluation: donnees.dateEvaluation,
    commentaire: donnees.commentaire || '',
    dateCreation: new Date().toISOString()
  };

  evaluations.push(nouvelleEvaluation);
  return this.saveData(this.storageKeys.evaluationsEleves, evaluations);
}

updateEvaluationEleve(id, donnees) {
  const evaluations = this.getEvaluationsEleves();
  const index = evaluations.findIndex(ev => ev.id === id);

  if (index === -1) return false;

  evaluations[index] = { ...evaluations[index], ...donnees, dateModification: new Date().toISOString() };
  return this.saveData(this.storageKeys.evaluationsEleves, evaluations);
}

deleteEvaluationEleve(id) {
  const evaluations = this.getEvaluationsEleves();
  const nouvellesEvaluations = evaluations.filter(ev => ev.id !== id);
  return this.saveData(this.storageKeys.evaluationsEleves, nouvellesEvaluations);
}
  
  /** Export de toutes les données
  exportAllData() {
    return {
      niveaux: this.getNiveaux(),
      classes: this.getClasses(),
      eleves: this.getEleves(),
      tps: this.getTPs(),
      evaluations: this.getEvaluations(),
      competences: this.getCompetences(),
      sessionsEvaluation: this.getSessionsEvaluation(),
      groupesEvaluation: this.getGroupesEvaluation(),
      resultatsEvaluation: this.getResultatsEvaluation(),
      exportDate: new Date().toISOString()
    };
  }

  // Import de données
  importAllData(data) {
    try {
      if (data.niveaux) this.saveData(this.storageKeys.niveaux, data.niveaux);
      if (data.classes) this.saveData(this.storageKeys.classes, data.classes);
      if (data.eleves) this.saveData(this.storageKeys.eleves, data.eleves);
      if (data.tps) this.saveData(this.storageKeys.tps, data.tps);
      if (data.evaluations) this.saveData(this.storageKeys.evaluations, data.evaluations);
      if (data.competences) this.saveData(this.storageKeys.competences, data.competences);
      if (data.sessionsEvaluation) this.saveData(this.storageKeys.sessionsEvaluation, data.sessionsEvaluation);
      if (data.groupesEvaluation) this.saveData(this.storageKeys.groupesEvaluation, data.groupesEvaluation);
      if (data.resultatsEvaluation) this.saveData(this.storageKeys.resultatsEvaluation, data.resultatsEvaluation);
      
      return true;
    } catch (error) {
      console.error('Erreur import:', error);
      return false;
    }
  } */
} 