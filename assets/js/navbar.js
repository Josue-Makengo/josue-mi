/**
 * navbar.js — Effets scroll navbar + menu mobile
 */

/**
 * Initialise la navbar : sticky scroll + menu mobile.
 */
export function initNavbar() {
  const navbar     = document.querySelector('.navbar');
  const toggle     = document.querySelector('.navbar__toggle');
  const mobileMenu = document.querySelector('.navbar__mobile-menu');

  if (!navbar) return;

  /* ---- Effet scroll ---- */
  const SCROLL_THRESHOLD = 20;

  function onScroll() {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > SCROLL_THRESHOLD);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // état initial

  /* ---- Menu mobile ---- */
  if (!toggle || !mobileMenu) return;

  let isOpen = false;

  function openMenu() {
    isOpen = true;
    toggle.classList.add('navbar__toggle--open');
    mobileMenu.classList.add('navbar__mobile-menu--open');
    toggle.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    isOpen = false;
    toggle.classList.remove('navbar__toggle--open');
    mobileMenu.classList.remove('navbar__mobile-menu--open');
    toggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    isOpen ? closeMenu() : openMenu();
  });

  // Ferme en cliquant un lien du menu mobile
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Ferme avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu();
      toggle.focus();
    }
  });

  // ARIA initiale
  toggle.setAttribute('aria-controls', mobileMenu.id || 'mobile-menu');
  toggle.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
}
