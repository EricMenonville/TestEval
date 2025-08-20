// Classe UIManager - Gestion de l'interface utilisateur
class UIManager {
  constructor(dataManager) {
    this.dataManager = dataManager;
    this.currentPage = 'home';
  }

  showPage(pageId) {
    // Cacher toutes les pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Construire l'ID de la page
    const fullPageId = pageId.includes('-page') ? pageId : `${pageId}-page`;
    
    // Afficher la page demandée
    const targetPage = document.getElementById(fullPageId);
    if (targetPage) {
      targetPage.classList.add('active');
      this.currentPage = pageId;
    } else {
      console.error('Page non trouvée:', fullPageId);
    }
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      // Focus sur le premier bouton de la modal
      const firstButton = modal.querySelector('button');
      if (firstButton) {
        setTimeout(() => firstButton.focus(), 100);
      }
    }
  }

  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
    }
  }

  showConfirmation(title, message, onConfirm, onCancel = null) {
    const modal = document.getElementById('confirmation-modal');
    const titleEl = document.getElementById('modal-title');
    const messageEl = document.getElementById('modal-message');
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (!modal || !titleEl || !messageEl || !confirmBtn) return;

    titleEl.textContent = title;
    messageEl.textContent = message;
    
    // Nettoyer les anciens event listeners
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    // Ajouter le nouvel event listener
    newConfirmBtn.addEventListener('click', () => {
      this.hideModal('confirmation-modal');
      if (onConfirm) onConfirm();
    });

    this.showModal('confirmation-modal');
  }

  showAlert(title, message, onOk = null) {
    const modal = document.getElementById('alert-modal');
    const titleEl = document.getElementById('alert-title');
    const messageEl = document.getElementById('alert-message');
    const okBtn = document.getElementById('alert-ok');
    
    if (!modal || !titleEl || !messageEl || !okBtn) return;

    titleEl.textContent = title;
    messageEl.textContent = message;
    
    // Nettoyer les anciens event listeners
    const newOkBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOkBtn, okBtn);
    
    // Ajouter le nouvel event listener
    newOkBtn.addEventListener('click', () => {
      this.hideModal('alert-modal');
      if (onOk) onOk();
    });

    this.showModal('alert-modal');
  }

  showMessage(text, type = 'info', duration = 3000) {
    // Créer un élément de message temporaire
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = text;
    
    // Styles pour le message
    Object.assign(messageDiv.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      fontWeight: '500',
      zIndex: '1001',
      maxWidth: '400px',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
      animation: 'slideInRight 0.3s ease'
    });

    // Couleurs selon le type
    switch (type) {
      case 'success':
        messageDiv.style.backgroundColor = '#dcfce7';
        messageDiv.style.color = '#166534';
        messageDiv.style.border = '1px solid #bbf7d0';
        break;
      case 'error':
        messageDiv.style.backgroundColor = '#fef2f2';
        messageDiv.style.color = '#991b1b';
        messageDiv.style.border = '1px solid #fecaca';
        break;
      case 'warning':
        messageDiv.style.backgroundColor = '#fefce8';
        messageDiv.style.color = '#a16207';
        messageDiv.style.border = '1px solid #fde047';
        break;
      default:
        messageDiv.style.backgroundColor = '#f0f9ff';
        messageDiv.style.color = '#0c4a6e';
        messageDiv.style.border = '1px solid #7dd3fc';
    }

    document.body.appendChild(messageDiv);

    // Supprimer le message après la durée spécifiée
    setTimeout(() => {
      messageDiv.style.opacity = '0';
      messageDiv.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (messageDiv.parentNode) {
          messageDiv.parentNode.removeChild(messageDiv);
        }
      }, 300);
    }, duration);
  }

  updateTable(tableId, data, columns, actions = []) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (data.length === 0) {
      const row = document.createElement('tr');
      row.innerHTML = `<td colspan="${columns.length + (actions.length > 0 ? 1 : 0)}" style="text-align: center; color: var(--text-secondary);">Aucune donnée</td>`;
      tbody.appendChild(row);
      return;
    }

    data.forEach(item => {
      const row = document.createElement('tr');
      
      // Colonnes de données
      columns.forEach(column => {
        const cell = document.createElement('td');
        
        if (typeof column === 'string') {
          cell.textContent = item[column] || '';
        } else if (typeof column === 'object') {
          if (column.render) {
            cell.innerHTML = column.render(item);
          } else {
            cell.textContent = item[column.key] || '';
          }
        }
        
        row.appendChild(cell);
      });

      // Colonne d'actions
      if (actions.length > 0) {
        const actionsCell = document.createElement('td');
        actionsCell.className = 'table-actions';
        
        actions.forEach(action => {
          const button = document.createElement('button');
          button.className = `btn-table ${action.class || ''}`;
          button.textContent = action.label;
          button.dataset[action.dataset] = item.id;
          actionsCell.appendChild(button);
        });
        
        row.appendChild(actionsCell);
      }

      tbody.appendChild(row);
    });
  }

  disableForm(formId, disabled = true) {
    const form = document.getElementById(formId);
    if (!form) return;

    const inputs = form.querySelectorAll('input, select, button');
    inputs.forEach(input => {
      input.disabled = disabled;
    });
  }

  clearForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
      form.reset();
    }
  }

  setFormData(formId, data) {
    const form = document.getElementById(formId);
    if (!form) return;

    Object.keys(data).forEach(key => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        input.value = data[key];
      }
    });
  }

  showLoader(show = true) {
    let loader = document.getElementById('app-loader');
    
    if (show && !loader) {
      loader = document.createElement('div');
      loader.id = 'app-loader';
      loader.innerHTML = `
        <div class="loader-overlay">
          <div class="loader-spinner"></div>
          <p>Chargement...</p>
        </div>
      `;
      
      // Styles pour le loader
      const style = document.createElement('style');
      style.textContent = `
        .loader-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.9);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }
        .loader-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #e2e8f0;
          border-top: 4px solid #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 1rem;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      
      if (!document.querySelector('#loader-styles')) {
        style.id = 'loader-styles';
        document.head.appendChild(style);
      }
      
      document.body.appendChild(loader);
    } else if (!show && loader) {
      loader.remove();
    }
  }

  // Utilitaires pour la validation des formulaires
  validateForm(formId, rules) {
    const form = document.getElementById(formId);
    if (!form) return false;

    let isValid = true;
    const errors = [];

    // Nettoyer les anciennes erreurs
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

    Object.keys(rules).forEach(fieldName => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      const rule = rules[fieldName];
      
      if (!field) return;

      let fieldValid = true;
      let errorMessage = '';

      // Validation required
      if (rule.required && !field.value.trim()) {
        fieldValid = false;
        errorMessage = rule.requiredMessage || `${fieldName} est requis`;
      }

      // Validation pattern
      if (fieldValid && rule.pattern && field.value && !rule.pattern.test(field.value)) {
        fieldValid = false;
        errorMessage = rule.patternMessage || `Format invalide pour ${fieldName}`;
      }

      // Validation custom
      if (fieldValid && rule.custom) {
        const customResult = rule.custom(field.value);
        if (customResult !== true) {
          fieldValid = false;
          errorMessage = customResult || `Valeur invalide pour ${fieldName}`;
        }
      }

      if (!fieldValid) {
        isValid = false;
        errors.push({ field: fieldName, message: errorMessage });
        
        // Ajouter classe d'erreur
        field.classList.add('error');
        
        // Ajouter message d'erreur
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = 'var(--danger-color)';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorDiv);
      }
    });

    return { isValid, errors };
  }
}