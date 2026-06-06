/**
 * main.js — Application Bootstrap & Publications Data
 * Blog Personnel — Architecture Modulaire ES6+
 */

import { initTheme }           from './theme.js';
import { initFilter }          from './filter.js';
import { initNewsletter }      from './newsletter.js';
import { initReadingProgress } from './reading-progress.js';
import { initSearch }          from './search.js';
import { initNavbar }          from './navbar.js';

/* ============================================================
   DONNÉES DES PUBLICATIONS
   ============================================================ */

/**
 * @typedef {Object} Publication
 * @property {string}   id
 * @property {string}   category     - 'article' | 'technology' | 'course'
 * @property {string}   title
 * @property {string}   excerpt
 * @property {string}   cover
 * @property {string}   author
 * @property {string}   authorAvatar
 * @property {string}   date
 * @property {number}   readTime     - en minutes
 * @property {number}   views
 * @property {number}   likes
 * @property {number}   bookmarks
 * @property {number}   comments
 * @property {string}   url
 * @property {boolean}  featured
 * @property {boolean}  isNew
 */

/** @type {Publication[]} */
export const publications = [
  {
    id: 'intro-javascript-2024',
    category: 'article',
    title: 'JavaScript en 2024 : Ce que tout développeur doit savoir',
    excerpt: 'De ES2024 aux nouvelles API du navigateur, plongez dans les fonctionnalités modernes qui transforment la façon d\'écrire du JavaScript professionnel.',
    cover: 'assets/images/covers/js-2024.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-05-18',
    readTime: 8,
    views: 4821,
    likes: 312,
    bookmarks: 89,
    comments: 47,
    url: 'content/articles/intro-javascript/',
    featured: true,
    isNew: true,
  },
  {
    id: 'react-hooks-deepdive',
    category: 'technology',
    title: 'React Hooks : Guide complet pour les maîtriser',
    excerpt: 'useState, useEffect, useCallback, useMemo… Comprendre en profondeur le cycle de vie et les pièges à éviter dans vos composants fonctionnels.',
    cover: 'assets/images/covers/react-hooks.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-05-10',
    readTime: 12,
    views: 7203,
    likes: 521,
    bookmarks: 203,
    comments: 81,
    url: 'content/technologies/react-hooks/',
    featured: false,
    isNew: false,
  },
  {
    id: 'html-css-debutant',
    category: 'course',
    title: 'HTML & CSS pour débutants : De zéro à héros',
    excerpt: 'Un cours complet et progressif pour apprendre les fondamentaux du web. Structures sémantiques, boîte modèle, Flexbox, Grid… tout y est.',
    cover: 'assets/images/covers/html-css.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-04-28',
    readTime: 45,
    views: 12500,
    likes: 893,
    bookmarks: 445,
    comments: 120,
    url: 'content/courses/html-css-debutant/',
    featured: false,
    isNew: false,
  },
  {
    id: 'css-variables-guide',
    category: 'article',
    title: 'CSS Custom Properties : Le guide définitif',
    excerpt: 'Les variables CSS révolutionnent la gestion du design système. Apprenez à créer des thèmes dynamiques, gérer le dark mode et organiser votre CSS.',
    cover: 'assets/images/covers/css-vars.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-04-15',
    readTime: 7,
    views: 3102,
    likes: 198,
    bookmarks: 67,
    comments: 24,
    url: 'content/articles/css-variables/',
    featured: false,
    isNew: false,
  },
  {
    id: 'node-api-rest',
    category: 'technology',
    title: 'Construire une API REST avec Node.js et Express',
    excerpt: 'Architecture, authentification JWT, validation, gestion des erreurs et bonnes pratiques pour une API production-ready avec Node.js.',
    cover: 'assets/images/covers/node-api.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-04-02',
    readTime: 18,
    views: 5890,
    likes: 407,
    bookmarks: 178,
    comments: 62,
    url: 'content/technologies/node-api-rest/',
    featured: false,
    isNew: false,
  },
  {
    id: 'git-workflow-pro',
    category: 'article',
    title: 'Git Workflow professionnel : Branches, commits et CI/CD',
    excerpt: 'GitFlow, trunk-based development, conventional commits, hooks pre-commit… Adoptez les pratiques des équipes de développement professionnelles.',
    cover: 'assets/images/covers/git-workflow.jpg',
    author: 'Alex Moreau',
    authorAvatar: 'assets/images/avatars/alex.jpg',
    date: '2024-03-20',
    readTime: 10,
    views: 6421,
    likes: 344,
    bookmarks: 156,
    comments: 39,
    url: 'content/articles/git-workflow/',
    featured: false,
    isNew: false,
  },
];

/* ============================================================
   UTILITAIRES
   ============================================================ */

/**
 * Formate une date ISO en français.
 * @param {string} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Formate un nombre avec séparateur de milliers.
 * @param {number} n
 * @returns {string}
 */
export function formatNumber(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

/**
 * Retourne les initiales d'un nom complet (fallback avatar).
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name) {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Génère un placeholder SVG coloré pour les images manquantes.
 * @param {string} category
 * @returns {string} data-URI
 */
export function generatePlaceholder(category) {
  const colors = {
    article:    ['#C8622A', '#E8A855'],
    technology: ['#2A6BC8', '#6BA8E8'],
    course:     ['#6B8C2A', '#A8C26B'],
  };
  const [c1, c2] = colors[category] || colors.article;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450'>
    <defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' stop-color='${c1}'/>
      <stop offset='100%' stop-color='${c2}'/>
    </linearGradient></defs>
    <rect width='800' height='450' fill='url(#g)' opacity='0.15'/>
    <rect width='800' height='450' fill='url(#g)' opacity='0.05'/>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/* ============================================================
   RENDU DES CARTES
   ============================================================ */

/**
 * Génère le HTML d'un badge catégorie.
 * @param {string} category
 * @returns {string}
 */
function renderBadge(category) {
  const labels = { article: 'Article', technology: 'Technologie', course: 'Cours' };
  const icons  = { article: 'fa-pen-nib', technology: 'fa-microchip', course: 'fa-graduation-cap' };
  const label  = labels[category] || category;
  const icon   = icons[category]  || 'fa-file';

  return `<span class="badge badge--${category}" role="img" aria-label="Catégorie : ${label}">
    <i class="fa-solid ${icon}" aria-hidden="true"></i> ${label}
  </span>`;
}

/**
 * Génère le HTML d'un avatar auteur.
 * @param {Publication} pub
 * @returns {string}
 */
function renderAvatar(pub) {
  return `<div class="card__author-avatar card__author-avatar--placeholder" aria-hidden="true">
    ${getInitials(pub.author)}
  </div>`;
}

/**
 * Génère le HTML complet d'une carte de publication.
 * @param {Publication} pub
 * @param {boolean}     [featured=false]
 * @returns {string}
 */
export function renderCard(pub, featured = false) {
  const placeholderSrc = generatePlaceholder(pub.category);

  return `
  <article class="card${featured ? ' card--featured' : ''}"
           data-category="${pub.category}"
           data-id="${pub.id}"
           aria-label="${pub.title}">

    <a href="${pub.url}" class="card__image-wrapper" tabindex="-1" aria-hidden="true">
      <img
        class="card__image"
        src="${placeholderSrc}"
        data-src="${pub.cover}"
        alt="Couverture : ${pub.title}"
        loading="lazy"
        width="800"
        height="450"
      >
      <div class="card__image-overlay"></div>
      <div class="card__category-badge">
        ${renderBadge(pub.category)}
        ${pub.isNew ? '<span class="badge badge--new">Nouveau</span>' : ''}
      </div>
    </a>

    <div class="card__body">
      <h2 class="card__title">
        <a href="${pub.url}">${pub.title}</a>
      </h2>

      <p class="card__excerpt">${pub.excerpt}</p>

      <div class="card__meta">
        ${renderAvatar(pub)}
        <div class="card__meta-info">
          <p class="card__author-name">${pub.author}</p>
          <div class="card__meta-details">
            <time datetime="${pub.date}">${formatDate(pub.date)}</time>
            <span class="card__meta-separator" aria-hidden="true"></span>
            <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${pub.readTime} min</span>
          </div>
        </div>
        <div class="card__stats" aria-label="Statistiques">
          <i class="fa-regular fa-eye" aria-hidden="true"></i>
          <span>${formatNumber(pub.views)}</span>
        </div>
      </div>
    </div>

    <div class="card__reactions" role="group" aria-label="Réactions à cet article">
      <button class="reaction-btn" aria-label="J'aime (${pub.likes})" data-reaction="like" data-id="${pub.id}">
        <span class="reaction-btn__icon" aria-hidden="true">❤️</span>
        <span class="reaction-btn__count">${formatNumber(pub.likes)}</span>
      </button>
      <button class="reaction-btn" aria-label="Utile (${pub.likes})" data-reaction="useful" data-id="${pub.id}">
        <span class="reaction-btn__icon" aria-hidden="true">👍</span>
        <span class="reaction-btn__count">${formatNumber(Math.floor(pub.likes * 0.7))}</span>
      </button>
      <button class="reaction-btn" aria-label="Sauvegarder (${pub.bookmarks})" data-reaction="bookmark" data-id="${pub.id}">
        <span class="reaction-btn__icon" aria-hidden="true">🔖</span>
        <span class="reaction-btn__count">${formatNumber(pub.bookmarks)}</span>
      </button>
      <span class="card__reactions-spacer" aria-hidden="true"></span>
      <button class="reaction-btn" aria-label="Commentaires (${pub.comments})" data-reaction="comment" data-id="${pub.id}">
        <span class="reaction-btn__icon" aria-hidden="true">💬</span>
        <span class="reaction-btn__count">${pub.comments}</span>
      </button>
    </div>
  </article>`;
}

/* ============================================================
   LAZY LOADING DES IMAGES
   ============================================================ */

/**
 * Active l'IntersectionObserver pour le lazy loading.
 */
function initLazyLoading() {
  if (!('IntersectionObserver' in window)) {
    // Fallback : charge toutes les images immédiatement
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      });
    },
    { rootMargin: '200px 0px' }
  );

  document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
}

/* ============================================================
   RÉACTIONS — INTERACTIVITÉ
   ============================================================ */

/**
 * Gère les clics sur les boutons de réaction.
 */
function initReactions() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.reaction-btn');
    if (!btn) return;

    btn.classList.toggle('reaction-btn--active');

    // Animation micro-interaction
    btn.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.2)' },
        { transform: 'scale(1)' },
      ],
      { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
    );
  });
}

/* ============================================================
   BACK TO TOP
   ============================================================ */

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle('back-to-top--visible', window.scrollY > 500);
  };

  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   INITIALISATION PRINCIPALE
   ============================================================ */

/**
 * Point d'entrée de l'application.
 * Appelé après le chargement du DOM.
 */
function init() {
  // Modules globaux
  initTheme();
  initNavbar();
  initSearch();
  initNewsletter();
  initBackToTop();
  initReactions();
  initLazyLoading();

  // Modules conditionnels (page-specific)
  const grid = document.querySelector('.publications-grid');
  if (grid) {
    initFilter();
  }

  const articleContent = document.querySelector('.article-content');
  if (articleContent) {
    initReadingProgress();
  }
}

// Attendre le DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
