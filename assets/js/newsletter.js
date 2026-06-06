/**
 * newsletter.js — Abonnement newsletter avec validation JS
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valide un email.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Affiche un message d'erreur accessible.
 * @param {HTMLElement} input
 * @param {HTMLElement} errorEl
 * @param {string}      message
 */
function showError(input, errorEl, message) {
  input.classList.add('newsletter__input--error');
  input.setAttribute('aria-describedby', errorEl.id);
  input.setAttribute('aria-invalid', 'true');
  errorEl.textContent = message;
  errorEl.classList.add('newsletter__error--visible');
}

/**
 * Masque le message d'erreur.
 * @param {HTMLElement} input
 * @param {HTMLElement} errorEl
 */
function hideError(input, errorEl) {
  input.classList.remove('newsletter__input--error');
  input.removeAttribute('aria-describedby');
  input.setAttribute('aria-invalid', 'false');
  errorEl.classList.remove('newsletter__error--visible');
}

/**
 * Simule un appel API d'inscription (remplacer par un vrai endpoint).
 * @param {string} email
 * @returns {Promise<void>}
 */
async function subscribeToNewsletter(email) {
  // Simulation d'une requête réseau
  await new Promise(resolve => setTimeout(resolve, 1200));
  // En production : await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
  console.info(`[Newsletter] Inscription enregistrée : ${email}`);
}

/**
 * Initialise le formulaire de newsletter.
 */
export function initNewsletter() {
  const forms = document.querySelectorAll('[data-newsletter-form]');

  forms.forEach(form => {
    const input     = form.querySelector('.newsletter__input');
    const errorEl   = form.querySelector('.newsletter__error');
    const successEl = form.querySelector('.newsletter__success');
    const submitBtn = form.querySelector('.newsletter__submit');

    if (!input || !submitBtn) return;

    // Validation en temps réel (après première soumission)
    let hasSubmitted = false;

    input.addEventListener('input', () => {
      if (!hasSubmitted) return;
      if (isValidEmail(input.value)) {
        hideError(input, errorEl);
      }
    });

    // Soumission
    submitBtn.addEventListener('click', async () => {
      hasSubmitted = true;
      const email = input.value.trim();

      // Validation
      if (!email) {
        showError(input, errorEl, 'Veuillez saisir votre adresse email.');
        input.focus();
        return;
      }

      if (!isValidEmail(email)) {
        showError(input, errorEl, 'Cette adresse email n\'est pas valide.');
        input.focus();
        return;
      }

      hideError(input, errorEl);

      // État de chargement
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Inscription…';

      try {
        await subscribeToNewsletter(email);

        // Succès
        form.querySelector('.newsletter__form').style.display = 'none';
        if (successEl) {
          successEl.innerHTML = `
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
            Merci ! Vous êtes bien inscrit(e) à la newsletter.`;
          successEl.classList.add('newsletter__success--visible');
          successEl.setAttribute('role', 'status');
          successEl.setAttribute('aria-live', 'polite');
        }
      } catch {
        showError(input, errorEl, 'Une erreur s\'est produite. Réessayez dans quelques instants.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'S\'abonner';
      }
    });

    // Submit au clavier (Enter dans le champ)
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitBtn.click();
    });
  });
}
