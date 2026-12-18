/* Keep the current-page marker in sync with the URL on every shared navbar. */
(() => {
  'use strict';

  const navigation = document.querySelector('.site-header .primary-nav');
  if (!navigation) return;

  const pagePath = (pathname) => pathname.toLowerCase()
    .replace(/\/profil\.html$/, '/profile.html')
    .replace(/\/index\.html$/, '/')
    .replace(/\/+$/, '') || '/';
  const current = new URL(window.location.href);

  navigation.querySelectorAll('a').forEach((link) => {
    link.removeAttribute('aria-current');
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || link.matches('.button, .nav-cta, [download]')) return;

    try {
      const destination = new URL(href, current);
      if (destination.origin === current.origin
        && !destination.hash
        && pagePath(destination.pathname) === pagePath(current.pathname)) {
        link.setAttribute('aria-current', 'page');
      }
    } catch {
      // A malformed link must not prevent the remaining navigation from working.
    }
  });
})();
