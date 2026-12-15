(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const brandLink = siteHeader?.querySelector('.brand[href="#top"]');
  const heroSection = document.querySelector('.hero');

  const startHeroEntrance = () => {
    const heading = heroSection?.querySelector('#hero-title');
    const eyebrow = heroSection?.querySelector('.eyebrow');
    if (!heading || heading.dataset.entranceStarted === 'true') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;
    heading.dataset.entranceStarted = 'true';

    const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
    const nextFrame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));
    const reveal = (element) => element?.classList.add('is-entrance-visible');

    const animate = async () => {
      try {
        document.body.classList.add('hero-entrance-active');

        const textNodes = [];
        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        const characters = [];
        textNodes.forEach((textNode) => {
          const fragment = document.createDocumentFragment();
          Array.from(textNode.nodeValue).forEach((character) => {
            const span = document.createElement('span');
            span.className = 'hero-title-character';
            span.setAttribute('aria-hidden', 'true');
            span.textContent = character;
            fragment.append(span);
            characters.push(span);
          });
          textNode.replaceWith(fragment);
        });

        heading.classList.add('hero-title-typing');
        await nextFrame();
        reveal(eyebrow);
        await wait(440);
        reveal(heading);
        await wait(330);

        for (const character of characters) {
          if (reducedMotion.matches) {
            characters.forEach((item) => item.classList.add('is-typed'));
            break;
          }
          heading.querySelector('.is-current')?.classList.remove('is-current');
          character.classList.add('is-typed', 'is-current');
          await wait(/[.!?]/.test(character.textContent) ? 95 : 34);
        }

        heading.querySelector('.is-current')?.classList.remove('is-current');
        await wait(160);
        reveal(heroSection.querySelector('.hero-intro'));
        await wait(320);
        reveal(heroSection.querySelector('.hero-actions'));
        await wait(240);
        reveal(heroSection.querySelector('.hero-facts'));
        await wait(450);
        document.body.classList.remove('hero-entrance-active');
        heading.classList.remove('hero-title-typing');
      } catch {
        // Restore the complete headline and visible content if animation setup fails.
        document.body.classList.remove('hero-entrance-active');
        heading.classList.remove('hero-title-typing');
      }
    };

    animate();
  };

  if (document.documentElement.classList.contains('preloader-active')) {
    document.addEventListener('ppsb:preloader-hidden', startHeroEntrance, { once: true });
  } else {
    startHeroEntrance();
  }

  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Buka navigasi');
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Buka navigasi' : 'Tutup navigasi');
    navigation?.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  document.addEventListener('pointerdown', (event) => {
    if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
    if (!(event.target instanceof Node)) return;
    if (!navigation?.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });

  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  brandLink?.addEventListener('click', (event) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // Keep one FAQ answer open at a time for a compact, readable accordion.
  const faqItems = [...document.querySelectorAll('.faq-list details')];
  faqItems.forEach((item) => item.addEventListener('toggle', () => {
    if (item.open) faqItems.filter((other) => other !== item).forEach((other) => { other.open = false; });
  }));

  const revealTargets = document.querySelectorAll(
    '.intro-grid, .intro-ribbon, .timeline-item, .outcome-list article, .scholarship-emblem, .scholarship-copy, .facility-card, .faq-list details',
  );
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.body.classList.add('reveal-ready');
    revealTargets.forEach((target) => {
      target.classList.add('reveal');
      revealObserver.observe(target);
    });
  }

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', scrollY > 24);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  const footerTopLink = document.querySelector('.footer-bottom a[href="#top"]');
  footerTopLink?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const currentYear = document.querySelector('#current-year');
  if (currentYear) currentYear.textContent = new Date().getFullYear();
})();
