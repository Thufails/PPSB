(() => {
  'use strict';
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const header = document.querySelector('.site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const closeMenu = () => {
    button?.setAttribute('aria-expanded', 'false');
    button?.setAttribute('aria-label', 'Buka navigasi');
    nav?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  button?.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    nav?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('pointerdown', (event) => {
    if (button?.getAttribute('aria-expanded') === 'true' && event.target instanceof Node && !nav?.contains(event.target) && !button.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
  document.querySelector('.footer-bottom a[href="#top"]')?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const items = document.querySelectorAll('.pillar-summary-card, .pillar-detail-inner');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    items.forEach((item) => { item.classList.add('program-reveal'); observer.observe(item); });
    document.body.classList.add('program-reveal-ready');
    document.querySelectorAll('.pillar-link').forEach((link) => link.addEventListener('click', () => {
      const target = document.getElementById(link.hash.slice(1));
      target?.querySelectorAll('.program-reveal').forEach((item) => { item.classList.add('is-visible'); observer.unobserve(item); });
    }));
  }
})();
