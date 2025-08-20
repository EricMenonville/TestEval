// Application principale - Gestion scolaire
class App {
  constructor() {
    this.dataManager = new DataManager();
    this.uiManager = new UIManager(this.dataManager);
    this.utils = new Utils();
    this.currentEditingId = null;
    this.currentClasseId = null;
    this.currentSessionId = null;
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadInitialData();
  }

  setupEventListeners() {
    // Navigation principale - Gestion des clics sur les cartes
    document.addEventListener('click', (e) => {
      console.log('Clic détecté sur:', e.target); // Debug
      
      // Chercher l'élément avec data-action en remontant dans l'arbre DOM
      const actionElement = e.target.closest('[data-action]');
      const backElement = e.target.closest('[data-back]');
      
      if (actionElement) {
        const action = actionElement.dataset.action;
        console.log('Action trouvée:', action); // Debug
        this.handleAction(action);
        e.preventDefault();
        e.stopPropagation();
      } else if (backElement) {
        const back = backElement.dataset.back;
        console.log('Retour vers:', back); // Debug
        this.uiManager.showPage(back);
        e.preventDefault();
        e.stopPropagation();
      }
    });

    // Gestion des modales
    const modalCancel = document.getElementById('modal-cancel');
    if (modalCancel) {
      modalCancel.addEventListener('click', () => {
        this.uiManager.hideModal('confirmation-modal');
      });
    }

    const cancelEditClasse = document.getElementById('cancel-edit-classe');
    if (cancelEditClasse) {
      cancelEditClasse.addEventListener('click', () => {
        this.uiManager.hideModal('edit-classe-modal');
      });
    }

    const cancelEditNiveau = document.getElementById('cancel-edit-niveau');
    if (cancelEditNiveau) {
      cancelEditNiveau.addEventListener('click', () => {
        this.uiManager.hideModal('edit-niveau-modal');
      });
    }

    const cancelEditCompetence = document.getElementById('cancel-edit-competence');
    if (cancelEditCompetence) {
      cancelEditCompetence.addEventListener('click', () => {
        this.uiManager.hideModal('edit-competence-modal');
      });
    }

    const cancelEditEleve = document.getElementById('cancel-edit-eleve');
    if (cancelEditEleve) {
      cancelEditEleve.addEventListener('click', () => {
        this.uiManager.hideModal('edit-eleve-modal');
      });
    }

    const cancelAddGroupe = document.getElementById('cancel-add-groupe');
    if (cancelAddGroupe) {
      cancelAddGroupe.addEventListener('click', () => {
        this.uiManager.hideModal('add-groupe-modal');
      });
    }

    const cancelEditTp = document.getElementById('cancel-edit-tp');
    if (cancelEditTp) {
      cancelEditTp.addEventListener('click', () => {
        this.uiManager.hideModal('edit-tp-modal');
      });
    }

    const cancelEditEvaluation = document.getElementById('cancel-edit-evaluation');
    if (cancelEditEvaluation) {
      cancelEditEvaluation.addEventListener('click', () => {
        this.uiManager.hideModal('edit-evaluation-modal');
      });
    }

    // Fermer les modales en cliquant à l'extérieur
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal')) {
        this.uiManager.hideModal(e.target.id);
      }
    });

    // Formulaires
    this.setupFormHandlers();
    
    // Import/Export
    this.setupImportExportHandlers();

    // Gestion des changements de type de source
    const typeSourceSelect = document.getElementById('type-source');
    if (typeSourceSelect) {
      typeSourceSelect.addEventListener('change', (e) => {
        this.loadSourcesEvaluation(e.target.value);
      });
    }

    // Gestion des changements de source
    const sourceSelect = document.getElementById('source-evaluation');
    if (sourceSelect) {
      sourceSelect.addEventListener('change', (e) => {
        this.loadCompetencesPreview(e.target.value);
      });
    }

    // Bouton ajouter groupe
    const btnAjouterGroupe = document.getElementById('btn-ajouter-groupe');
    if (btnAjouterGroupe) {
      btnAjouterGroupe.addEventListener('click', () => {
        this.uiManager.showModal('add-groupe-modal');
      });
    }

    // Bouton sauvegarder évaluation
    const btnSauvegarderEvaluation = document.getElementById('btn-sauvegarder-evaluation');
    if (btnSauvegarderEvaluation) {
      btnSauvegarderEvaluation.addEventListener('click', () => {
        this.sauvegarderEvaluation();
      });
    }

    // Générer le changement de type de source pour traitement
    const traitementType = document.getElementById('traitement-type');
    if (traitementType) {
      traitementType.addEventListener('change', () => {
        this.loadTraitementSourcesSelect();
      });
    }

    const afficherResultatsTpBtn = document.getElementById('afficher-resultats-tp');
    if (afficherResultatsTpBtn) {
        afficherResultatsTpBtn.addEventListener('click', () => {
            this.afficherResultatsParSource();
        });
    }

    const afficherResultatsClasseBtn = document.getElementById('afficher-resultats-classe');
    if (afficherResultatsClasseBtn) {
        afficherResultatsClasseBtn.addEventListener('click', () => {
            this.afficherResultatsParClasse();
        });
    }
  }

  setupFormHandlers() {
    // Formulaire niveau
    const niveauForm = document.getElementById('niveau-form');
    if (niveauForm) {
      niveauForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateNiveau(e);
      });
    }

    // Formulaire classe
    const classeForm = document.getElementById('classe-form');
    if (classeForm) {
      classeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateClasse(e);
      });
    }

    // Formulaire compétence
    const competenceForm = document.getElementById('competence-form');
    if (competenceForm) {
      competenceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateCompetence(e);
      });
    }

    // Formulaire TP
    const tpForm = document.getElementById('tp-form');
    if (tpForm) {
      tpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateTP(e);
      });
    }

    // Formulaire évaluation
    const evaluationForm = document.getElementById('evaluation-form');
    if (evaluationForm) {
      evaluationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateEvaluation(e);
      });
    }

    // Formulaire élève
    const eleveForm = document.getElementById('eleve-form');
    if (eleveForm) {
      eleveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateEleve(e);
      });
    }

    // Formulaire session d'évaluation
    const sessionForm = document.getElementById('session-evaluation-form');
    if (sessionForm) {
      sessionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateSessionEvaluation(e);
      });
    }

    // Formulaire d'ajout de groupe
    const addGroupeForm = document.getElementById('add-groupe-form');
    if (addGroupeForm) {
      addGroupeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCreateGroupe(e);
      });
    }

    // Formulaire d'édition de classe
    const editClasseForm = document.getElementById('edit-classe-form');
    if (editClasseForm) {
      editClasseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditClasse(e);
      });
    }

    // Formulaire d'édition de niveau
    const editNiveauForm = document.getElementById('edit-niveau-form');
    if (editNiveauForm) {
      editNiveauForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditNiveau(e);
      });
    }

    // Formulaire d'édition de compétence
    const editCompetenceForm = document.getElementById('edit-competence-form');
    if (editCompetenceForm) {
      editCompetenceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditCompetence(e);
      });
    }

    // Formulaire d'édition d'élève
    const editEleveForm = document.getElementById('edit-eleve-form');
    if (editEleveForm) {
      editEleveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditEleve(e);
      });
    }

    // Formulaire d'édition de TP
    const editTpForm = document.getElementById('edit-tp-form');
    if (editTpForm) {
      editTpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditTP(e);
      });
    }

    // Formulaire d'édition d'évaluation
    const editEvaluationForm = document.getElementById('edit-evaluation-form');
    if (editEvaluationForm) {
      editEvaluationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleEditEvaluation(e);
      });
    }
  }

  setupImportExportHandlers() {
    // Classes
    this.setupImportExport('classes', 'Classes', this.exportClasses.bind(this), this.importClasses.bind(this));
    
    // Niveaux
    this.setupImportExport('niveaux', 'Niveaux', this.exportNiveaux.bind(this), this.importNiveaux.bind(this));
    
    // Compétences
    this.setupImportExport('competences', 'Competences', this.exportCompetences.bind(this), this.importCompetences.bind(this));
    
    // TP
    this.setupImportExport('tp', 'TP', this.exportTP.bind(this), this.importTP.bind(this));
    
    // Évaluations
    this.setupImportExport('evaluations', 'Evaluations', this.exportEvaluations.bind(this), this.importEvaluations.bind(this));

    // Élèves
    this.setupImportExport('eleves', 'Eleves', this.exportEleves.bind(this), this.importEleves.bind(this));
  }

  setupImportExport(type, label, exportFn, importFn) {
    // Export
    const exportBtn = document.getElementById(`btn-export-${type}`);
    if (exportBtn) {
      exportBtn.addEventListener('click', exportFn);
    }

    // Import
    const fileInput = document.getElementById(`import-${type}-file`);
    
    if (fileInput) {
      // Clic sur le label pour ouvrir le sélecteur de fichier
      const fileLabel = document.querySelector(`label[for="import-${type}-file"]`);
      if (fileLabel) {
        fileLabel.addEventListener('click', () => {
          fileInput.click();
        });
      }

      // Import quand un fichier est sélectionné
      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          importFn(e.target.files[0]);
        }
      });

      // Import via le bouton
      //importBtn.addEventListener('click', () => {
      //  if (fileInput.files.length > 0) {
      //    importFn(fileInput.files[0]);
      //  } else {
      //    this.uiManager.showAlert('Erreur', 'Veuillez sélectionner un fichier CSV à importer.');
      //  }
      //});
    }
  }

  // Export Functions
  async exportClasses() {
    try {
      const classes = this.dataManager.getClasses();
      const niveaux = this.dataManager.getNiveaux();
      
      const data = classes.map(classe => {
        const niveau = niveaux.find(n => n.id === classe.niveauId);
        return {
          nom: classe.nom,
          niveauId: classe.niveauId,
          niveauNom: niveau ? niveau.nom : '',
          dateCreation: this.utils.formatDate(classe.dateCreation)
        };
      });

      this.utils.exportToCSV(data, 'classes.csv');
      this.uiManager.showMessage('Classes exportées avec succès', 'success');
    } catch (error) {
      console.error('Erreur export classes:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des classes', 'error');
    }
  }

  async exportNiveaux() {
    try {
      const niveaux = this.dataManager.getNiveaux();
      
      const data = niveaux.map(niveau => ({
        nom: niveau.nom,
        description: niveau.description || '',
        dateCreation: this.utils.formatDate(niveau.dateCreation)
      }));

      this.utils.exportToCSV(data, 'niveaux.csv');
      this.uiManager.showMessage('Niveaux exportés avec succès', 'success');
    } catch (error) {
      console.error('Erreur export niveaux:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des niveaux', 'error');
    }
  }

  async exportCompetences() {
    try {
      const competences = this.dataManager.getCompetences();
      
      const data = competences.map(competence => ({
        code: competence.code,
        nom: competence.nom,
        categorie: competence.categorie,
        description: competence.description || '',
        dateCreation: this.utils.formatDate(competence.dateCreation)
      }));

      this.utils.exportToCSV(data, 'competences.csv');
      this.uiManager.showMessage('Compétences exportées avec succès', 'success');
    } catch (error) {
      console.error('Erreur export compétences:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des compétences', 'error');
    }
  }

  async exportTP() {
    try {
      const tps = this.dataManager.getTPs();
      const niveaux = this.dataManager.getNiveaux();
      const competences = this.dataManager.getCompetences();
      
      const data = tps.map(tp => {
        const niveau = niveaux.find(n => n.id === tp.niveauId);
        const tpCompetences = (tp.competences || []).map(compId => {
          const comp = competences.find(c => c.id === compId);
          return comp ? comp.code : compId;
        }).join(';');

        return {
          code: tp.code,
          nom: tp.nom,
          niveauId: tp.niveauId,
          niveauNom: niveau ? niveau.nom : '',
          description: tp.description || '',
          competences: tpCompetences,
          dateCreation: this.utils.formatDate(tp.dateCreation)
        };
      });

      this.utils.exportToCSV(data, 'tp.csv');
      this.uiManager.showMessage('TP exportés avec succès', 'success');
    } catch (error) {
      console.error('Erreur export TP:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des TP', 'error');
    }
  }

  async exportEvaluations() {
    try {
      const evaluations = this.dataManager.getEvaluations();
      const niveaux = this.dataManager.getNiveaux();
      const competences = this.dataManager.getCompetences();
      
      const data = evaluations.map(evaluation => {
        const niveau = niveaux.find(n => n.id === evaluation.niveauId);
        const evalCompetences = (evaluation.competences || []).map(compId => {
          const comp = competences.find(c => c.id === compId);
          return comp ? comp.code : compId;
        }).join(';');

        return {
          code: evaluation.code,
          nom: evaluation.nom,
          niveauId: evaluation.niveauId,
          niveauNom: niveau ? niveau.nom : '',
          description: evaluation.description || '',
          competences: evalCompetences,
          dateCreation: this.utils.formatDate(evaluation.dateCreation)
        };
      });

      this.utils.exportToCSV(data, 'evaluations.csv');
      this.uiManager.showMessage('Évaluations exportées avec succès', 'success');
    } catch (error) {
      console.error('Erreur export évaluations:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des évaluations', 'error');
    }
  }

  async exportEleves() {
    try {
      if (!this.currentClasseId) {
        this.uiManager.showMessage('Aucune classe sélectionnée', 'error');
        return;
      }

      const eleves = this.dataManager.getElevesByClasse(this.currentClasseId);
      const classe = this.dataManager.getClasseById(this.currentClasseId);
      
      const data = eleves.map(eleve => ({
        nom: eleve.nom,
        prenom: eleve.prenom,
        dateNaissance: eleve.dateNaissance || '',
        email: eleve.email || '',
        telephone: eleve.telephone || '',
        adresse: eleve.adresse || '',
        photo: eleve.photo || '',
        dateCreation: this.utils.formatDate(eleve.dateCreation)
      }));

      const filename = `eleves_${classe ? classe.nom.replace(/\s+/g, '_') : 'classe'}.csv`;
      this.utils.exportToCSV(data, filename);
      this.uiManager.showMessage('Élèves exportés avec succès', 'success');
    } catch (error) {
      console.error('Erreur export élèves:', error);
      this.uiManager.showMessage('Erreur lors de l\'export des élèves', 'error');
    }
  }

  // Import Functions
  async importClasses(file) {
    try {
      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      let imported = 0;
      let errors = [];

      for (const row of data) {
        try {
          if (!row.nom || !row.niveauNom) {
            errors.push(`Ligne ignorée: nom ou niveau manquant`);
            continue;
          }

          // Trouver ou créer le niveau
          let niveau = this.dataManager.getNiveaux().find(n => n.nom.toLowerCase() === row.niveauNom.toLowerCase());
          if (!niveau) {
            // Créer le niveau s'il n'existe pas
            if (this.dataManager.createNiveau(row.niveauNom)) {
              niveau = this.dataManager.getNiveaux().find(n => n.nom.toLowerCase() === row.niveauNom.toLowerCase());
            } else {
              errors.push(`Impossible de créer le niveau: ${row.niveauNom}`);
              continue;
            }
          }

          // Vérifier si la classe existe déjà
          if (this.dataManager.classeExists(row.nom, niveau.id)) {
            errors.push(`Classe déjà existante: ${row.nom} (${niveau.nom})`);
            continue;
          }

          // Créer la classe
          if (this.dataManager.createClasse(row.nom, niveau.id)) {
            imported++;
          } else {
            errors.push(`Erreur création classe: ${row.nom}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadClassesData();
      
      let message = `${imported} classe(s) importée(s)`;
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import classes:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des classes', 'error');
    }
  }

  async importNiveaux(file) {
    try {
      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      let imported = 0;
      let errors = [];

      for (const row of data) {
        try {
          if (!row.nom) {
            errors.push(`Ligne ignorée: nom manquant`);
            continue;
          }

          // Vérifier si le niveau existe déjà
          if (this.dataManager.niveauExists(row.nom)) {
            errors.push(`Niveau déjà existant: ${row.nom}`);
            continue;
          }

          // Créer le niveau
          if (this.dataManager.createNiveau(row.nom, row.description || '')) {
            imported++;
          } else {
            errors.push(`Erreur création niveau: ${row.nom}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadNiveauxData();
      
      let message = `${imported} niveau(x) importé(s)`;
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import niveaux:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des niveaux', 'error');
    }
  }

  async importCompetences(file) {
    try {
      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      let imported = 0;
      let errors = [];

      for (const row of data) {
        try {
          if (!row.code || !row.nom || !row.categorie) {
            errors.push(`Ligne ignorée: code, nom ou catégorie manquant`);
            continue;
          }

          // Vérifier si la compétence existe déjà
          if (this.dataManager.competenceExists(row.code)) {
            errors.push(`Compétence déjà existante: ${row.code}`);
            continue;
          }

          // Créer la compétence
          const competenceData = {
            code: row.code,
            nom: row.nom,
            categorie: row.categorie,
            description: row.description || ''
          };

          if (this.dataManager.createCompetence(competenceData)) {
            imported++;
          } else {
            errors.push(`Erreur création compétence: ${row.code}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadCompetencesData();
      
      let message = `${imported} compétence(s) importée(s)`;
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import compétences:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des compétences', 'error');
    }
  }

  async importTP(file) {
    try {
      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      let imported = 0;
      let errors = [];

      for (const row of data) {
        try {
          if (!row.code || !row.nom || !row.niveauNom) {
            errors.push(`Ligne ignorée: code, nom ou niveau manquant`);
            continue;
          }

          // Trouver le niveau
          const niveau = this.dataManager.getNiveaux().find(n => n.nom.toLowerCase() === row.niveauNom.toLowerCase());
          if (!niveau) {
            errors.push(`Niveau non trouvé: ${row.niveauNom}`);
            continue;
          }

          // Vérifier si le TP existe déjà
          if (this.dataManager.tpExists(row.code)) {
            errors.push(`TP déjà existant: ${row.code}`);
            continue;
          }

          // Traiter les compétences
          let competences = [];
          if (row.competences) {
            const competenceCodes = row.competences.split(';');
            const allCompetences = this.dataManager.getCompetences();
            
            competences = competenceCodes.map(code => {
              const comp = allCompetences.find(c => c.code === code.trim());
              return comp ? comp.id : null;
            }).filter(id => id !== null);
          }

          // Créer le TP
          const tpData = {
            code: row.code,
            nom: row.nom,
            niveauId: niveau.id,
            description: row.description || '',
            competences: competences
          };

          if (this.dataManager.createTP(tpData)) {
            imported++;
          } else {
            errors.push(`Erreur création TP: ${row.code}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadTPData();
      
      let message = `${imported} TP importé(s)`;
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import TP:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des TP', 'error');
    }
  }

  async importEvaluations(file) {
    try {
      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      let imported = 0;
      let errors = [];

      for (const row of data) {
        try {
          if (!row.code || !row.nom || !row.niveauNom) {
            errors.push(`Ligne ignorée: code, nom ou niveau manquant`);
            continue;
          }

          // Trouver le niveau
          const niveau = this.dataManager.getNiveaux().find(n => n.nom.toLowerCase() === row.niveauNom.toLowerCase());
          if (!niveau) {
            errors.push(`Niveau non trouvé: ${row.niveauNom}`);
            continue;
          }

          // Vérifier si l'évaluation existe déjà
          if (this.dataManager.evaluationExists(row.code)) {
            errors.push(`Évaluation déjà existante: ${row.code}`);
            continue;
          }

          // Traiter les compétences
          let competences = [];
          if (row.competences) {
            const competenceCodes = row.competences.split(';');
            const allCompetences = this.dataManager.getCompetences();
            
            competences = competenceCodes.map(code => {
              const comp = allCompetences.find(c => c.code === code.trim());
              return comp ? comp.id : null;
            }).filter(id => id !== null);
          }

          // Créer l'évaluation
          const evaluationData = {
            code: row.code,
            nom: row.nom,
            niveauId: niveau.id,
            description: row.description || '',
            competences: competences
          };

          if (this.dataManager.createEvaluation(evaluationData)) {
            imported++;
          } else {
            errors.push(`Erreur création évaluation: ${row.code}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadEvaluationsData();
      
      let message = `${imported} évaluation(s) importée(s)`;
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import évaluations:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des évaluations', 'error');
    }
  }

  async importEleves(file) {
    try {
      if (!this.currentClasseId) {
        this.uiManager.showMessage('Aucune classe sélectionnée', 'error');
        return;
      }

      const csvText = await this.utils.readFileAsText(file);
      const data = this.utils.parseCSV(csvText);
      
      // Vérifier le mode d'import
      const importMode = document.querySelector('input[name="import-mode"]:checked')?.value || 'replace';
      
      let imported = 0;
      let errors = [];

      // Si mode remplacer, supprimer tous les élèves existants
      if (importMode === 'replace') {
        this.dataManager.deleteElevesByClasse(this.currentClasseId);
      }

      for (const row of data) {
        try {
          if (!row.nom || !row.prenom) {
            errors.push(`Ligne ignorée: nom ou prénom manquant`);
            continue;
          }

          // Vérifier si l'élève existe déjà (seulement en mode ajout)
          if (importMode === 'add' && this.dataManager.eleveExists(row.nom, row.prenom, this.currentClasseId)) {
            errors.push(`Élève déjà existant: ${row.nom} ${row.prenom}`);
            continue;
          }

          // Créer l'élève
          const eleveData = {
            nom: row.nom.trim(),
            prenom: row.prenom.trim(),
            classeId: this.currentClasseId,
            dateNaissance: row.dateNaissance || '',
            email: row.email || '',
            telephone: row.telephone || '',
            adresse: row.adresse || '',
            photo: row.photo || ''
          };

          if (this.dataManager.createEleve(eleveData)) {
            imported++;
          } else {
            errors.push(`Erreur création élève: ${row.nom} ${row.prenom}`);
          }
        } catch (error) {
          errors.push(`Erreur ligne: ${error.message}`);
        }
      }

      this.loadElevesData();
      
      let message = `${imported} élève(s) importé(s)`;
      if (importMode === 'replace') {
        message = `Liste remplacée: ${imported} élève(s)`;
      }
      if (errors.length > 0) {
        message += `\n${errors.length} erreur(s):\n${errors.slice(0, 5).join('\n')}`;
        if (errors.length > 5) message += `\n... et ${errors.length - 5} autres erreurs`;
      }
      
      this.uiManager.showAlert('Import terminé', message);
    } catch (error) {
      console.error('Erreur import élèves:', error);
      this.uiManager.showMessage('Erreur lors de l\'import des élèves', 'error');
    }
  }

  handleAction(action) {
    console.log('Action déclenchée:', action); // Debug
    
    switch (action) {
      case 'gestion':
        this.uiManager.showPage('gestion');
        break;
      case 'evaluation':
        this.uiManager.showPage('evaluation');
        break;
      case 'traitement':
        this.uiManager.showPage('traitement');
        break;
      case 'gestion-classes':
        this.uiManager.showPage('gestion-classes');
        break;
      case 'gestion-niveaux':
        this.uiManager.showPage('gestion-niveaux');
        break;
      case 'gestion-competences':
        this.uiManager.showPage('gestion-competences');
        break;
      case 'gestion-tp':
        this.uiManager.showPage('gestion-tp');
        break;
      case 'gestion-evaluations':
        this.uiManager.showPage('gestion-evaluations');
        break;
      case 'gestion-eleves':
        this.uiManager.showPage('gestion-eleves');
        this.loadSelectClasseElevesData();
        break;
      case 'creer-session-evaluation':
        this.uiManager.showPage('creer-session-evaluation');
        this.loadFormSessionEvaluation();
        break;
      case 'gerer-sessions-evaluation':
        this.uiManager.showPage('gerer-sessions-evaluation');
        this.loadSessionsEvaluationData();
        break;
      case 'evaluer-session':
        this.uiManager.showPage('evaluer-session');
        this.loadSessionsEvaluerData();
        break;
      case 'creer-classe':
        this.uiManager.showPage('creer-classe');
        this.loadNiveauxSelect();
        this.loadClassesData();
        break;
      case 'creer-niveau':
        this.uiManager.showPage('creer-niveau');
        this.loadNiveauxData();
        break;
      case 'creer-competence':
        this.uiManager.showPage('creer-competence');
        this.loadCompetencesData();
        break;
      case 'creer-tp':
        this.uiManager.showPage('creer-tp');
        this.loadNiveauxSelect('niveau-tp');
        this.loadCompetencesForTP();
        this.loadTPData();
        break;
      case 'creer-evaluation':
        this.uiManager.showPage('creer-evaluation');
        this.loadNiveauxSelect('niveau-evaluation');
        this.loadCompetencesForEvaluation();
        this.loadEvaluationsData();
        break;
      case 'modifier-classe':
        this.uiManager.showPage('modifier-classe');
        this.loadModifierClassesData();
        break;
      case 'supprimer-classe':
        this.uiManager.showPage('supprimer-classe');
        this.loadSupprimerClassesData();
        break;
      case 'afficher-classe':
        this.uiManager.showPage('afficher-classe');
        this.loadAfficherClassesData();
        break;
      case 'modifier-niveau':
        this.uiManager.showPage('modifier-niveau');
        this.loadModifierNiveauxData();
        break;
      case 'supprimer-niveau':
        this.uiManager.showPage('supprimer-niveau');
        this.loadSupprimerNiveauxData();
        break;
      case 'afficher-niveau':
        this.uiManager.showPage('afficher-niveau');
        this.loadAfficherNiveauxData();
        break;
      case 'modifier-competence':
        this.uiManager.showPage('modifier-competence');
        this.loadModifierCompetencesData();
        break;
      case 'supprimer-competence':
        this.uiManager.showPage('supprimer-competence');
        this.loadSupprimerCompetencesData();
        break;
      case 'afficher-competence':
        this.uiManager.showPage('afficher-competence');
        this.loadAfficherCompetencesData();
        break;
      case 'modifier-tp':
        this.uiManager.showPage('modifier-tp');
        this.loadModifierTPData();
        break;
      case 'supprimer-tp':
        this.uiManager.showPage('supprimer-tp');
        this.loadSupprimerTPData();
        break;
      case 'afficher-tp':
        this.uiManager.showPage('afficher-tp');
        this.loadAfficherTPData();
        break;
      case 'modifier-evaluation':
        this.uiManager.showPage('modifier-evaluation');
        this.loadModifierEvaluationsData();
        break;
      case 'supprimer-evaluation':
        this.uiManager.showPage('supprimer-evaluation');
        this.loadSupprimerEvaluationsData();
        break;
      case 'afficher-evaluation':
        this.uiManager.showPage('afficher-evaluation');
        this.loadAfficherEvaluationsData();
        break;
      case 'traitement':
        this.uiManager.showPage('traitement');
        this.loadTraitementData(); // Nouvelle méthode pour initialiser la page
        break;
      default:
        console.warn('Action non reconnue:', action);
    }
  }

  loadInitialData() {
    // Charger les données initiales si nécessaire
    this.uiManager.showPage('home');
  }

  loadFormSessionEvaluation() {
    // Charger les classes
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classeSelect = document.getElementById('classe-evaluation');
    if (classeSelect) {
      classeSelect.innerHTML = '<option value="">Sélectionner une classe</option>';
      
      classes.forEach(classe => {
        const niveau = niveaux.find(n => n.id === classe.niveauId);
        const option = document.createElement('option');
        option.value = classe.id;
        option.textContent = `${classe.nom} (${niveau ? niveau.nom : 'Niveau supprimé'})`;
        classeSelect.appendChild(option);
      });
    }

    // Réinitialiser les autres champs
    const typeSourceSelect = document.getElementById('type-source');
    const sourceSelect = document.getElementById('source-evaluation');
    const competencesPreview = document.getElementById('competences-preview');
    
    if (typeSourceSelect) typeSourceSelect.value = '';
    if (sourceSelect) {
      sourceSelect.innerHTML = '<option value="">Sélectionner d\'abord le type</option>';
    }
    if (competencesPreview) competencesPreview.style.display = 'none';
  }

  loadSourcesEvaluation(type) {
    const sourceSelect = document.getElementById('source-evaluation');
    if (!sourceSelect) return;

    sourceSelect.innerHTML = '<option value="">Sélectionner une source</option>';

    if (type === 'tp') {
      const tps = this.dataManager.getTPs();
      const niveaux = this.dataManager.getNiveaux();
      
      tps.forEach(tp => {
        const niveau = niveaux.find(n => n.id === tp.niveauId);
        const option = document.createElement('option');
        option.value = tp.id;
        option.textContent = `${tp.code} - ${tp.nom} (${niveau ? niveau.nom : 'Niveau supprimé'})`;
        option.dataset.type = 'tp';
        sourceSelect.appendChild(option);
      });
    } else if (type === 'evaluation') {
      const evaluations = this.dataManager.getEvaluations();
      const niveaux = this.dataManager.getNiveaux();
      
      evaluations.forEach(evaluation => {
        const niveau = niveaux.find(n => n.id === evaluation.niveauId);
        const option = document.createElement('option');
        option.value = evaluation.id;
        option.textContent = `${evaluation.code} - ${evaluation.nom} (${niveau ? niveau.nom : 'Niveau supprimé'})`;
        option.dataset.type = 'evaluation';
        sourceSelect.appendChild(option);
      });
    }
  }

  loadCompetencesPreview(sourceId) {
    const competencesPreview = document.getElementById('competences-preview');
    const competencesPreviewList = document.getElementById('competences-preview-list');
    const typeSource = document.getElementById('type-source').value;
    
    if (!competencesPreview || !competencesPreviewList || !sourceId || !typeSource) {
      if (competencesPreview) competencesPreview.style.display = 'none';
      return;
    }

    let source;
    if (typeSource === 'tp') {
      source = this.dataManager.getTPById(sourceId);
    } else if (typeSource === 'evaluation') {
      source = this.dataManager.getEvaluationById(sourceId);
    }

    if (!source || !source.competences || source.competences.length === 0) {
      competencesPreview.style.display = 'none';
      return;
    }

    const competences = this.dataManager.getCompetences();
    const sourceCompetences = source.competences.map(compId => {
      return competences.find(c => c.id === compId);
    }).filter(comp => comp);

    if (sourceCompetences.length === 0) {
      competencesPreview.style.display = 'none';
      return;
    }

    // Grouper par catégorie
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];
    
    competencesPreviewList.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = sourceCompetences.filter(c => c.categorie === categorie);
      
      if (competencesCategorie.length > 0) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'competence-category-section';
        
        const title = document.createElement('h4');
        title.textContent = categorie;
        title.style.color = 'var(--primary-color)';
        title.style.marginBottom = 'var(--spacing-sm)';
        categoryDiv.appendChild(title);

        competencesCategorie.forEach(competence => {
          const compDiv = document.createElement('div');
          compDiv.className = 'competence-item';
          compDiv.innerHTML = `
            <strong>${competence.code}</strong> - ${competence.nom}
            ${competence.description ? `<br><small>${competence.description}</small>` : ''}
          `;
          categoryDiv.appendChild(compDiv);
        });
        
        competencesPreviewList.appendChild(categoryDiv);
      }
    });

    competencesPreview.style.display = 'block';
  }

  loadSessionsEvaluationData() {
    const sessions = this.dataManager.getSessionsEvaluation();
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    const tps = this.dataManager.getTPs();
    const evaluations = this.dataManager.getEvaluations();
    
    const sessionsWithDetails = sessions.map(session => {
      const classe = classes.find(c => c.id === session.classeId);
      const niveau = classe ? niveaux.find(n => n.id === classe.niveauId) : null;
      
      let source;
      if (session.typeSource === 'tp') {
        source = tps.find(tp => tp.id === session.sourceId);
      } else {
        source = evaluations.find(evaluation => evaluation.id === session.sourceId);
      }

      const groupes = this.dataManager.getGroupesBySession(session.id);
      
      return {
        ...session,
        classeNom: classe ? classe.nom : 'Classe supprimée',
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        sourceNom: source ? `${source.code} - ${source.nom}` : 'Source supprimée',
        nbGroupes: groupes.length,
        dateFormatted: this.utils.formatDate(session.dateEvaluation || session.dateCreation)
      };
    });

    this.uiManager.updateTable('sessions-table', sessionsWithDetails, [
      'nom',
      'typeSource',
      'sourceNom',
      'classeNom',
      'dateFormatted',
      'nbGroupes'
    ], [
      { label: 'Configurer groupes', class: 'btn-edit', dataset: 'configureGroupes' },
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteSession' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-configure-groupes]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.configureGroupes;
        this.configureGroupes(id);
      });
    });

    document.querySelectorAll('[data-delete-session]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteSession;
        this.deleteSessionEvaluation(id);
      });
    });
  }

  loadSessionsEvaluerData() {
    const sessions = this.dataManager.getSessionsEvaluation();
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    const tps = this.dataManager.getTPs();
    const evaluations = this.dataManager.getEvaluations();
    
    const sessionsWithDetails = sessions.map(session => {
      const classe = classes.find(c => c.id === session.classeId);
      const niveau = classe ? niveaux.find(n => n.id === classe.niveauId) : null;
      
      let source;
      if (session.typeSource === 'tp') {
        source = tps.find(tp => tp.id === session.sourceId);
      } else {
        source = evaluations.find(evaluation => evaluation.id === session.sourceId);
      }

      const groupes = this.dataManager.getGroupesBySession(session.id);
      
      return {
        ...session,
        classeNom: classe ? classe.nom : 'Classe supprimée',
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        sourceNom: source ? `${source.code} - ${source.nom}` : 'Source supprimée',
        nbGroupes: groupes.length,
        dateFormatted: this.utils.formatDate(session.dateEvaluation || session.dateCreation)
      };
    });

    this.uiManager.updateTable('sessions-evaluer-table', sessionsWithDetails, [
      'nom',
      'typeSource',
      'sourceNom',
      'classeNom',
      'dateFormatted',
      'nbGroupes'
    ], [
      { label: 'Évaluer', class: 'btn-edit', dataset: 'evaluerSession' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-evaluer-session]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.evaluerSession;
        this.evaluerSession(id);
      });
    });
  }

  configureGroupes(sessionId) {
    this.currentSessionId = sessionId;
    const session = this.dataManager.getSessionEvaluationById(sessionId);
    
    if (!session) {
      this.uiManager.showAlert('Erreur', 'Session non trouvée');
      return;
    }

    const classe = this.dataManager.getClasseById(session.classeId);
    const niveau = classe ? this.dataManager.getNiveauById(classe.niveauId) : null;
    
    // Mettre à jour le titre
    const titre = document.getElementById('configurer-groupes-titre');
    if (titre) {
      titre.textContent = `👥 Configurer les groupes - ${session.nom}`;
    }
    
    // Afficher les informations de la session
    this.loadSessionInfo(session, classe, niveau);
    
    // Charger les groupes et élèves
    this.loadGroupesData();
    this.loadElevesNonAssignes();
    
    this.uiManager.showPage('configurer-groupes');
  }

  loadSessionInfo(session, classe, niveau) {
    const container = document.getElementById('session-info');
    if (!container) return;

    let source;
    if (session.typeSource === 'tp') {
      source = this.dataManager.getTPById(session.sourceId);
    } else {
      source = this.dataManager.getEvaluationById(session.sourceId);
    }

    container.innerHTML = `
      <div class="info-grid">
        <div class="info-item">
          <label>Session</label>
          <span>${session.nom}</span>
        </div>
        <div class="info-item">
          <label>Type</label>
          <span>${session.typeSource === 'tp' ? 'TP' : 'Évaluation'}</span>
        </div>
        <div class="info-item">
          <label>Source</label>
          <span>${source ? `${source.code} - ${source.nom}` : 'Source supprimée'}</span>
        </div>
        <div class="info-item">
          <label>Classe</label>
          <span>${classe ? classe.nom : 'Classe supprimée'} (${niveau ? niveau.nom : 'Niveau supprimé'})</span>
        </div>
        <div class="info-item">
          <label>Date</label>
          <span>${session.dateEvaluation ? this.utils.formatDate(session.dateEvaluation) : 'Non définie'}</span>
        </div>
      </div>
    `;
  }

  loadGroupesData() {
    const groupes = this.dataManager.getGroupesBySession(this.currentSessionId);
    const eleves = this.dataManager.getEleves();
    
    const container = document.getElementById('groupes-container');
    if (!container) return;

    container.innerHTML = '';

    if (groupes.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Aucun groupe créé. Cliquez sur "Ajouter un groupe" pour commencer.</p>';
      return;
    }

    groupes.forEach(groupe => {
      const groupeCard = document.createElement('div');
      groupeCard.className = 'groupe-card';
      
      const groupeEleves = groupe.eleves.map(eleveId => {
        return eleves.find(e => e.id === eleveId);
      }).filter(eleve => eleve);

      groupeCard.innerHTML = `
        <div class="groupe-header">
          <h3>${groupe.nom}</h3>
          <div class="groupe-actions">
            <button class="btn-table btn-delete" onclick="app.deleteGroupe('${groupe.id}')">Supprimer</button>
          </div>
        </div>
        ${groupe.description ? `<p style="color: var(--text-secondary); margin-bottom: var(--spacing-md);">${groupe.description}</p>` : ''}
        <div class="groupe-eleves" data-groupe-id="${groupe.id}">
          ${groupeEleves.length > 0 ? 
            groupeEleves.map(eleve => `
              <div class="eleve-mini-card" draggable="true" data-eleve-id="${eleve.id}">
                <div class="eleve-mini-photo">
                  ${eleve.photo ? 
                    `<img src="${eleve.photo}" alt="${eleve.prenom} ${eleve.nom}" onerror="this.style.display='none'; this.parentElement.textContent='👤';">` : 
                    '👤'
                  }
                </div>
                <div class="eleve-mini-info">
                  <h4>${eleve.prenom} ${eleve.nom}</h4>
                </div>
                <button class="eleve-remove" onclick="app.removeEleveFromGroupe('${groupe.id}', '${eleve.id}')" title="Retirer du groupe">×</button>
              </div>
            `).join('') :
            '<div class="groupe-drop-zone">Glissez des élèves ici ou utilisez les boutons d\'action</div>'
          }
        </div>
      `;
      
      container.appendChild(groupeCard);
    });

    // Ajouter les event listeners pour le drag & drop
    this.setupDragAndDrop();
  }

  loadElevesNonAssignes() {
    const session = this.dataManager.getSessionEvaluationById(this.currentSessionId);
    if (!session) return;

    const elevesNonAssignes = this.dataManager.getElevesNonAssignes(this.currentSessionId, session.classeId);
    
    const container = document.getElementById('eleves-non-assignes');
    if (!container) return;

    container.innerHTML = '';

    if (elevesNonAssignes.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1 / -1;">Tous les élèves sont assignés à un groupe.</p>';
      return;
    }

    elevesNonAssignes.forEach(eleve => {
      const eleveCard = document.createElement('div');
      eleveCard.className = 'eleve-mini-card';
      eleveCard.draggable = true;
      eleveCard.dataset.eleveId = eleve.id;
      
      eleveCard.innerHTML = `
        <div class="eleve-mini-photo">
          ${eleve.photo ? 
            `<img src="${eleve.photo}" alt="${eleve.prenom} ${eleve.nom}" onerror="this.style.display='none'; this.parentElement.textContent='👤';">` : 
            '👤'
          }
        </div>
        <div class="eleve-mini-info">
          <h4>${eleve.prenom} ${eleve.nom}</h4>
        </div>
      `;
      
      container.appendChild(eleveCard);
    });

    // Ajouter les event listeners pour le drag & drop
    this.setupDragAndDrop();
  }

  setupDragAndDrop() {
    // Drag start
    document.querySelectorAll('.eleve-mini-card[draggable="true"]').forEach(card => {
      card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', e.target.dataset.eleveId);
        e.target.classList.add('dragging');
      });

      card.addEventListener('dragend', (e) => {
        e.target.classList.remove('dragging');
      });
    });

    // Drop zones
    document.querySelectorAll('.groupe-eleves').forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });

      zone.addEventListener('dragleave', (e) => {
        if (!zone.contains(e.relatedTarget)) {
          zone.classList.remove('drag-over');
        }
      });

      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        
        const eleveId = e.dataTransfer.getData('text/plain');
        const groupeId = zone.dataset.groupeId;
        
        this.addEleveToGroupe(groupeId, eleveId);
      });
    });

    // Zone des élèves non assignés
    const elevesNonAssignes = document.getElementById('eleves-non-assignes');
    if (elevesNonAssignes) {
      elevesNonAssignes.addEventListener('dragover', (e) => {
        e.preventDefault();
        elevesNonAssignes.classList.add('drag-over');
      });

      elevesNonAssignes.addEventListener('dragleave', (e) => {
        if (!elevesNonAssignes.contains(e.relatedTarget)) {
          elevesNonAssignes.classList.remove('drag-over');
        }
      });

      elevesNonAssignes.addEventListener('drop', (e) => {
        e.preventDefault();
        elevesNonAssignes.classList.remove('drag-over');
        
        const eleveId = e.dataTransfer.getData('text/plain');
        this.removeEleveFromAllGroupes(eleveId);
      });
    }
  }

  loadTraitementData() {
    this.loadTraitementSourcesSelect();
    this.loadTraitementClassesSelect();
  }

  loadTraitementSourcesSelect() {
    const type = document.getElementById('traitement-type').value;
    const sourceSelect = document.getElementById('traitement-source');
    const afficherBtn = document.getElementById('afficher-resultats-tp');

    if (!sourceSelect || !afficherBtn) return;

    sourceSelect.innerHTML = '<option value="">Sélectionner une source</option>';
    sourceSelect.disabled = true;
    afficherBtn.disabled = true;

    if (!type) {
      sourceSelect.innerHTML = '<option value="">Sélectionner d\'abord le type</option>';
      return;
    };

    let sources = [];
    if (type === 'tp') {
        sources = this.dataManager.getTPs();
    } else if (type === 'evaluation') {
        sources = this.dataManager.getEvaluations();
    }

    if (sources.length === 0) {
        sourceSelect.innerHTML = `<option value="">Aucune source de type '${type}' trouvée</option>`;
        return;
    }

    sources.forEach(source => {
        const option = document.createElement('option');
        option.value = source.id;
        option.textContent = `${source.code} - ${source.nom}`;
        sourceSelect.appendChild(option);
    });

    sourceSelect.disabled = false;

    sourceSelect.onchange = () => {
        afficherBtn.disabled = !sourceSelect.value;
    };
  }

  loadTraitementClassesSelect() {
      const classeSelect = document.getElementById('traitement-classe');
      const afficherBtn = document.getElementById('afficher-resultats-classe');

      if (!classeSelect || !afficherBtn) return;

      const classes = this.dataManager.getClasses();
      const niveaux = this.dataManager.getNiveaux();

      classeSelect.innerHTML = '<option value="">Sélectionner une classe</option>';
      afficherBtn.disabled = true;

      classes.forEach(classe => {
          const niveau = niveaux.find(n => n.id === classe.niveauId);
          const option = document.createElement('option');
          option.value = classe.id;
          option.textContent = `${classe.nom} (${niveau ? niveau.nom : 'N/A'})`;
          classeSelect.appendChild(option);
      });

      classeSelect.onchange = () => {
          afficherBtn.disabled = !classeSelect.value;
      };
  }

  afficherResultatsParSource() {
      const sourceType = document.getElementById('traitement-type').value;
      const sourceId = document.getElementById('traitement-source').value;
      const container = document.getElementById('resultats-tp-container');

      if (!sourceType || !sourceId || !container) {
          this.uiManager.showAlert('Erreur', 'Veuillez sélectionner un type et une source.');
          return;
      }

      const source = sourceType === 'tp'
          ? this.dataManager.getTPById(sourceId)
          : this.dataManager.getEvaluationById(sourceId);

      const results = this.dataManager.getResultatsBySource(sourceType, sourceId);
      container.style.display = 'block';

      if (results.length === 0) {
          container.innerHTML = `<p class="text-center text-secondary">Aucun résultat trouvé pour <strong>${source.nom}</strong>.</p>`;
          return;
      }

      const eleves = this.dataManager.getEleves();
      const competences = this.dataManager.getCompetences();

      const uniqueEleveIds = [...new Set(results.map(r => r.eleveId))];
      const uniqueCompetenceIds = [...new Set(results.map(r => r.competenceId))];

      const tableEleves = uniqueEleveIds.map(id => eleves.find(e => e.id === id)).filter(Boolean);
      const tableCompetences = uniqueCompetenceIds.map(id => competences.find(c => c.id === id)).filter(Boolean);

      const tableId = 'resultats-source-table';
      container.innerHTML = `
          <h3>Résultats pour ${source.nom}</h3>
          <div class="table-container evaluation-table-container">
               <table id="${tableId}" class="data-table evaluation-table">
                  <thead></thead>
                  <tbody></tbody>
               </table>
          </div>`;

      const table = document.getElementById(tableId);
      const thead = table.querySelector('thead');
      const tbody = table.querySelector('tbody');

      const headerRow = document.createElement('tr');
      const thEleve = document.createElement('th');
      thEleve.textContent = 'Élève';
      headerRow.appendChild(thEleve);
      tableCompetences.forEach(c => {
        const th = document.createElement('th');
        th.textContent = c.code;
        th.title = c.nom;
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);

      tableEleves.forEach(eleve => {
          const tr = document.createElement('tr');
          const tdEleve = document.createElement('td');
          tdEleve.textContent = `${eleve.prenom} ${eleve.nom}`;
          tr.appendChild(tdEleve);
          tableCompetences.forEach(competence => {
              const td = document.createElement('td');
              const result = results.find(r => r.eleveId === eleve.id && r.competenceId === competence.id);
              const niveau = result ? result.niveauAcquisition : '-';
              td.innerHTML = `<span class="niveau-badge niveau-${niveau.toLowerCase()}">${niveau}</span>`;
              tr.appendChild(td);
          });
          tbody.appendChild(tr);
      });
  }

  afficherResultatsParClasse() {
      const classeId = document.getElementById('traitement-classe').value;
      const container = document.getElementById('resultats-classe-container');

      if (!classeId || !container) {
          this.uiManager.showAlert('Erreur', 'Veuillez sélectionner une classe.');
          return;
      }

      const classe = this.dataManager.getClasseById(classeId);
      const elevesInClasse = this.dataManager.getElevesByClasse(classeId);
      const allResults = this.dataManager.getResultats();

      const eleveIds = elevesInClasse.map(e => e.id);
      const resultsForClasse = allResults.filter(r => eleveIds.includes(r.eleveId));

      container.style.display = 'block';

      if (resultsForClasse.length === 0) {
          container.innerHTML = `<p class="text-center text-secondary">Aucun résultat trouvé pour la classe <strong>${classe.nom}</strong>.</p>`;
          return;
      }

      const competences = this.dataManager.getCompetences();
      const uniqueCompetenceIds = [...new Set(resultsForClasse.map(r => r.competenceId))];
      const tableCompetences = uniqueCompetenceIds.map(id => competences.find(c => c.id === id)).filter(Boolean);

      const tableId = 'resultats-classe-table';
      container.innerHTML = `
          <h3>Résultats pour la classe ${classe.nom}</h3>
          <p class="text-secondary">Affiche le résultat le plus récent pour chaque compétence.</p>
          <div class="table-container evaluation-table-container">
               <table id="${tableId}" class="data-table evaluation-table">
                  <thead></thead>
                  <tbody></tbody>
               </table>
          </div>`;

      const table = document.getElementById(tableId);
      const thead = table.querySelector('thead');
      const tbody = table.querySelector('tbody');

      const headerRow = document.createElement('tr');
      const thEleve = document.createElement('th');
      thEleve.textContent = 'Élève';
      headerRow.appendChild(thEleve);
      tableCompetences.forEach(c => {
        const th = document.createElement('th');
        th.textContent = c.code;
        th.title = c.nom;
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);

      elevesInClasse.forEach(eleve => {
          const tr = document.createElement('tr');
          const tdEleve = document.createElement('td');
          tdEleve.textContent = `${eleve.prenom} ${eleve.nom}`;
          tr.appendChild(tdEleve);

          tableCompetences.forEach(competence => {
              const td = document.createElement('td');

              const studentResultsForCompetence = resultsForClasse
                  .filter(r => r.eleveId === eleve.id && r.competenceId === competence.id)
                  .sort((a, b) => new Date(b.dateEvaluation || b.dateCreation) - new Date(a.dateEvaluation || a.dateCreation));

              const mostRecentResult = studentResultsForCompetence[0];
              const niveau = mostRecentResult ? mostRecentResult.niveauAcquisition : '-';
              td.innerHTML = `<span class="niveau-badge niveau-${niveau.toLowerCase()}">${niveau}</span>`;
              tr.appendChild(td);
          });
          tbody.appendChild(tr);
      });
  }

  addEleveToGroupe(groupeId, eleveId) {
    // Retirer l'élève de tous les autres groupes d'abord
    this.dataManager.removeEleveFromAllGroupes(this.currentSessionId, eleveId);
    
    // Ajouter l'élève au nouveau groupe
    if (this.dataManager.addEleveToGroupe(groupeId, eleveId)) {
      this.loadGroupesData();
      this.loadElevesNonAssignes();
      this.uiManager.showMessage('Élève ajouté au groupe', 'success');
    } else {
      this.uiManager.showMessage('Erreur lors de l\'ajout de l\'élève', 'error');
    }
  }

  removeEleveFromGroupe(groupeId, eleveId) {
    if (this.dataManager.removeEleveFromGroupe(groupeId, eleveId)) {
      this.loadGroupesData();
      this.loadElevesNonAssignes();
      this.uiManager.showMessage('Élève retiré du groupe', 'success');
    } else {
      this.uiManager.showMessage('Erreur lors du retrait de l\'élève', 'error');
    }
  }

  removeEleveFromAllGroupes(eleveId) {
    this.dataManager.removeEleveFromAllGroupes(this.currentSessionId, eleveId);
    this.loadGroupesData();
    this.loadElevesNonAssignes();
    this.uiManager.showMessage('Élève retiré de tous les groupes', 'success');
  }

  deleteGroupe(groupeId) {
    const groupe = this.dataManager.getGroupeEvaluationById(groupeId);
    if (!groupe) return;

    this.uiManager.showConfirmation(
      'Supprimer le groupe',
      `Êtes-vous sûr de vouloir supprimer le groupe "${groupe.nom}" ?\n\nLes élèves seront remis dans la liste des non-assignés.`,
      () => {
        if (this.dataManager.deleteGroupeEvaluation(groupeId)) {
          this.loadGroupesData();
          this.loadElevesNonAssignes();
          this.uiManager.showMessage('Groupe supprimé avec succès', 'success');
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression du groupe', 'error');
        }
      }
    );
  }

  evaluerSession(sessionId) {
    this.currentSessionId = sessionId;
    const session = this.dataManager.getSessionEvaluationById(sessionId);
    
    if (!session) {
      this.uiManager.showAlert('Erreur', 'Session non trouvée');
      return;
    }

    const groupes = this.dataManager.getGroupesBySession(sessionId);
    if (groupes.length === 0) {
      this.uiManager.showAlert('Erreur', 'Aucun groupe configuré pour cette session. Veuillez d\'abord configurer les groupes.');
      return;
    }

    const classe = this.dataManager.getClasseById(session.classeId);
    const niveau = classe ? this.dataManager.getNiveauById(classe.niveauId) : null;
    
    // Mettre à jour le titre
    const titre = document.getElementById('tableau-evaluation-titre');
    if (titre) {
      titre.textContent = `📊 Tableau d'évaluation - ${session.nom}`;
    }
    
    // Afficher les informations de la session
    this.loadEvaluationSessionInfo(session, classe, niveau);
    
    // Charger le tableau d'évaluation
    this.loadTableauEvaluation();
    
    this.uiManager.showPage('tableau-evaluation');
  }

  loadEvaluationSessionInfo(session, classe, niveau) {
    const container = document.getElementById('evaluation-session-info');
    if (!container) return;

    let source;
    if (session.typeSource === 'tp') {
      source = this.dataManager.getTPById(session.sourceId);
    } else {
      source = this.dataManager.getEvaluationById(session.sourceId);
    }

    const groupes = this.dataManager.getGroupesBySession(session.id);

    container.innerHTML = `
      <div class="info-grid">
        <div class="info-item">
          <label>Session</label>
          <span>${session.nom}</span>
        </div>
        <div class="info-item">
          <label>Type</label>
          <span>${session.typeSource === 'tp' ? 'TP' : 'Évaluation'}</span>
        </div>
        <div class="info-item">
          <label>Source</label>
          <span>${source ? `${source.code} - ${source.nom}` : 'Source supprimée'}</span>
        </div>
        <div class="info-item">
          <label>Classe</label>
          <span>${classe ? classe.nom : 'Classe supprimée'} (${niveau ? niveau.nom : 'Niveau supprimé'})</span>
        </div>
        <div class="info-item">
          <label>Groupes</label>
          <span>${groupes.length} groupe(s)</span>
        </div>
        <div class="info-item">
          <label>Date</label>
          <span>${session.dateEvaluation ? this.utils.formatDate(session.dateEvaluation) : 'Non définie'}</span>
        </div>
      </div>
    `;
  }

  loadTableauEvaluation() {
    const session = this.dataManager.getSessionEvaluationById(this.currentSessionId);
    if (!session) return;

    let source;
    if (session.typeSource === 'tp') {
      source = this.dataManager.getTPById(session.sourceId);
    } else {
      source = this.dataManager.getEvaluationById(session.sourceId);
    }

    if (!source || !source.competences || source.competences.length === 0) {
      const container = document.getElementById('tableau-evaluation-container');
      if (container) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Aucune compétence définie pour cette source.</p>';
      }
      return;
    }

    const competences = source.competences.map(compId => {
      return this.dataManager.getCompetenceById(compId);
    }).filter(comp => comp);

    const groupes = this.dataManager.getGroupesBySession(this.currentSessionId);
    const eleves = this.dataManager.getEleves();
    const sessionResults = this.dataManager.getResultats().filter(r => r.sessionId === this.currentSessionId);

    const container = document.getElementById('tableau-evaluation-container');
    if (!container) return;

    // Créer le tableau
    const table = document.createElement('table');
    table.className = 'evaluation-table';

    // En-tête
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    // Colonne groupe
    const groupeHeader = document.createElement('th');
    groupeHeader.className = 'groupe-header';
    groupeHeader.textContent = 'Groupe';
    headerRow.appendChild(groupeHeader);

    // Colonnes compétences
    competences.forEach(competence => {
      const compHeader = document.createElement('th');
      compHeader.className = 'competence-header';
      compHeader.textContent = `${competence.code} - ${competence.nom}`;
      compHeader.title = competence.description || competence.nom;
      headerRow.appendChild(compHeader);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Corps du tableau
    const tbody = document.createElement('tbody');

    groupes.forEach(groupe => {
      const row = document.createElement('tr');
      
      // Cellule groupe
      const groupeCell = document.createElement('td');
      groupeCell.className = 'groupe-cell';
      
      const groupeEleves = groupe.eleves.map(eleveId => {
        return eleves.find(e => e.id === eleveId);
      }).filter(eleve => eleve);

      groupeCell.innerHTML = `
        <strong>${groupe.nom}</strong><br>
        <small>${groupeEleves.map(e => `${e.prenom} ${e.nom}`).join(', ')}</small>
      `;
      row.appendChild(groupeCell);

      // Cellules compétences
      competences.forEach(competence => {
        const compCell = document.createElement('td');
        
        const select = document.createElement('select');
        select.className = 'evaluation-select';
        select.dataset.groupeId = groupe.id;
        select.dataset.competenceId = competence.id;
        
        // Options de niveau
        const options = [
          { value: '', text: '-' },
          { value: 'NA', text: 'NA' },
          { value: 'EVA', text: 'EVA' },
          { value: 'A', text: 'A' },
          { value: 'AE', text: 'AE' }
        ];

        options.forEach(option => {
          const optionElement = document.createElement('option');
          optionElement.value = option.value;
          optionElement.textContent = option.text;
          select.appendChild(optionElement);
        });

        // Charger la valeur existante
        if (groupe.eleves.length > 0) {
            const firstEleveId = groupe.eleves[0];
            const resultat = sessionResults.find(r => r.eleveId === firstEleveId && r.competenceId === competence.id);
            if (resultat) {
              select.value = resultat.niveauAcquisition;
            }
        }

        // Event listener pour sauvegarder automatiquement
        select.addEventListener('change', (e) => {
          this.saveResultatEvaluation(groupe.id, competence.id, e.target.value);
        });

        compCell.appendChild(select);
        row.appendChild(compCell);
      });

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.innerHTML = '';
    container.appendChild(table);
  }

  saveResultatEvaluation(groupeId, competenceId, niveau) {
    const groupe = this.dataManager.getGroupeEvaluationById(groupeId);
    const session = this.dataManager.getSessionEvaluationById(this.currentSessionId);

    if (!groupe || !session) {
      console.error("Impossible de sauvegarder le résultat : groupe ou session introuvable.");
      this.uiManager.showMessage("Erreur de sauvegarde", "error");
      return;
    }

    const allResults = this.dataManager.getResultats();
    let success = true;

    for (const eleveId of groupe.eleves) {
      const existingResult = allResults.find(r =>
        r.sessionId === this.currentSessionId &&
        r.competenceId === competenceId &&
        r.eleveId === eleveId
      );

      if (niveau) { // Create or update
        if (existingResult) {
          if (!this.dataManager.updateResultat(existingResult.id, { niveauAcquisition: niveau })) {
            success = false;
          }
        } else {
          const resultatData = {
            eleveId: eleveId,
            competenceId: competenceId,
            sessionId: this.currentSessionId,
            sourceId: session.sourceId,
            sourceType: session.typeSource,
            classeId: session.classeId,
            niveauAcquisition: niveau,
            dateEvaluation: session.dateEvaluation || new Date().toISOString()
          };
          if (!this.dataManager.createResultat(resultatData)) {
            success = false;
          }
        }
      } else { // Delete if niveau is empty
        if (existingResult) {
          if (!this.dataManager.deleteResultat(existingResult.id)) {
            success = false;
          }
        }
      }
    }

    if (success) {
      // Feedback visuel discret
      const select = document.querySelector(`select[data-groupe-id="${groupeId}"][data-competence-id="${competenceId}"]`);
      if (select) {
        select.style.backgroundColor = '#dcfce7';
        setTimeout(() => {
          select.style.backgroundColor = '';
        }, 500);
      }
    } else {
        this.uiManager.showMessage("Une erreur est survenue lors de la sauvegarde.", "error");
    }
  }

  sauvegarderEvaluation() {
    this.uiManager.showMessage('Évaluation sauvegardée automatiquement', 'success');
  }

  deleteSessionEvaluation(sessionId) {
    const session = this.dataManager.getSessionEvaluationById(sessionId);
    if (!session) return;

    this.uiManager.showConfirmation(
      'Supprimer la session',
      `Êtes-vous sûr de vouloir supprimer la session "${session.nom}" ?\n\nCette action supprimera également tous les groupes et résultats associés.\n\nCette action est irréversible.`,
      () => {
        if (this.dataManager.deleteSessionEvaluation(sessionId)) {
          this.loadSessionsEvaluationData();
          this.uiManager.showMessage('Session supprimée avec succès', 'success');
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression de la session', 'error');
        }
      }
    );
  }

  loadNiveauxSelect(selectId = 'niveau-classe') {
    const select = document.getElementById(selectId);
    if (!select) return;

    const niveaux = this.dataManager.getNiveaux();
    select.innerHTML = '<option value="">Sélectionner un niveau</option>';
    
    niveaux.forEach(niveau => {
      const option = document.createElement('option');
      option.value = niveau.id;
      option.textContent = niveau.nom;
      select.appendChild(option);
    });
  }

  loadSelectClasseElevesData() {
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classesWithDetails = classes.map(classe => {
      const niveau = niveaux.find(n => n.id === classe.niveauId);
      const eleves = this.dataManager.getElevesByClasse(classe.id);
      
      return {
        ...classe,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        nbEleves: eleves.length
      };
    });

    this.uiManager.updateTable('select-classe-eleves-table', classesWithDetails, [
      'nom',
      'niveauNom',
      'nbEleves'
    ], [
      { label: 'Gérer les élèves', class: 'btn-edit', dataset: 'manageEleves' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-manage-eleves]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.manageEleves;
        this.manageClasseEleves(id);
      });
    });
  }

  manageClasseEleves(classeId) {
    this.currentClasseId = classeId;
    const classe = this.dataManager.getClasseById(classeId);
    const niveau = this.dataManager.getNiveauById(classe.niveauId);
    
    // Mettre à jour le titre
    const titre = document.getElementById('gestion-eleves-titre');
    if (titre) {
      titre.textContent = `👥 Gestion des élèves - ${classe.nom} (${niveau ? niveau.nom : 'Niveau supprimé'})`;
    }
    
    this.uiManager.showPage('gestion-eleves-classe');
    this.loadElevesData();
  }

  loadElevesData() {
    if (!this.currentClasseId) return;

    const eleves = this.dataManager.getElevesByClasse(this.currentClasseId);
    
    // Mettre à jour le compteur
    const countElement = document.getElementById('eleves-total');
    if (countElement) {
      countElement.textContent = `${eleves.length} élève(s)`;
    }

    // Afficher les élèves dans la grille
    const container = document.getElementById('eleves-grid');
    if (!container) return;

    container.innerHTML = '';

    if (eleves.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1 / -1;">Aucun élève dans cette classe.</p>';
      return;
    }

    eleves.forEach(eleve => {
      const eleveCard = document.createElement('div');
      eleveCard.className = 'eleve-card';
      
      const photoHtml = eleve.photo 
        ? `<img src="${eleve.photo}" alt="Photo de ${eleve.prenom} ${eleve.nom}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
        : '';
      
      const placeholderHtml = !eleve.photo || photoHtml.includes('onerror')
        ? `<div class="photo-placeholder" ${eleve.photo ? 'style="display: none;"' : ''}>👤</div>`
        : '';

      eleveCard.innerHTML = `
        <div class="eleve-photo">
          ${photoHtml}
          ${placeholderHtml}
        </div>
        <div class="eleve-info">
          <h3>${eleve.prenom} ${eleve.nom}</h3>
          ${eleve.dateNaissance ? `<p><strong>Né(e) le:</strong> ${this.utils.formatDate(eleve.dateNaissance)}</p>` : ''}
          ${eleve.email ? `<p><strong>Email:</strong> ${eleve.email}</p>` : ''}
          ${eleve.telephone ? `<p><strong>Téléphone:</strong> ${eleve.telephone}</p>` : ''}
          ${eleve.adresse ? `<p><strong>Adresse:</strong> ${eleve.adresse}</p>` : ''}
        </div>
        <div class="eleve-actions">
          <button class="btn-table btn-edit" data-edit-eleve="${eleve.id}">Modifier</button>
          <button class="btn-table btn-delete" data-delete-eleve="${eleve.id}">Supprimer</button>
        </div>
      `;
      
      container.appendChild(eleveCard);
    });

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-eleve]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editEleve;
        this.editEleve(id);
      });
    });

    document.querySelectorAll('[data-delete-eleve]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteEleve;
        this.deleteEleve(id);
      });
    });
  }

  loadNiveauxData() {
    const niveaux = this.dataManager.getNiveaux();
    
    this.uiManager.updateTable('niveaux-table', niveaux, [
      'nom',
      'description',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editNiveau' },
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteNiveau' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-niveau]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editNiveau;
        this.editNiveau(id);
      });
    });

    document.querySelectorAll('[data-delete-niveau]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteNiveau;
        this.deleteNiveau(id);
      });
    });
  }

  loadClassesData() {
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classesWithNiveau = classes.map(classe => {
      const niveau = niveaux.find(n => n.id === classe.niveauId);
      return {
        ...classe,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé'
      };
    });

    this.uiManager.updateTable('classes-table', classesWithNiveau, [
      'nom',
      'niveauNom',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editClasse' },
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteClasse' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-classe]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editClasse;
        this.editClasse(id);
      });
    });

    document.querySelectorAll('[data-delete-classe]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteClasse;
        this.deleteClasse(id);
      });
    });
  }

  loadCompetencesData() {
    const competences = this.dataManager.getCompetences();
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];
    
    const container = document.getElementById('competences-overview');
    if (!container) return;

    container.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = competences.filter(c => c.categorie === categorie);
      
      if (competencesCategorie.length > 0) {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        
        categoryCard.innerHTML = `
          <div class="category-header">
            <h3>${categorie}</h3>
            <span class="category-count">${competencesCategorie.length}</span>
          </div>
          <div class="category-competences">
            ${competencesCategorie.map(comp => `
              <div class="competence-item">
                <strong>${comp.code}</strong> - ${comp.nom}
                ${comp.description ? `<br><small>${comp.description}</small>` : ''}
                <div class="competence-actions">
                  <button class="btn-table btn-edit" data-edit-competence="${comp.id}">Modifier</button>
                  <button class="btn-table btn-delete" data-delete-competence="${comp.id}">Supprimer</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
        
        container.appendChild(categoryCard);
      }
    });

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-competence]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editCompetence;
        this.editCompetence(id);
      });
    });

    document.querySelectorAll('[data-delete-competence]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteCompetence;
        this.deleteCompetence(id);
      });
    });
  }

  loadCompetencesForTP() {
    const competences = this.dataManager.getCompetences();
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];
    
    const container = document.getElementById('competences-tp-list');
    if (!container) return;

    container.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = competences.filter(c => c.categorie === categorie);
      
      if (competencesCategorie.length > 0) {
        const section = document.createElement('div');
        section.className = 'competence-category-section';
        
        const title = document.createElement('h4');
        title.textContent = categorie;
        title.style.color = 'var(--primary-color)';
        title.style.marginBottom = 'var(--spacing-sm)';
        section.appendChild(title);

        competencesCategorie.forEach(competence => {
          const container_checkbox = document.createElement('div');
          container_checkbox.className = 'checkbox-container';
          
          const label = document.createElement('label');
          label.className = 'checkbox-label';
          
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.value = competence.id;
          checkbox.name = 'competences';
          
          const codeSpan = document.createElement('span');
          codeSpan.className = 'competence-code';
          codeSpan.textContent = competence.code;
          
          const nomSpan = document.createElement('span');
          nomSpan.className = 'competence-nom';
          nomSpan.textContent = competence.nom;
          
          if (competence.description) {
            const descSpan = document.createElement('span');
            descSpan.className = 'competence-description';
            descSpan.textContent = competence.description;
            nomSpan.appendChild(descSpan);
          }
          
          label.appendChild(checkbox);
          label.appendChild(codeSpan);
          label.appendChild(nomSpan);
          container_checkbox.appendChild(label);
          section.appendChild(container_checkbox);
        });
        
        container.appendChild(section);
      }
    });
  }

  loadCompetencesForEvaluation() {
    const competences = this.dataManager.getCompetences();
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];
    
    const container = document.getElementById('competences-evaluation-list');
    if (!container) return;

    container.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = competences.filter(c => c.categorie === categorie);
      
      if (competencesCategorie.length > 0) {
        const section = document.createElement('div');
        section.className = 'competence-category-section';
        
        const title = document.createElement('h4');
        title.textContent = categorie;
        title.style.color = 'var(--primary-color)';
        title.style.marginBottom = 'var(--spacing-sm)';
        section.appendChild(title);

        competencesCategorie.forEach(competence => {
          const container_checkbox = document.createElement('div');
          container_checkbox.className = 'checkbox-container';
          
          const label = document.createElement('label');
          label.className = 'checkbox-label';
          
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.value = competence.id;
          checkbox.name = 'competences';
          
          const codeSpan = document.createElement('span');
          codeSpan.className = 'competence-code';
          codeSpan.textContent = competence.code;
          
          const nomSpan = document.createElement('span');
          nomSpan.className = 'competence-nom';
          nomSpan.textContent = competence.nom;
          
          if (competence.description) {
            const descSpan = document.createElement('span');
            descSpan.className = 'competence-description';
            descSpan.textContent = competence.description;
            nomSpan.appendChild(descSpan);
          }
          
          label.appendChild(checkbox);
          label.appendChild(codeSpan);
          label.appendChild(nomSpan);
          container_checkbox.appendChild(label);
          section.appendChild(container_checkbox);
        });
        
        container.appendChild(section);
      }
    });
  }

  loadTPData() {
    const tps = this.dataManager.getTPs();
    const niveaux = this.dataManager.getNiveaux();
    const competences = this.dataManager.getCompetences();
    
    const tpsWithDetails = tps.map(tp => {
      const niveau = niveaux.find(n => n.id === tp.niveauId);
      const tpCompetences = (tp.competences || []).map(compId => {
        const comp = competences.find(c => c.id === compId);
        return comp ? comp.code : '';
      }).filter(code => code).join(', ');

      return {
        ...tp,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        competencesText: tpCompetences || 'Aucune'
      };
    });

    this.uiManager.updateTable('tp-table', tpsWithDetails, [
      'code',
      'nom',
      'niveauNom',
      'competencesText'
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editTp' },
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteTp' }
    ]);
  }

  loadEvaluationsData() {
    const evaluations = this.dataManager.getEvaluations();
    const niveaux = this.dataManager.getNiveaux();
    const competences = this.dataManager.getCompetences();
    
    const evaluationsWithDetails = evaluations.map(evaluation => {
      const niveau = niveaux.find(n => n.id === evaluation.niveauId);
      const evalCompetences = (evaluation.competences || []).map(compId => {
        const comp = competences.find(c => c.id === compId);
        return comp ? comp.code : '';
      }).filter(code => code).join(', ');

      return {
        ...evaluation,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        competencesText: evalCompetences || 'Aucune'
      };
    });

    this.uiManager.updateTable('evaluation-table', evaluationsWithDetails, [
      'code',
      'nom',
      'niveauNom',
      'competencesText'
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editEvaluation' },
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteEvaluation' }
    ]);
  }

  loadModifierClassesData() {
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classesWithNiveau = classes.map(classe => {
      const niveau = niveaux.find(n => n.id === classe.niveauId);
      return {
        ...classe,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé'
      };
    });

    this.uiManager.updateTable('modifier-classes-table', classesWithNiveau, [
      'nom',
      'niveauNom',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editClasse' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-classe]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editClasse;
        this.editClasse(id);
      });
    });
  }

  loadSupprimerClassesData() {
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classesWithDetails = classes.map(classe => {
      const niveau = niveaux.find(n => n.id === classe.niveauId);
      const eleves = this.dataManager.getElevesByClasse(classe.id);
      
      return {
        ...classe,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        nbEleves: eleves.length
      };
    });

    this.uiManager.updateTable('supprimer-classes-table', classesWithDetails, [
      'nom',
      'niveauNom',
      'nbEleves',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteClasse' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-delete-classe]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteClasse;
        this.deleteClasse(id);
      });
    });
  }

  loadAfficherClassesData() {
    const classes = this.dataManager.getClasses();
    const niveaux = this.dataManager.getNiveaux();
    
    const classesWithDetails = classes.map(classe => {
      const niveau = niveaux.find(n => n.id === classe.niveauId);
      const eleves = this.dataManager.getElevesByClasse(classe.id);
      
      return {
        ...classe,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        nbEleves: eleves.length
      };
    });

    this.uiManager.updateTable('afficher-classes-table', classesWithDetails, [
      'nom',
      'niveauNom',
      'nbEleves',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Voir détails', class: 'btn-edit', dataset: 'viewClasse' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-view-classe]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.viewClasse;
        this.viewClasseDetails(id);
      });
    });
  }

  // Nouvelles méthodes pour les niveaux
  loadModifierNiveauxData() {
    const niveaux = this.dataManager.getNiveaux();
    
    this.uiManager.updateTable('modifier-niveaux-table', niveaux, [
      'nom',
      'description',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Modifier', class: 'btn-edit', dataset: 'editNiveau' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-edit-niveau]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.editNiveau;
        this.editNiveau(id);
      });
    });
  }

  loadSupprimerNiveauxData() {
    const niveaux = this.dataManager.getNiveaux();
    
    const niveauxWithDetails = niveaux.map(niveau => {
      const classes = this.dataManager.getClassesByNiveau(niveau.id);
      
      return {
        ...niveau,
        nbClasses: classes.length
      };
    });

    this.uiManager.updateTable('supprimer-niveaux-table', niveauxWithDetails, [
      'nom',
      'description',
      'nbClasses',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Supprimer', class: 'btn-delete', dataset: 'deleteNiveau' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-delete-niveau]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.deleteNiveau;
        this.deleteNiveau(id);
      });
    });
  }

  loadAfficherNiveauxData() {
    const niveaux = this.dataManager.getNiveaux();
    
    const niveauxWithDetails = niveaux.map(niveau => {
      const classes = this.dataManager.getClassesByNiveau(niveau.id);
      
      return {
        ...niveau,
        nbClasses: classes.length
      };
    });

    this.uiManager.updateTable('afficher-niveaux-table', niveauxWithDetails, [
      'nom',
      'description',
      'nbClasses',
      { key: 'dateCreation', render: (item) => this.utils.formatDate(item.dateCreation) }
    ], [
      { label: 'Voir détails', class: 'btn-edit', dataset: 'viewNiveau' }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll('[data-view-niveau]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.viewNiveau;
        this.viewNiveauDetails(id);
      });
    });
  }

  // Nouvelles méthodes pour les compétences
  loadModifierCompetencesData() {
    this.loadCompetencesOverview('modifier-competences-overview', 'editCompetence');
  }

  loadSupprimerCompetencesData() {
    this.loadCompetencesOverview('supprimer-competences-overview', 'deleteCompetence');
  }

  loadAfficherCompetencesData() {
    this.loadCompetencesOverview('afficher-competences-overview', 'viewCompetence');
  }

  loadCompetencesOverview(containerId, actionDataset) {
    const competences = this.dataManager.getCompetences();
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];
    
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = competences.filter(c => c.categorie === categorie);
      
      if (competencesCategorie.length > 0) {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        
        const actionLabel = actionDataset === 'editCompetence' ? 'Modifier' : 
                           actionDataset === 'deleteCompetence' ? 'Supprimer' : 'Voir détails';
        const actionClass = actionDataset === 'editCompetence' ? 'btn-edit' : 
                           actionDataset === 'deleteCompetence' ? 'btn-delete' : 'btn-edit';
        
        categoryCard.innerHTML = `
          <div class="category-header">
            <h3>${categorie}</h3>
            <span class="category-count">${competencesCategorie.length}</span>
          </div>
          <div class="category-competences">
            ${competencesCategorie.map(comp => `
              <div class="competence-item">
                <strong>${comp.code}</strong> - ${comp.nom}
                ${comp.description ? `<br><small>${comp.description}</small>` : ''}
                <div class="competence-actions">
                  <button class="btn-table ${actionClass}" data-${actionDataset.toLowerCase().replace('competence', '-competence')}="${comp.id}">${actionLabel}</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
        
        container.appendChild(categoryCard);
      }
    });

    // Event listeners pour les actions
    document.querySelectorAll(`[data-${actionDataset.toLowerCase().replace('competence', '-competence')}]`).forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset[actionDataset.toLowerCase().replace('competence', 'Competence')];
        if (actionDataset === 'editCompetence') {
          this.editCompetence(id);
        } else if (actionDataset === 'deleteCompetence') {
          this.deleteCompetence(id);
        } else if (actionDataset === 'viewCompetence') {
          this.viewCompetenceDetails(id);
        }
      });
    });
  }

  // Nouvelles méthodes pour les TP
  loadModifierTPData() {
    this.loadTPTable('modifier-tp-table', 'editTp');
  }

  loadSupprimerTPData() {
    this.loadTPTable('supprimer-tp-table', 'deleteTp');
  }

  loadAfficherTPData() {
    this.loadTPTable('afficher-tp-table', 'viewTp');
  }

  loadTPTable(tableId, actionDataset) {
    const tps = this.dataManager.getTPs();
    const niveaux = this.dataManager.getNiveaux();
    const competences = this.dataManager.getCompetences();
    
    const tpsWithDetails = tps.map(tp => {
      const niveau = niveaux.find(n => n.id === tp.niveauId);
      const tpCompetences = (tp.competences || []).map(compId => {
        const comp = competences.find(c => c.id === compId);
        return comp ? comp.code : '';
      }).filter(code => code).join(', ');

      return {
        ...tp,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        competencesText: tpCompetences || 'Aucune'
      };
    });

    const actionLabel = actionDataset === 'editTp' ? 'Modifier' : 
                       actionDataset === 'deleteTp' ? 'Supprimer' : 'Voir détails';
    const actionClass = actionDataset === 'editTp' ? 'btn-edit' : 
                       actionDataset === 'deleteTp' ? 'btn-delete' : 'btn-edit';

    this.uiManager.updateTable(tableId, tpsWithDetails, [
      'code',
      'nom',
      'niveauNom',
      'competencesText'
    ], [
      { label: actionLabel, class: actionClass, dataset: actionDataset }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll(`[data-${actionDataset.toLowerCase().replace('tp', '-tp')}]`).forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset[actionDataset];
        if (actionDataset === 'editTp') {
          this.editTP(id);
        } else if (actionDataset === 'deleteTp') {
          this.deleteTP(id);
        } else if (actionDataset === 'viewTp') {
          this.viewTPDetails(id);
        }
      });
    });
  }

  // Nouvelles méthodes pour les évaluations
  loadModifierEvaluationsData() {
    this.loadEvaluationTable('modifier-evaluation-table', 'editEvaluation');
  }

  loadSupprimerEvaluationsData() {
    this.loadEvaluationTable('supprimer-evaluation-table', 'deleteEvaluation');
  }

  loadAfficherEvaluationsData() {
    this.loadEvaluationTable('afficher-evaluation-table', 'viewEvaluation');
  }

  loadEvaluationTable(tableId, actionDataset) {
    const evaluations = this.dataManager.getEvaluations();
    const niveaux = this.dataManager.getNiveaux();
    const competences = this.dataManager.getCompetences();
    
    const evaluationsWithDetails = evaluations.map(evaluation => {
      const niveau = niveaux.find(n => n.id === evaluation.niveauId);
      const evalCompetences = (evaluation.competences || []).map(compId => {
        const comp = competences.find(c => c.id === compId);
        return comp ? comp.code : '';
      }).filter(code => code).join(', ');

      return {
        ...evaluation,
        niveauNom: niveau ? niveau.nom : 'Niveau supprimé',
        competencesText: evalCompetences || 'Aucune'
      };
    });

    const actionLabel = actionDataset === 'editEvaluation' ? 'Modifier' : 
                       actionDataset === 'deleteEvaluation' ? 'Supprimer' : 'Voir détails';
    const actionClass = actionDataset === 'editEvaluation' ? 'btn-edit' : 
                       actionDataset === 'deleteEvaluation' ? 'btn-delete' : 'btn-edit';

    this.uiManager.updateTable(tableId, evaluationsWithDetails, [
      'code',
      'nom',
      'niveauNom',
      'competencesText'
    ], [
      { label: actionLabel, class: actionClass, dataset: actionDataset }
    ]);

    // Event listeners pour les actions
    document.querySelectorAll(`[data-${actionDataset.toLowerCase().replace('evaluation', '-evaluation')}]`).forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset[actionDataset];
        if (actionDataset === 'editEvaluation') {
          this.editEvaluation(id);
        } else if (actionDataset === 'deleteEvaluation') {
          this.deleteEvaluation(id);
        } else if (actionDataset === 'viewEvaluation') {
          this.viewEvaluationDetails(id);
        }
      });
    });
  }

  // Form handlers
  handleCreateNiveau(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const description = formData.get('description').trim();

    if (!nom) {
      this.uiManager.showAlert('Erreur', 'Le nom du niveau est requis.');
      return;
    }

    if (this.dataManager.niveauExists(nom)) {
      this.uiManager.showAlert('Erreur', 'Un niveau avec ce nom existe déjà.');
      return;
    }

    if (this.dataManager.createNiveau(nom, description)) {
      this.uiManager.showMessage('Niveau créé avec succès', 'success');
      this.uiManager.clearForm('niveau-form');
      this.loadNiveauxData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création du niveau', 'error');
    }
  }

  handleCreateClasse(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveau');

    if (!nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le nom de la classe et le niveau sont requis.');
      return;
    }

    if (this.dataManager.classeExists(nom, niveauId)) {
      this.uiManager.showAlert('Erreur', 'Une classe avec ce nom existe déjà pour ce niveau.');
      return;
    }

    if (this.dataManager.createClasse(nom, niveauId)) {
      this.uiManager.showMessage('Classe créée avec succès', 'success');
      this.uiManager.clearForm('classe-form');
      this.loadClassesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création de la classe', 'error');
    }
  }

  handleCreateCompetence(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const categorie = formData.get('categorie');
    const description = formData.get('description').trim();

    if (!code || !nom || !categorie) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et la catégorie sont requis.');
      return;
    }

    if (this.dataManager.competenceExists(code)) {
      this.uiManager.showAlert('Erreur', 'Une compétence avec ce code existe déjà.');
      return;
    }

    const competenceData = { code, nom, categorie, description };

    if (this.dataManager.createCompetence(competenceData)) {
      this.uiManager.showMessage('Compétence créée avec succès', 'success');
      this.uiManager.clearForm('competence-form');
      this.loadCompetencesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création de la compétence', 'error');
    }
  }

  handleCreateTP(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveauId');
    const description = formData.get('description').trim();
    
    // Récupérer les compétences sélectionnées
    const competencesCheckboxes = document.querySelectorAll('#competences-tp-list input[name="competences"]:checked');
    const competences = Array.from(competencesCheckboxes).map(cb => cb.value);

    if (!code || !nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et le niveau sont requis.');
      return;
    }

    if (this.dataManager.tpExists(code)) {
      this.uiManager.showAlert('Erreur', 'Un TP avec ce code existe déjà.');
      return;
    }

    const tpData = { code, nom, niveauId, description, competences };

    if (this.dataManager.createTP(tpData)) {
      this.uiManager.showMessage('TP créé avec succès', 'success');
      this.uiManager.clearForm('tp-form');
      this.loadCompetencesForTP();
      this.loadTPData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création du TP', 'error');
    }
  }

  handleCreateEvaluation(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveauId');
    const description = formData.get('description').trim();
    
    // Récupérer les compétences sélectionnées
    const competencesCheckboxes = document.querySelectorAll('#competences-evaluation-list input[name="competences"]:checked');
    const competences = Array.from(competencesCheckboxes).map(cb => cb.value);

    if (!code || !nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et le niveau sont requis.');
      return;
    }

    if (this.dataManager.evaluationExists(code)) {
      this.uiManager.showAlert('Erreur', 'Une évaluation avec ce code existe déjà.');
      return;
    }

    const evaluationData = { code, nom, niveauId, description, competences };

    if (this.dataManager.createEvaluation(evaluationData)) {
      this.uiManager.showMessage('Évaluation créée avec succès', 'success');
      this.uiManager.clearForm('evaluation-form');
      this.loadCompetencesForEvaluation();
      this.loadEvaluationsData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création de l\'évaluation', 'error');
    }
  }

  handleCreateEleve(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const prenom = formData.get('prenom').trim();
    const dateNaissance = formData.get('dateNaissance');
    const email = formData.get('email').trim();
    const telephone = formData.get('telephone').trim();
    const adresse = formData.get('adresse').trim();
    const photo = formData.get('photo').trim();

    if (!nom || !prenom) {
      this.uiManager.showAlert('Erreur', 'Le nom et le prénom sont requis.');
      return;
    }

    if (!this.currentClasseId) {
      this.uiManager.showAlert('Erreur', 'Aucune classe sélectionnée.');
      return;
    }

    if (this.dataManager.eleveExists(nom, prenom, this.currentClasseId)) {
      this.uiManager.showAlert('Erreur', 'Un élève avec ce nom et prénom existe déjà dans cette classe.');
      return;
    }

    const eleveData = {
      nom,
      prenom,
      classeId: this.currentClasseId,
      dateNaissance,
      email,
      telephone,
      adresse,
      photo
    };

    if (this.dataManager.createEleve(eleveData)) {
      this.uiManager.showMessage('Élève ajouté avec succès', 'success');
      this.uiManager.clearForm('eleve-form');
      this.loadElevesData();
    } else {
      this.uiManager.showMessage('Erreur lors de l\'ajout de l\'élève', 'error');
    }
  }

  handleCreateSessionEvaluation(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const typeSource = formData.get('typeSource');
    const sourceId = formData.get('sourceId');
    const classeId = formData.get('classeId');
    const dateEvaluation = formData.get('dateEvaluation');
    const description = formData.get('description').trim();

    if (!nom || !typeSource || !sourceId || !classeId) {
      this.uiManager.showAlert('Erreur', 'Tous les champs obligatoires doivent être remplis.');
      return;
    }

    const sessionData = {
      nom,
      typeSource,
      sourceId,
      classeId,
      dateEvaluation,
      description
    };

    if (this.dataManager.createSessionEvaluation(sessionData)) {
      this.uiManager.showMessage('Session d\'évaluation créée avec succès', 'success');
      this.uiManager.clearForm('session-evaluation-form');
      this.loadFormSessionEvaluation();
      this.uiManager.showPage('gerer-sessions-evaluation');
      this.loadSessionsEvaluationData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création de la session', 'error');
    }
  }

  handleCreateGroupe(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const description = formData.get('description').trim();

    if (!nom) {
      this.uiManager.showAlert('Erreur', 'Le nom du groupe est requis.');
      return;
    }

    if (!this.currentSessionId) {
      this.uiManager.showAlert('Erreur', 'Aucune session sélectionnée.');
      return;
    }

    const groupeData = {
      nom,
      description,
      sessionId: this.currentSessionId,
      eleves: []
    };

    if (this.dataManager.createGroupeEvaluation(groupeData)) {
      this.uiManager.showMessage('Groupe créé avec succès', 'success');
      this.uiManager.clearForm('add-groupe-form');
      this.uiManager.hideModal('add-groupe-modal');
      this.loadGroupesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la création du groupe', 'error');
    }
  }

  // Edit/Delete handlers
  editClasse(id) {
    const classe = this.dataManager.getClasseById(id);
    if (!classe) return;

    this.currentEditingId = id;
    
    // Charger les niveaux dans le select de la modal
    const select = document.getElementById('edit-niveau-classe');
    const niveaux = this.dataManager.getNiveaux();
    select.innerHTML = '';
    
    niveaux.forEach(niveau => {
      const option = document.createElement('option');
      option.value = niveau.id;
      option.textContent = niveau.nom;
      option.selected = niveau.id === classe.niveauId;
      select.appendChild(option);
    });

    // Remplir les champs
    document.getElementById('edit-nom-classe').value = classe.nom;
    
    this.uiManager.showModal('edit-classe-modal');
  }

  handleEditClasse(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveau');

    if (!nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le nom de la classe et le niveau sont requis.');
      return;
    }

    // Vérifier si une autre classe avec ce nom existe pour ce niveau
    const classes = this.dataManager.getClasses();
    const existingClasse = classes.find(c => 
      c.nom.toLowerCase() === nom.toLowerCase() && 
      c.niveauId === niveauId && 
      c.id !== this.currentEditingId
    );

    if (existingClasse) {
      this.uiManager.showAlert('Erreur', 'Une classe avec ce nom existe déjà pour ce niveau.');
      return;
    }

    if (this.dataManager.updateClasse(this.currentEditingId, { nom, niveauId })) {
      this.uiManager.showMessage('Classe modifiée avec succès', 'success');
      this.uiManager.hideModal('edit-classe-modal');
      this.loadClassesData();
      this.loadModifierClassesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification de la classe', 'error');
    }
  }

  editNiveau(id) {
    const niveau = this.dataManager.getNiveauById(id);
    if (!niveau) return;

    this.currentEditingId = id;
    
    // Remplir les champs
    document.getElementById('edit-nom-niveau').value = niveau.nom;
    document.getElementById('edit-description-niveau').value = niveau.description || '';
    
    this.uiManager.showModal('edit-niveau-modal');
  }

  handleEditNiveau(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const description = formData.get('description').trim();

    if (!nom) {
      this.uiManager.showAlert('Erreur', 'Le nom du niveau est requis.');
      
      return;
    }

    // Vérifier si un autre niveau avec ce nom existe
    const niveaux = this.dataManager.getNiveaux();
    const existingNiveau = niveaux.find(n => 
      n.nom.toLowerCase() === nom.toLowerCase() && 
      n.id !== this.currentEditingId
    );

    if (existingNiveau) {
      this.uiManager.showAlert('Erreur', 'Un niveau avec ce nom existe déjà.');
      return;
    }

    if (this.dataManager.updateNiveau(this.currentEditingId, { nom, description })) {
      this.uiManager.showMessage('Niveau modifié avec succès', 'success');
      this.uiManager.hideModal('edit-niveau-modal');
      this.loadNiveauxData();
      this.loadModifierNiveauxData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification du niveau', 'error');
    }
  }

  editCompetence(id) {
    const competence = this.dataManager.getCompetenceById(id);
    if (!competence) return;

    this.currentEditingId = id;
    
    // Remplir les champs
    document.getElementById('edit-code-competence').value = competence.code;
    document.getElementById('edit-nom-competence').value = competence.nom;
    document.getElementById('edit-categorie-competence').value = competence.categorie;
    document.getElementById('edit-description-competence').value = competence.description || '';
    
    this.uiManager.showModal('edit-competence-modal');
  }

  handleEditCompetence(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const categorie = formData.get('categorie');
    const description = formData.get('description').trim();

    if (!code || !nom || !categorie) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et la catégorie sont requis.');
      return;
    }

    // Vérifier si une autre compétence avec ce code existe
    const competences = this.dataManager.getCompetences();
    const existingCompetence = competences.find(c => 
      c.code.toLowerCase() === code.toLowerCase() && 
      c.id !== this.currentEditingId
    );

    if (existingCompetence) {
      this.uiManager.showAlert('Erreur', 'Une compétence avec ce code existe déjà.');
      return;
    }

    if (this.dataManager.updateCompetence(this.currentEditingId, { code, nom, categorie, description })) {
      this.uiManager.showMessage('Compétence modifiée avec succès', 'success');
      this.uiManager.hideModal('edit-competence-modal');
      this.loadCompetencesData();
      this.loadModifierCompetencesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification de la compétence', 'error');
    }
  }

  editEleve(id) {
    const eleve = this.dataManager.getEleveById(id);
    if (!eleve) return;

    this.currentEditingId = id;
    
    // Remplir les champs
    document.getElementById('edit-nom-eleve').value = eleve.nom;
    document.getElementById('edit-prenom-eleve').value = eleve.prenom;
    document.getElementById('edit-date-naissance-eleve').value = eleve.dateNaissance || '';
    document.getElementById('edit-email-eleve').value = eleve.email || '';
    document.getElementById('edit-telephone-eleve').value = eleve.telephone || '';
    document.getElementById('edit-adresse-eleve').value = eleve.adresse || '';
    document.getElementById('edit-photo-eleve').value = eleve.photo || '';
    
    this.uiManager.showModal('edit-eleve-modal');
  }

  handleEditEleve(e) {
    const formData = new FormData(e.target);
    const nom = formData.get('nom').trim();
    const prenom = formData.get('prenom').trim();
    const dateNaissance = formData.get('dateNaissance');
    const email = formData.get('email').trim();
    const telephone = formData.get('telephone').trim();
    const adresse = formData.get('adresse').trim();
    const photo = formData.get('photo').trim();

    if (!nom || !prenom) {
      this.uiManager.showAlert('Erreur', 'Le nom et le prénom sont requis.');
      return;
    }

    // Vérifier si un autre élève avec ce nom et prénom existe dans la classe
    const eleves = this.dataManager.getElevesByClasse(this.currentClasseId);
    const existingEleve = eleves.find(e => 
      e.nom.toLowerCase() === nom.toLowerCase() && 
      e.prenom.toLowerCase() === prenom.toLowerCase() &&
      e.id !== this.currentEditingId
    );

    if (existingEleve) {
      this.uiManager.showAlert('Erreur', 'Un élève avec ce nom et prénom existe déjà dans cette classe.');
      return;
    }

    const eleveData = { nom, prenom, dateNaissance, email, telephone, adresse, photo };

    if (this.dataManager.updateEleve(this.currentEditingId, eleveData)) {
      this.uiManager.showMessage('Élève modifié avec succès', 'success');
      this.uiManager.hideModal('edit-eleve-modal');
      this.loadElevesData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification de l\'élève', 'error');
    }
  }

  deleteClasse(id) {
    const classe = this.dataManager.getClasseById(id);
    if (!classe) return;

    const eleves = this.dataManager.getElevesByClasse(id);
    const message = eleves.length > 0 
      ? `Êtes-vous sûr de vouloir supprimer la classe "${classe.nom}" ?\n\nCette action supprimera également ${eleves.length} élève(s) et toutes leurs données d'évaluation.\n\nCette action est irréversible.`
      : `Êtes-vous sûr de vouloir supprimer la classe "${classe.nom}" ?`;

    this.uiManager.showConfirmation(
      'Supprimer la classe',
      message,
      () => {
        if (this.dataManager.deleteClasse(id)) {
          this.dataManager.deleteElevesByClasse(id);
          this.uiManager.showMessage('Classe supprimée avec succès', 'success');
          this.loadClassesData();
          this.loadSupprimerClassesData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression de la classe', 'error');
        }
      }
    );
  }

  deleteNiveau(id) {
    const niveau = this.dataManager.getNiveauById(id);
    if (!niveau) return;

    const classes = this.dataManager.getClassesByNiveau(id);
    const message = classes.length > 0 
      ? `Êtes-vous sûr de vouloir supprimer le niveau "${niveau.nom}" ?\n\nCette action supprimera également ${classes.length} classe(s) et tous les élèves associés.\n\nCette action est irréversible.`
      : `Êtes-vous sûr de vouloir supprimer le niveau "${niveau.nom}" ?`;

    this.uiManager.showConfirmation(
      'Supprimer le niveau',
      message,
      () => {
        if (this.dataManager.deleteNiveau(id)) {
          this.dataManager.cleanupData();
          this.uiManager.showMessage('Niveau supprimé avec succès', 'success');
          this.loadNiveauxData();
          this.loadSupprimerNiveauxData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression du niveau', 'error');
        }
      }
    );
  }

  deleteCompetence(id) {
    const competence = this.dataManager.getCompetenceById(id);
    if (!competence) return;

    const tpsUsing = this.dataManager.getTPsUsingCompetence(id);
    const evaluationsUsing = this.dataManager.getEvaluationsUsingCompetence(id);
    
    let message = `Êtes-vous sûr de vouloir supprimer la compétence "${competence.code}" ?`;
    
    if (tpsUsing.length > 0 || evaluationsUsing.length > 0) {
      message += `\n\nCette compétence est utilisée dans :`;
      if (tpsUsing.length > 0) {
        message += `\n- ${tpsUsing.length} TP`;
      }
      if (evaluationsUsing.length > 0) {
        message += `\n- ${evaluationsUsing.length} évaluation(s)`;
      }
      message += `\n\nElle sera retirée de tous ces éléments.`;
    }
    
    message += `\n\nCette action est irréversible.`;

    this.uiManager.showConfirmation(
      'Supprimer la compétence',
      message,
      () => {
        if (this.dataManager.deleteCompetence(id)) {
          this.uiManager.showMessage('Compétence supprimée avec succès', 'success');
          this.loadCompetencesData();
          this.loadSupprimerCompetencesData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression de la compétence', 'error');
        }
      }
    );
  }

  deleteEleve(id) {
    const eleve = this.dataManager.getEleveById(id);
    if (!eleve) return;

    const message = `Êtes-vous sûr de vouloir supprimer l'élève "${eleve.prenom} ${eleve.nom}" ?\n\nCette action est irréversible.`;

    this.uiManager.showConfirmation(
      'Supprimer l\'élève',
      message,
      () => {
        if (this.dataManager.deleteEleve(id)) {
          this.uiManager.showMessage('Élève supprimé avec succès', 'success');
          this.loadElevesData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression de l\'élève', 'error');
        }
      }
    );
  }

  viewClasseDetails(id) {
    const classe = this.dataManager.getClasseById(id);
    if (!classe) return;

    const niveau = this.dataManager.getNiveauById(classe.niveauId);
    const eleves = this.dataManager.getElevesByClasse(id);

    const titre = document.getElementById('details-classe-titre');
    const content = document.getElementById('details-classe-content');

    if (titre) {
      titre.textContent = `Détails de la classe ${classe.nom}`;
    }

    if (content) {
      content.innerHTML = `
        <div class="classe-info-card">
          <h3>${classe.nom}</h3>
          <div class="info-grid">
            <div class="info-item">
              <label>Niveau</label>
              <span>${niveau ? niveau.nom : 'Niveau supprimé'}</span>
            </div>
            <div class="info-item">
              <label>Nombre d'élèves</label>
              <span>${eleves.length}</span>
            </div>
            <div class="info-item">
              <label>Date de création</label>
              <span>${this.utils.formatDate(classe.dateCreation)}</span>
            </div>
          </div>
          
          ${eleves.length > 0 ? `
            <div class="eleves-list">
              <h4>Liste des élèves</h4>
              <ul>
                ${eleves.map(eleve => `
                  <li>${eleve.nom} ${eleve.prenom}</li>
                `).join('')}
              </ul>
            </div>
          ` : '<p>Aucun élève dans cette classe.</p>'}
        </div>
      `;
    }

    this.uiManager.showPage('details-classe');
  }

  loadCompetencesForEdit(containerId, checkedIds = []) {
    const competences = this.dataManager.getCompetences();
    const categories = ['S\'APPROPRIER', 'ANALYSER', 'REALISER', 'VALIDER', 'COMMUNIQUER'];

    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    categories.forEach(categorie => {
      const competencesCategorie = competences.filter(c => c.categorie === categorie);

      if (competencesCategorie.length > 0) {
        const section = document.createElement('div');
        section.className = 'competence-category-section';

        const title = document.createElement('h4');
        title.textContent = categorie;
        section.appendChild(title);

        competencesCategorie.forEach(competence => {
          const checkboxContainer = document.createElement('div');
          checkboxContainer.className = 'checkbox-container';

          const label = document.createElement('label');
          label.className = 'checkbox-label';

          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.value = competence.id;
          checkbox.name = 'competences';
          if (checkedIds.includes(competence.id)) {
            checkbox.checked = true;
          }

          const codeSpan = document.createElement('span');
          codeSpan.className = 'competence-code';
          codeSpan.textContent = competence.code;

          const nomSpan = document.createElement('span');
          nomSpan.className = 'competence-nom';
          nomSpan.textContent = competence.nom;

          label.appendChild(checkbox);
          label.appendChild(codeSpan);
          label.appendChild(nomSpan);
          checkboxContainer.appendChild(label);
          section.appendChild(checkboxContainer);
        });

        container.appendChild(section);
      }
    });
  }

  // Méthodes pour TP et Evaluations
  editTP(id) {
    const tp = this.dataManager.getTPById(id);
    if (!tp) return;

    this.currentEditingId = id;

    document.getElementById('edit-code-tp').value = tp.code;
    document.getElementById('edit-nom-tp').value = tp.nom;
    document.getElementById('edit-description-tp').value = tp.description || '';

    this.loadNiveauxSelect('edit-niveau-tp');
    document.getElementById('edit-niveau-tp').value = tp.niveauId;

    this.loadCompetencesForEdit('edit-competences-tp-list', tp.competences);

    this.uiManager.showModal('edit-tp-modal');
  }

  handleEditTP(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveauId');
    const description = formData.get('description').trim();
    const competences = Array.from(document.querySelectorAll('#edit-tp-form input[name="competences"]:checked')).map(cb => cb.value);

    if (!code || !nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et le niveau sont requis.');
      return;
    }

    if (this.dataManager.updateTP(this.currentEditingId, { code, nom, niveauId, description, competences })) {
      this.uiManager.showMessage('TP modifié avec succès', 'success');
      this.uiManager.hideModal('edit-tp-modal');
      this.loadTPData();
      this.loadModifierTPData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification du TP', 'error');
    }
  }

  deleteTP(id) {
    const tp = this.dataManager.getTPById(id);
    if (!tp) return;

    this.uiManager.showConfirmation(
      'Supprimer le TP',
      `Êtes-vous sûr de vouloir supprimer le TP "${tp.nom}" ?\n\nCette action est irréversible.`,
      () => {
        if (this.dataManager.deleteTP(id)) {
          this.uiManager.showMessage('TP supprimé avec succès', 'success');
          if (this.uiManager.currentPage === 'creer-tp') this.loadTPData();
          if (this.uiManager.currentPage === 'supprimer-tp') this.loadSupprimerTPData();
          if (this.uiManager.currentPage === 'modifier-tp') this.loadModifierTPData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression du TP', 'error');
        }
      }
    );
  }

  viewTPDetails(id) {
    const tp = this.dataManager.getTPById(id);
    if (!tp) return;

    const niveau = this.dataManager.getNiveauById(tp.niveauId);
    const competences = (tp.competences || []).map(cId => this.dataManager.getCompetenceById(cId)).filter(Boolean);

    const titre = document.getElementById('details-tp-titre');
    const content = document.getElementById('details-tp-content');

    if (titre) titre.textContent = `Détails du TP: ${tp.code}`;

    if (content) {
        content.innerHTML = `
            <div class="details-card">
                <h3>${tp.code} - ${tp.nom}</h3>
                <p><strong>Niveau:</strong> ${niveau ? niveau.nom : 'N/A'}</p>
                <p>${tp.description || 'Aucune description.'}</p>
                <hr>
                <h4>Compétences associées (${competences.length})</h4>
                ${competences.length > 0 ? `
                    <ul>
                        ${competences.map(c => `<li><strong>${c.code}</strong> - ${c.nom}</li>`).join('')}
                    </ul>
                ` : '<p>Aucune compétence associée.</p>'}
            </div>
        `;
    }
    this.uiManager.showPage('details-tp-page');
  }

  editEvaluation(id) {
    const evaluation = this.dataManager.getEvaluationById(id);
    if (!evaluation) return;

    this.currentEditingId = id;

    document.getElementById('edit-code-evaluation').value = evaluation.code;
    document.getElementById('edit-nom-evaluation').value = evaluation.nom;
    document.getElementById('edit-description-evaluation').value = evaluation.description || '';

    this.loadNiveauxSelect('edit-niveau-evaluation');
    document.getElementById('edit-niveau-evaluation').value = evaluation.niveauId;

    this.loadCompetencesForEdit('edit-competences-evaluation-list', evaluation.competences);

    this.uiManager.showModal('edit-evaluation-modal');
  }

  handleEditEvaluation(e) {
    const formData = new FormData(e.target);
    const code = formData.get('code').trim();
    const nom = formData.get('nom').trim();
    const niveauId = formData.get('niveauId');
    const description = formData.get('description').trim();
    const competences = Array.from(document.querySelectorAll('#edit-evaluation-form input[name="competences"]:checked')).map(cb => cb.value);

    if (!code || !nom || !niveauId) {
      this.uiManager.showAlert('Erreur', 'Le code, le nom et le niveau sont requis.');
      return;
    }

    if (this.dataManager.updateEvaluation(this.currentEditingId, { code, nom, niveauId, description, competences })) {
      this.uiManager.showMessage('Évaluation modifiée avec succès', 'success');
      this.uiManager.hideModal('edit-evaluation-modal');
      this.loadEvaluationsData();
      this.loadModifierEvaluationsData();
    } else {
      this.uiManager.showMessage('Erreur lors de la modification de l\'évaluation', 'error');
    }
  }

  deleteEvaluation(id) {
    const evaluation = this.dataManager.getEvaluationById(id);
    if (!evaluation) return;

    this.uiManager.showConfirmation(
      'Supprimer l\'évaluation',
      `Êtes-vous sûr de vouloir supprimer l'évaluation "${evaluation.nom}" ?\n\nCette action est irréversible.`,
      () => {
        if (this.dataManager.deleteEvaluation(id)) {
          this.uiManager.showMessage('Évaluation supprimée avec succès', 'success');
          if (this.uiManager.currentPage === 'creer-evaluation') this.loadEvaluationsData();
          if (this.uiManager.currentPage === 'supprimer-evaluation') this.loadSupprimerEvaluationsData();
          if (this.uiManager.currentPage === 'modifier-evaluation') this.loadModifierEvaluationsData();
        } else {
          this.uiManager.showMessage('Erreur lors de la suppression de l\'évaluation', 'error');
        }
      }
    );
  }

  viewEvaluationDetails(id) {
    const evaluation = this.dataManager.getEvaluationById(id);
    if (!evaluation) return;

    const niveau = this.dataManager.getNiveauById(evaluation.niveauId);
    const competences = (evaluation.competences || []).map(cId => this.dataManager.getCompetenceById(cId)).filter(Boolean);

    const titre = document.getElementById('details-evaluation-titre');
    const content = document.getElementById('details-evaluation-content');

    if (titre) titre.textContent = `Détails de l'évaluation: ${evaluation.code}`;

    if (content) {
        content.innerHTML = `
            <div class="details-card">
                <h3>${evaluation.code} - ${evaluation.nom}</h3>
                <p><strong>Niveau:</strong> ${niveau ? niveau.nom : 'N/A'}</p>
                <p>${evaluation.description || 'Aucune description.'}</p>
                <hr>
                <h4>Compétences associées (${competences.length})</h4>
                ${competences.length > 0 ? `
                    <ul>
                        ${competences.map(c => `<li><strong>${c.code}</strong> - ${c.nom}</li>`).join('')}
                    </ul>
                ` : '<p>Aucune compétence associée.</p>'}
            </div>
        `;
    }
    this.uiManager.showPage('details-evaluation-page');
  }

  viewNiveauDetails(id) {
    const niveau = this.dataManager.getNiveauById(id);
    if (!niveau) return;

    const classes = this.dataManager.getClassesByNiveau(id);

    const titre = document.getElementById('details-niveau-titre');
    const content = document.getElementById('details-niveau-content');

    if (titre) titre.textContent = `Détails du niveau: ${niveau.nom}`;

    if (content) {
        content.innerHTML = `
            <div class="details-card">
                <h3>${niveau.nom}</h3>
                <p>${niveau.description || 'Aucune description.'}</p>
                <hr>
                <h4>Classes dans ce niveau (${classes.length})</h4>
                ${classes.length > 0 ? `
                    <ul>
                        ${classes.map(c => `<li>${c.nom}</li>`).join('')}
                    </ul>
                ` : '<p>Aucune classe dans ce niveau.</p>'}
            </div>
        `;
    }
    this.uiManager.showPage('details-niveau-page');
  }

  viewCompetenceDetails(id) {
    const competence = this.dataManager.getCompetenceById(id);
    if (!competence) return;

    const tps = this.dataManager.getTPsUsingCompetence(id);
    const evaluations = this.dataManager.getEvaluationsUsingCompetence(id);

    const titre = document.getElementById('details-competence-titre');
    const content = document.getElementById('details-competence-content');

    if (titre) titre.textContent = `Détails: ${competence.code}`;

    if (content) {
        content.innerHTML = `
            <div class="details-card">
                <h3>${competence.code} - ${competence.nom}</h3>
                <p><strong>Catégorie:</strong> ${competence.categorie}</p>
                <p>${competence.description || 'Aucune description.'}</p>
                <hr>
                <h4>Utilisée dans ${tps.length} TP(s)</h4>
                ${tps.length > 0 ? `
                    <ul>
                        ${tps.map(tp => `<li>${tp.code} - ${tp.nom}</li>`).join('')}
                    </ul>
                ` : ''}
                <h4>Utilisée dans ${evaluations.length} Évaluation(s)</h4>
                 ${evaluations.length > 0 ? `
                    <ul>
                        ${evaluations.map(ev => `<li>${ev.code} - ${ev.nom}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `;
    }
    this.uiManager.showPage('details-competence-page');
  }
}

// Rendre l'instance accessible globalement pour les event handlers inline
let app;

// Initialiser l'application quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM chargé, initialisation de l\'application...'); // Debug
  app = new App();
});
