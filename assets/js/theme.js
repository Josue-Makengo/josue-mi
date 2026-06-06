/**
 * theme.js — Gestion du thème sombre/clair
 * Sauvegarde LocalStorage + détection système automatique
 */

const STORAGE_KEY   = 'blog-theme';
const ATTR          = 'data-theme';
const DARK          = 'dark';
const LIGHT         = 'light';

/**
 * Retourne le thème préféré : LocalStorage → système → light.
 * @returns {'dark'|'light'}
 */
function getPreferredTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === DARK || saved === LIGHT) return saved;

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK : LIGHT;
}

/**
 * Applique un thème au document.
 * @param {'dark'|'light'} theme
 */
function applyTheme(theme) {
  document.documentElement.setAttribute(ATTR, theme);
  localStorage.setItem(STORAGE_KEY, theme);

  // Met à jour les aria-label des boutons toggle
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.setAttribute(
      'aria-label',
      theme === DARK ? 'Passer en mode clair' : 'Passer en mode sombre'
    );
    btn.setAttribute('aria-pressed', String(theme === DARK));
  });
}

/**
 * Bascule entre les thèmes.
 */
function toggleTheme() {
  const current = document.documentElement.getAttribute(ATTR);
  applyTheme(current === DARK ? LIGHT : DARK);
}

/**
 * Initialise le système de thème.
 * Doit être appelé le plus tôt possible (avant render) pour éviter le flash.
 */
export function initTheme() {
  // Applique immédiatement le thème pour éviter le FOUC
  const theme = getPreferredTheme();
  applyTheme(theme);

  // Bouton(s) de toggle dans la page
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // Écoute les changements de préférence système
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Ne change le thème que si l'utilisateur n'a pas de préférence enregistrée
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? DARK : LIGHT);
    }
  });
}

// Applique le thème AVANT le DOMContentLoaded pour éviter tout flash
// (Ce script est chargé en <head> avec defer ou comme module en <head>)
applyTheme(getPreferredTheme());
