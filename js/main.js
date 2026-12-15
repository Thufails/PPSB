(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const brandLink = siteHeader?.querySelector('.brand[href="#top"]');
  const hero = document.querySelector('.hero');

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
  const nextFrame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));

  const typeText = (textNode, text, speed = 74) => new Promise((resolve) => {
    let index = 0;
    const typeNextCharacter = () => {
      if (motionPreference.matches || index >= text.length) {
        textNode.textContent = text;
        resolve();
        return;
      }
      textNode.textContent = text.slice(0, ++index);
      window.setTimeout(typeNextCharacter, speed);
    };
    window.setTimeout(typeNextCharacter, speed);
  });

  const playHeroEntrance = async () => {
    if (!hero || motionPreference.matches) return;

    const heading = hero.querySelector('#hero-title');
    const emphasis = heading?.querySelector('em');
    const firstLine = heading && [...heading.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (!heading || !emphasis || !firstLine) return;

    const firstLineText = firstLine.textContent;
    const secondLineText = emphasis.textContent;
    heading.style.minHeight = `${heading.getBoundingClientRect().height}px`;
    firstLine.textContent = '';
    emphasis.textContent = '';
    hero.classList.add('entrance-enabled');
    siteHeader?.classList.add('entrance-enabled');

    await nextFrame();
    hero.classList.add('background-entered');
    siteHeader?.classList.add('entrance-visible');

    await wait(180);
    hero.querySelector('.hero-copy > .eyebrow')?.classList.add('entrance-visible');
    await wait(560);

    heading.classList.add('entrance-visible');
    await typeText(firstLine, firstLineText);
    await wait(130);
    await typeText(emphasis, secondLineText);

    await wait(160);
    hero.querySelector('.hero-intro')?.classList.add('entrance-visible');
    await wait(180);
    hero.querySelector('.hero-actions')?.classList.add('entrance-visible');
    await wait(180);
    hero.querySelector('.hero-facts')?.classList.add('entrance-visible');
    await wait(850);
    heading.style.removeProperty('min-height');
  };

  if (document.documentElement.classList.contains('preloader-active')) {
    document.addEventListener('ppsb:preloader-hidden', playHeroEntrance, { once: true });
  } else {
    playHeroEntrance();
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
    '.intro-grid, .intro-ribbon, .timeline-item, .learning-card, .outcome-list article, .requirements-list li, .scholarship-emblem, .scholarship-copy, .facility-card, .faq-list details',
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
