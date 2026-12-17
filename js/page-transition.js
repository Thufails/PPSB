(() => {
  'use strict';

  const body = document.body;
  const root = document.documentElement;
  const currentPage = body.dataset.page || '';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const exitDuration = 220;
  const nativeArrivalKey = 'ppsb-native-page-transition-arrival';

  const pageFromUrl = (url) => {
    if (url.origin !== window.location.origin) return '';
    const path = url.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (path === '/' || path.endsWith('/index.html')) return 'landing';
    if (path.endsWith('/profile.html') || path.endsWith('/profil.html')) return 'profile';
    if (path.endsWith('/program.html')) return 'program';
    if (path.endsWith('/kurikulum.html')) return 'curriculum';
    if (path.endsWith('/kontak.html')) return 'contact';
    if (path.endsWith('/pmb.html')) return 'pmb';
    if (path.endsWith('/pendaftaran.html')) return 'registration';
    return '';
  };

  const hasNativeCrossDocumentTransition = () => {
    if (!('CSSViewTransitionRule' in window)) return false;
    for (const sheet of document.styleSheets) {
      try {
        const rules = [...sheet.cssRules];
        if (rules.some((rule) => rule instanceof CSSViewTransitionRule && rule.navigation === 'auto')) return true;
      } catch {
        // Ignore stylesheets that are not readable due to cross-origin restrictions.
      }
    }
    return false;
  };

  const nativeTransitionsAvailable = hasNativeCrossDocumentTransition();

  const saveNativeArrival = (page) => {
    if (!page) return;
    try {
      sessionStorage.setItem(nativeArrivalKey, JSON.stringify({ page, time: Date.now() }));
    } catch {
      // The browser transition remains functional when storage is unavailable.
    }
  };

  let nativeArrival = false;
  if (nativeTransitionsAvailable) {
    try {
      const arrival = JSON.parse(sessionStorage.getItem(nativeArrivalKey) || 'null');
      if (arrival?.page === currentPage && Date.now() - arrival.time < 10000) nativeArrival = true;
      if (arrival) sessionStorage.removeItem(nativeArrivalKey);
    } catch {
      // Continue without the optional transition coordination marker.
    }
  }

  const startEntrance = () => {
    if (reducedMotion.matches) return;
    // The landing page owns its entrance in main.js, including its typewriter.
    if (currentPage === 'landing') return;
    if (nativeArrival && !root.classList.contains('preloader-active')) return;
    body.classList.add('page-transition-entry');
  };

  if (root.classList.contains('preloader-active')) {
    document.addEventListener('ppsb:preloader-hidden', startEntrance, { once: true });
  } else {
    startEntrance();
  }

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    // Restore the cached page without leaving an exit state or replaying entrance.
    body.classList.remove('page-exiting', 'page-transition-entry');
  });

  window.addEventListener('pageswap', (event) => {
    if (!event.viewTransition || !event.activation?.destination?.url) return;
    if (body.classList.contains('page-exiting')) {
      event.viewTransition.skipTransition();
      return;
    }
    if (reducedMotion.matches) return;
    const destination = pageFromUrl(new URL(event.activation.destination.url));
    if (destination && destination !== currentPage) saveNativeArrival(destination);
  });

  document.addEventListener('click', (event) => {
    if (reducedMotion.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || body.classList.contains('page-exiting')) return;

    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor || (anchor.target && anchor.target.toLowerCase() !== '_self') || anchor.hasAttribute('download') || anchor.relList.contains('external')) return;

    let destinationUrl;
    try {
      destinationUrl = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }

    const destinationPage = pageFromUrl(destinationUrl);
    if (!destinationPage || destinationPage === currentPage) return;
    if (destinationUrl.hash && destinationUrl.pathname === window.location.pathname) return;

    if (nativeTransitionsAvailable) {
      saveNativeArrival(destinationPage);
      return;
    }

    event.preventDefault();
    body.classList.add('page-exiting');
    window.setTimeout(() => window.location.assign(destinationUrl.href), exitDuration);
  });
})();
