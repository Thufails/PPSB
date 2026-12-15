(() => {
  'use strict';

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sessionMarker = 'ppsb-home-preloader-seen';

  // Show the shared loader only on the first homepage visit in this tab session.
  try {
    if (window.sessionStorage.getItem(sessionMarker) === '1') return;
    window.sessionStorage.setItem(sessionMarker, '1');
  } catch {
    // Continue with the first-visit loader when browser storage is unavailable.
  }

  const minimumDisplayMs = 1500;
  const displayStartedAt = performance.now();
  let minimumDisplayMet = false;
  let pageLoadComplete = document.readyState === 'complete';
  let exitStarted = false;

  // This file is loaded synchronously in <head>, before the page body is parsed.
  // If it fails to load, the loader stays hidden and the document remains usable.
  root.classList.add('preloader-active');
  document.addEventListener('DOMContentLoaded', () => {
    document.body?.setAttribute('aria-busy', 'true');
  }, { once: true });

  const finishLoading = () => {
    if (exitStarted) return;
    exitStarted = true;

    const loader = document.querySelector('.site-preloader');
    document.body?.setAttribute('aria-busy', 'false');

    if (!loader) {
      root.classList.remove('preloader-active');
      document.dispatchEvent(new Event('ppsb:preloader-hidden'));
      return;
    }

    const removeLoader = () => {
      loader.remove();
      root.classList.remove('preloader-active', 'preloader-leaving');
      document.dispatchEvent(new Event('ppsb:preloader-hidden'));
    };

    if (prefersReducedMotion.matches) {
      removeLoader();
      return;
    }

    const transitionDurations = getComputedStyle(loader).transitionDuration
      .split(',')
      .map((duration) => Number.parseFloat(duration) || 0);
    if (Math.max(...transitionDurations) === 0) {
      removeLoader();
      return;
    }

    root.classList.add('preloader-leaving');
    loader.addEventListener('transitionend', (event) => {
      if (event.target === loader && event.propertyName === 'opacity') removeLoader();
    });
  };

  const maybeFinishLoading = () => {
    if (minimumDisplayMet && pageLoadComplete) finishLoading();
  };

  window.setTimeout(() => {
    minimumDisplayMet = true;
    maybeFinishLoading();
  }, Math.max(0, minimumDisplayMs - (performance.now() - displayStartedAt)));

  if (pageLoadComplete) {
    maybeFinishLoading();
  } else {
    window.addEventListener('load', () => {
      pageLoadComplete = true;
      maybeFinishLoading();
    }, { once: true });
  }
})();
