(() => {
  'use strict';

  const body = document.body;
  const currentPage = body.dataset.page;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const exitDuration = 340;

  const getViewTransitionRule = () => {
    if (!('CSSViewTransitionRule' in window)) return null;
    for (const sheet of document.styleSheets) {
      try {
        const rule = [...sheet.cssRules].find((item) => item instanceof CSSViewTransitionRule && item.navigation === 'auto');
        if (rule) return rule;
      } catch {
        // Ignore stylesheets that are not readable due to cross-origin restrictions.
      }
    }
    return null;
  };

  const hasNativeCrossDocumentTransition = Boolean(getViewTransitionRule());

  const pageFromUrl = (url) => {
    if (url.origin !== window.location.origin) return null;
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (path.endsWith('/pendaftaran.html')) return 'registration';
    if (path.endsWith('/pmb.html')) return 'pmb';
    if (path.endsWith('/index.html') || path === '/') return 'landing';
    return null;
  };

  const pageUrl = (page) => {
    if (page === 'registration') return new URL('pendaftaran.html', window.location.href).href;
    if (page === 'pmb') return new URL('pmb.html', window.location.href).href;
    if (page === 'landing') return new URL('index.html', window.location.href).href;
    return '';
  };

  const shouldAnimateLandingEntry = () => {
    let targetPage = '';
    try {
      targetPage = sessionStorage.getItem('ppsb-page-transition-target') || '';
      if (targetPage === currentPage) sessionStorage.removeItem('ppsb-page-transition-target');
    } catch {
      // Page entry animations still work without sessionStorage.
    }
    const navigationType = performance.getEntriesByType('navigation')[0]?.type;
    return currentPage === 'registration' || currentPage === 'pmb' || targetPage === currentPage || navigationType === 'back_forward';
  };

  if (!reducedMotion.matches && shouldAnimateLandingEntry()) {
    const startEntryAnimation = () => body.classList.add('page-transition-entry');
    if (document.documentElement.classList.contains('preloader-active')) {
      document.addEventListener('ppsb:preloader-hidden', startEntryAnimation, { once: true });
    } else {
      startEntryAnimation();
    }
  }

  window.addEventListener('pageshow', (event) => {
    if (reducedMotion.matches || !event.persisted) return;
    body.classList.remove('page-exiting', 'page-exiting-to-landing', 'page-exiting-to-registration', 'page-exiting-to-pmb');
    body.classList.remove('page-transition-entry');
    window.requestAnimationFrame(() => body.classList.add('page-transition-entry'));
  });

  // Cross-document View Transitions are native on same-origin navigation when
  // the browser recognizes @view-transition. Add direction-specific types on exit.
  window.addEventListener('pageswap', (event) => {
    if (reducedMotion.matches || !event.viewTransition || !event.activation?.destination?.url) return;
    const destination = pageFromUrl(new URL(event.activation.destination.url));
    if (currentPage === 'landing' && destination === 'registration') event.viewTransition.types.add('landing-to-registration');
    if (currentPage === 'registration' && destination === 'landing') event.viewTransition.types.add('registration-to-landing');
    if (currentPage === 'landing' && destination === 'pmb') event.viewTransition.types.add('landing-to-pmb');
    if (currentPage === 'pmb' && destination === 'landing') event.viewTransition.types.add('pmb-to-landing');
    if (currentPage === 'pmb' && destination === 'registration') event.viewTransition.types.add('pmb-to-registration');
  });

  if (reducedMotion.matches || hasNativeCrossDocumentTransition) return;

  document.addEventListener('click', (event) => {
    if (reducedMotion.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor || anchor.target && anchor.target !== '_self' || anchor.hasAttribute('download')) return;

    const destinationUrl = new URL(anchor.href, window.location.href);
    const destinationPage = pageFromUrl(destinationUrl);
    if (!destinationPage || destinationPage === currentPage || destinationUrl.hash && destinationUrl.pathname === window.location.pathname) return;

    event.preventDefault();
    try {
      sessionStorage.setItem('ppsb-page-transition-target', destinationPage);
    } catch {
      // The CSS exit and normal navigation do not depend on sessionStorage.
    }

    body.classList.add('page-exiting');
    body.classList.add(`page-exiting-to-${destinationPage}`);
    window.setTimeout(() => window.location.assign(destinationUrl.href), exitDuration);
  });
})();
