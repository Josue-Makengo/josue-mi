/**
 * reading-progress.js — Barre de progression + Scroll Spy TOC
 */

/**
 * Met à jour la barre de progression de lecture.
 * @param {HTMLElement} bar
 */
function updateProgressBar(bar) {
  const docEl    = document.documentElement;
  const scrolled = window.scrollY;
  const total    = docEl.scrollHeight - docEl.clientHeight;
  const progress = total > 0 ? scrolled / total : 0;

  bar.style.transform = `scaleX(${progress})`;
  bar.setAttribute('aria-valuenow', Math.round(progress * 100));
}

/**
 * Construit la table des matières depuis les headings de l'article.
 * @param {HTMLElement} content    - .article-content
 * @param {HTMLElement} tocList    - .toc__list
 */
function buildTOC(content, tocList) {
  const headings = content.querySelectorAll('h2, h3');
  if (headings.length === 0) {
    tocList.closest('.toc')?.remove();
    return;
  }

  headings.forEach((heading, i) => {
    // S'assurer que chaque heading a un ID
    if (!heading.id) {
      heading.id = `section-${i + 1}`;
    }

    const isH3 = heading.tagName === 'H3';
    const li   = document.createElement('li');
    li.className = 'toc__item';

    const a   = document.createElement('a');
    a.href    = `#${heading.id}`;
    a.className = `toc__link${isH3 ? ' toc__link--h3' : ''}`;
    a.textContent = heading.textContent;
    a.dataset.tocTarget = heading.id;

    // Navigation clavier fluide
    a.addEventListener('click', (e) => {
      e.preventDefault();
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
      heading.focus({ preventScroll: true });
    });

    li.appendChild(a);
    tocList.appendChild(li);
  });
}

/**
 * Active le Scroll Spy sur la TOC.
 * @param {HTMLElement} content
 * @param {HTMLElement} tocList
 */
function initScrollSpy(content, tocList) {
  const headings = Array.from(content.querySelectorAll('h2[id], h3[id]'));
  if (headings.length === 0) return;

  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--navbar-height') || '72',
    10
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        const id  = entry.target.id;
        const link = tocList.querySelector(`[data-toc-target="${id}"]`);
        if (!link) return;

        if (entry.isIntersecting) {
          // Désactive tous les liens
          tocList.querySelectorAll('.toc__link--active').forEach(l =>
            l.classList.remove('toc__link--active')
          );
          // Active le lien courant
          link.classList.add('toc__link--active');

          // Scroll du TOC pour que le lien actif soit visible
          link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      });
    },
    {
      rootMargin: `-${navHeight + 20}px 0px -60% 0px`,
      threshold: 0,
    }
  );

  headings.forEach(h => observer.observe(h));
}

/**
 * Initialise tout le système de progression de lecture.
 */
export function initReadingProgress() {
  // Barre de progression
  const bar = document.querySelector('.reading-progress__bar');
  if (bar) {
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-valuenow', '0');
    bar.setAttribute('aria-label', 'Progression de lecture');

    window.addEventListener('scroll', () => updateProgressBar(bar), { passive: true });
    updateProgressBar(bar);
  }

  // Table des matières
  const content = document.querySelector('.article-content');
  const tocList = document.querySelector('.toc__list');

  if (content && tocList) {
    buildTOC(content, tocList);
    initScrollSpy(content, tocList);
  }
}
