/**
 * filter.js — Filtres dynamiques des publications
 * Filtre par catégorie avec animation fluide + recherche combinée
 */

import { publications, renderCard } from './main.js';

/** @type {string} Filtre actif ('all' | 'article' | 'technology' | 'course') */
let activeFilter = 'all';

/** @type {string} Terme de recherche actif */
let activeSearch = '';

/**
 * Filtre et affiche les publications selon les critères actifs.
 * @param {string} [filter=activeFilter]
 * @param {string} [search=activeSearch]
 */
export function applyFilters(filter = activeFilter, search = activeSearch) {
  activeFilter = filter;
  activeSearch = search.toLowerCase().trim();

  const grid = document.querySelector('.publications-grid');
  if (!grid) return;

  // Filtrage
  const filtered = publications.filter(pub => {
    const matchCat    = activeFilter === 'all' || pub.category === activeFilter;
    const matchSearch = !activeSearch
      || pub.title.toLowerCase().includes(activeSearch)
      || pub.excerpt.toLowerCase().includes(activeSearch)
      || pub.author.toLowerCase().includes(activeSearch);
    return matchCat && matchSearch;
  });

  // Render
  renderGrid(grid, filtered);
  updateFilterButtons(filter);
  updateResultsCount(filtered.length);
}

/**
 * Rend les cartes dans la grille avec animation.
 * @param {HTMLElement}   grid
 * @param {Publication[]} items
 */
function renderGrid(grid, items) {
  // Fade out
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(8px)';
  grid.style.transition = 'opacity 200ms ease, transform 200ms ease';

  setTimeout(() => {
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;" role="status" aria-live="polite">
          <div class="empty-state__icon">🔍</div>
          <p class="empty-state__title">Aucune publication trouvée</p>
          <p class="empty-state__desc">
            Essayez un autre filtre ou modifiez votre recherche.
          </p>
        </div>`;
    } else {
      // La première carte featured prend toute la largeur
      const [first, ...rest] = items;
      let html = '';

      if (first.featured && activeFilter === 'all' && !activeSearch) {
        html += `<div class="publications-grid__featured">${renderCard(first, true)}</div>`;
        html += rest.map(p => renderCard(p)).join('');
      } else {
        html += items.map(p => renderCard(p)).join('');
      }

      grid.innerHTML = html;
    }

    // Fade in
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';

    // Relance lazy loading pour les nouvelles images
    import('./main.js').then(({ default: _ }) => {
      document.querySelectorAll('img[data-src]').forEach(img => {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.src = e.target.dataset.src;
            e.target.removeAttribute('data-src');
            observer.unobserve(e.target);
          });
        }, { rootMargin: '200px 0px' });
        observer.observe(img);
      });
    });
  }, 200);
}

/**
 * Met à jour l'état visuel des boutons de filtre.
 * @param {string} active
 */
function updateFilterButtons(active) {
  document.querySelectorAll('.filter-bar__btn').forEach(btn => {
    const isActive = btn.dataset.filter === active;
    btn.classList.toggle('filter-bar__btn--active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

/**
 * Met à jour le compteur de résultats.
 * @param {number} count
 */
function updateResultsCount(count) {
  const counter = document.querySelector('[data-results-count]');
  if (!counter) return;
  counter.textContent = count === 1
    ? '1 publication'
    : `${count} publications`;
}

/**
 * Initialise les filtres et branche les écouteurs.
 */
export function initFilter() {
  // Boutons de filtre
  document.querySelectorAll('.filter-bar__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      applyFilters(filter, activeSearch);
    });
  });

  // Barre de recherche inline (homepage)
  const searchInput = document.querySelector('.search-bar__input');
  if (searchInput) {
    const clearBtn  = document.querySelector('.search-bar__clear');
    const searchBar = searchInput.closest('.search-bar');

    searchInput.addEventListener('input', () => {
      const val = searchInput.value;
      searchBar?.classList.toggle('search-bar--has-value', val.length > 0);
      applyFilters(activeFilter, val);
    });

    clearBtn?.addEventListener('click', () => {
      searchInput.value = '';
      searchBar?.classList.remove('search-bar--has-value');
      applyFilters(activeFilter, '');
      searchInput.focus();
    });
  }

  // Rendu initial
  applyFilters('all', '');
}
