(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const brandLink = siteHeader?.querySelector('.brand[href="#top"]');

  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Buka navigasi');
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    navigation?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });

  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  brandLink?.addEventListener('click', (event) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
  document.addEventListener('pointerdown', (event) => {
    if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
    if (!(event.target instanceof Node)) return;
    if (!navigation?.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const updateScrollState = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  const footerTopLink = document.querySelector('.footer-bottom a[href="#top"]');
  footerTopLink?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  const initialForm = document.querySelector('.pmb-initial-form');
  const whatsappApplyLink = initialForm?.querySelector('.pmb-whatsapp-apply');
  whatsappApplyLink?.addEventListener('click', (event) => {
    if (!initialForm.reportValidity()) {
      event.preventDefault();
      return;
    }

    const formData = new FormData(initialForm);
    const message = [
      'Assalamu’alaikum, tim PPSB.',
      'Saya ingin mendapatkan informasi pendaftaran santri baru. Berikut data awal saya:',
      `Nama Lengkap: ${formData.get('nama-lengkap').trim()}`,
      `Usia: ${formData.get('usia').trim()} tahun`,
      `Asal Kota: ${formData.get('asal-kota').trim()}`,
      `Email: ${formData.get('email').trim()}`,
      `No. WhatsApp: ${formData.get('whatsapp').trim()}`,
      'Mohon informasi selanjutnya. Terima kasih.',
    ].join('\n');

    whatsappApplyLink.href = `https://wa.me/6285895207715?text=${encodeURIComponent(message)}`;
  });

  const revealTargets = document.querySelectorAll(
    '.pmb-centered-heading, .pmb-section-heading, .pmb-admin-heading, .pmb-form-heading, .pmb-why-card, .pmb-intro-inner, .pmb-program-card, .pmb-stepper li, .pmb-requirement-card, .pmb-official-form, .pmb-initial-form-wrap, .pmb-final-inner',
  );
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    document.body.classList.add('pmb-reveal-ready');
    revealTargets.forEach((target) => target.classList.add('pmb-reveal'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((target) => revealObserver.observe(target));
  }

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
