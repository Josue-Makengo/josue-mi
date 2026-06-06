/**
 * search.js — Overlay de recherche global
 */

import { publications, formatDate, generatePlaceholder } from './main.js';

const CATEGORY_LABELS = {
  article:    'Article',
  technology: 'Techno',
  course:     'Cours',
};

/**
 * Recherche dans les publications.
 * @param {string} query
 * @returns {Publication[]}
 */
function searchPublications(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  return publications.filter(pub =>
    pub.title.toLowerCase().includes(q) ||
    pub.excerpt.toLowerCase().includes(q) ||
    pub.author.toLowerCase().includes(q) ||
    pub.category.toLowerCase().includes(q)
  ).slice(0, 6);
}

/**
 * Génère le HTML d'un résultat de recherche.
 * @param {Publication} pub
 * @param {string}      query
 * @returns {string}
 */
function renderResult(pub, query) {
  const label = CATEGORY_LABELS[pub.category] || pub.category;

  // Surligne le terme de recherche dans le titre
  const re          = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const highlighted = pub.title.replace(re, '<mark>$1</mark>');

  return `
  <a href="${pub.url}" class="search-result-item" role="option">
    <span class="search-result-item__category badge badge--${pub.category}">${label}</span>
    <span class="search-result-item__title">${highlighted}</span>
    <span class="search-result-item__date text-muted font-ui" style="font-size:var(--text-xs);white-space:nowrap">
      ${formatDate(pub.date)}
    </span>
  </a>`;
}

/**
 * Initialise l'overlay de recherche.
 */
export function initSearch() {
  const overlay    = document.querySelector('.search-overlay');
  const input      = document.querySelector('.search-overlay__input');
  const results    = document.querySelector('.search-overlay__results');
  const closeBtn   = document.querySelector('.search-overlay__close');
  const openBtns   = document.querySelectorAll('[data-search-toggle]');

  if (!overlay) return;

  let debounceTimer;

  /** Ouvre l'overlay */
  function openSearch() {
    overlay.classList.add('search-overlay--open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input?.focus(), 100);
  }

  /** Ferme l'overlay */
  function closeSearch() {
    overlay.classList.remove('search-overlay--open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (input) input.value = '';
    if (results) results.innerHTML = renderEmpty();
  }

  /** HTML état vide */
  function renderEmpty(message = 'Commencez à taper pour chercher…') {
    return `<div class="search-overlay__empty" aria-live="polite">${message}</div>`;
  }

  /** Met à jour les résultats */
  function updateResults(query) {
    if (!query.trim()) {
      results.innerHTML = renderEmpty();
      return;
    }

    const found = searchPublications(query);

    if (found.length === 0) {
      results.innerHTML = renderEmpty(`Aucun résultat pour « ${query} »`);
      return;
    }

    results.innerHTML = found.map(pub => renderResult(pub, query)).join('');
  }

  // Événements d'ouverture
  openBtns.forEach(btn => {
    btn.addEventListener('click', openSearch);
  });

  // Raccourci clavier Cmd/Ctrl + K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      overlay.classList.contains('search-overlay--open') ? closeSearch() : openSearch();
    }
    if (e.key === 'Escape') closeSearch();
  });

  // Fermeture
  closeBtn?.addEventListener('click', closeSearch);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  // Recherche avec debounce
  input?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => updateResults(input.value), 200);
  });

  // Init ARIA
  overlay.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Recherche de publications');
  results.setAttribute('role', 'listbox');
  results.setAttribute('aria-label', 'Résultats de recherche');
  results.innerHTML = renderEmpty();
}
