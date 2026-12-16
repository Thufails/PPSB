(() => {
  'use strict';

  const programs = [
    {
      number: '01',
      id: 'diniyah',
      name: 'Diniyah',
      required: true,
      short: "Membentuk pribadi Qur'ani yang membaca dengan tartil, menghafal, dan beradab.",
      explanation: "Program inti yang wajib diikuti seluruh santri. Santri belajar membaca Al-Qur'an dengan tartil sesuai kaidah tajwid, menghafal, dan menjaga hafalan setiap hari. Santri juga dibina beradab kepada Allah, guru, orang tua, dan sesama.",
      materials: [
        { lead: "Tahsin Al-Qur'an", detail: 'makharijul huruf, sifat huruf, dan hukum tajwid.' },
        { lead: "Tahfidz dan muraja'ah", detail: 'teknik menghafal dan menjaga hafalan harian.' },
        { lead: 'Adab dan karakter', detail: 'adab penuntut ilmu, amanah, kejujuran, dan adab bermedia sosial.' }
      ],
      outcomes: [
        "Membaca Al-Qur'an dengan tartil.",
        'Hafalan minimal 3 juz.',
        'Adab yang baik dalam ibadah dan pergaulan sehari-hari.'
      ]
    },
    {
      number: '02',
      id: 'managerial',
      name: 'Managerial',
      short: 'Belajar merencanakan, mengorganisasi, dan memimpin kegiatan dengan tertib.',
      explanation: 'Santri belajar menyusun rencana, membagi tugas, dan menjalankan sebuah kegiatan sampai selesai. Latihannya langsung lewat organisasi santri dan kepanitiaan kegiatan di asrama.',
      materials: [
        'Dasar manajemen: perencanaan, pengorganisasian, pelaksanaan, dan pengawasan (POAC).',
        'Rapat yang efektif.',
        'Pembagian tugas dalam tim.',
        'Penyusunan laporan pertanggungjawaban kegiatan.'
      ],
      outcomes: [
        'Mampu menyusun rencana kegiatan dengan tujuan, jadwal, dan pembagian tugas.',
        'Setiap santri pernah menjadi penanggung jawab minimal satu kegiatan.',
        'Mampu membuat laporan pertanggungjawaban.'
      ]
    },
    {
      number: '03',
      id: 'bisnis',
      name: 'Bisnis',
      short: 'Belajar melihat peluang dan mengelola usaha yang halal dan berkah.',
      explanation: 'Santri dilatih berpikir seperti pelaku usaha, mulai dari mencari peluang, merancang model bisnis, sampai menghitung keuangan usaha. Praktik lanjutannya berlangsung di ekosistem Sinergi Business Solution (SBS).',
      materials: [
        'Pola pikir wirausaha dan etos kerja dalam Islam.',
        'Mengenali masalah dan peluang usaha di sekitar.',
        'Business Model Canvas dan peta jalan usaha.',
        'Keuangan usaha: modal, biaya, harga pokok, harga jual, dan pencatatan kas.',
        'Usaha yang halal serta transaksi yang dilarang, termasuk riba.'
      ],
      outcomes: [
        'Memiliki satu rancangan usaha lengkap.',
        'Mampu menghitung harga pokok dan harga jual.',
        'Mampu mencatat kas usaha dengan rapi.'
      ]
    },
    {
      number: '04',
      id: 'multimedia',
      name: 'Multimedia',
      short: 'Belajar membuat dan menyiarkan konten dakwah dengan adab.',
      explanation: 'Santri belajar membuat konten foto dan video serta menyiarkan kegiatan secara langsung untuk mendukung dakwah dan kegiatan masjid. Pelajarannya berupa praktik, dengan tetap menjaga etika bermedia.',
      materials: [
        'Dasar pengambilan foto dan video.',
        'Penyuntingan foto dan video.',
        'Siaran langsung (live streaming) di YouTube, misalnya untuk kajian di masjid.',
        'Etika dan adab bermedia dalam berdakwah.'
      ],
      outcomes: [
        'Mampu membuat dan menyunting konten foto dan video.',
        'Mampu mendokumentasikan dan menyiarkan langsung kegiatan masjid.'
      ]
    },
    {
      number: '05',
      id: 'leadership',
      name: 'Leadership',
      short: 'Memimpin diri sendiri dahulu, lalu memimpin orang lain dengan amanah.',
      explanation: 'Kepemimpinan dimulai dari diri sendiri. Santri menyusun visi hidup dan memahami kepemimpinan Islami dari teladan Rasulullah ﷺ dan para sahabat. Pada tahap berikutnya, santri dilatih mengambil keputusan, mengelola proyek dan tim, serta memimpin kegiatan sosial.',
      materials: [
        'Visi, misi, dan target pribadi untuk 24 bulan.',
        'Prinsip kepemimpinan Islami: amanah, musyawarah, adil, dan khidmah.',
        'Teladan kepemimpinan Rasulullah ﷺ dan para sahabat.',
        'Rencana pengembangan diri bulanan, dengan pendampingan murabbi.'
      ],
      outcomes: [
        'Memiliki visi dan rencana pengembangan diri yang jelas.',
        'Mampu menjelaskan prinsip kepemimpinan Islami dengan contoh dari sirah.',
        'Mampu bertanggung jawab atas tugas dan laporan.'
      ]
    },
    {
      number: '06',
      id: 'komunikasi',
      name: 'Komunikasi',
      short: 'Berbicara dan menulis dengan jelas, santun, dan percaya diri.',
      explanation: 'Santri belajar menyampaikan pesan dengan jelas dan santun, baik lisan maupun tulisan. Latihan berbicara dilakukan rutin, termasuk kultum bergilir.',
      materials: [
        'Mendengar aktif dan bertanya dengan baik.',
        'Prinsip perkataan yang benar dan mulia (qaulan sadida dan qaulan karima).',
        'Dasar public speaking.',
        'Menulis pesan dan laporan singkat.',
        'Pada tahap berikutnya: komunikasi profesional dan negosiasi.'
      ],
      outcomes: [
        'Mampu menyampaikan presentasi atau kultum 5 menit dengan runtut.',
        'Mampu menulis pesan dan laporan yang jelas.',
        'Percaya diri berbicara di depan umum.'
      ]
    }
  ];

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cardsContainer = document.querySelector('#program-cards');
  const modal = document.querySelector('#program-modal');
  const dialog = modal?.querySelector('.program-modal-dialog');
  const modalTitle = document.querySelector('#program-modal-title');
  const modalIndex = document.querySelector('#program-modal-index');
  const modalBadge = document.querySelector('#program-modal-badge');
  const modalContent = document.querySelector('#program-modal-content');
  const closeButton = modal?.querySelector('[data-modal-close]');
  let returnFocusTo = null;
  let previousBodyOverflow = '';
  let previousBodyPaddingRight = '';
  let modalClosing = false;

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

  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('pointerdown', (event) => {
    if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
    if (!(event.target instanceof Node)) return;
    if (!navigation?.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });

  const updateScrollState = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  document.querySelector('.footer-bottom a[href="#top"]')?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  const currentYear = document.querySelector('#current-year');
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  const renderCards = () => {
    if (!cardsContainer) return;
    cardsContainer.innerHTML = programs.map((program, index) => `
      <article class="program-card" style="--card-order:${index}" aria-labelledby="program-card-title-${program.id}">
        <div class="program-card-topline">
          <span class="program-card-number">${program.number}</span>
          ${program.required ? '<span class="program-required-badge">WAJIB</span>' : ''}
        </div>
        <h2 id="program-card-title-${program.id}">${program.name}</h2>
        <p class="program-card-description">${program.short}</p>
        <button class="button button-small button-outline" type="button" data-open-program="${program.id}" aria-haspopup="dialog" aria-controls="program-modal">Lihat Penjelasan</button>
      </article>
    `).join('');
  };

  const createList = (items, ordered = false) => {
    const list = document.createElement(ordered ? 'ol' : 'ul');
    items.forEach((item) => {
      const listItem = document.createElement('li');
      if (typeof item === 'string') {
        listItem.textContent = item;
      } else {
        const lead = document.createElement('strong');
        lead.textContent = `${item.lead}: `;
        listItem.append(lead, document.createTextNode(item.detail));
      }
      list.append(listItem);
    });
    return list;
  };

  const addModalSection = (title, content) => {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = title;
    section.append(heading, content);
    modalContent.append(section);
  };

  const openModal = (program, trigger) => {
    if (!modal || !dialog || !modalContent) return;
    returnFocusTo = trigger;
    modalClosing = false;
    modalIndex.textContent = `Program ${program.number}`;
    modalTitle.textContent = program.name;
    modalBadge.hidden = !program.required;
    modalContent.replaceChildren();

    const explanation = document.createElement('p');
    explanation.id = 'program-modal-description';
    explanation.textContent = program.explanation;
    addModalSection('Penjelasan', explanation);
    addModalSection('Materi', createList(program.materials, true));
    addModalSection('Hasil yang Diharapkan', createList(program.outcomes));

    previousBodyOverflow = document.body.style.overflow;
    previousBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';
    document.body.classList.add('program-modal-open');
    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      closeButton?.focus();
    });
  };

  const finishModalClose = () => {
    if (!modal || !modalClosing) return;
    modal.hidden = true;
    modal.classList.remove('is-open');
    document.body.classList.remove('program-modal-open');
    document.body.style.overflow = previousBodyOverflow;
    document.body.style.paddingRight = previousBodyPaddingRight;
    modalClosing = false;
    returnFocusTo?.focus();
    returnFocusTo = null;
  };

  const closeModal = () => {
    if (!modal || modal.hidden || modalClosing) return;
    modalClosing = true;
    modal.classList.remove('is-open');
    if (reduceMotion.matches) {
      finishModalClose();
      return;
    }
    modal.addEventListener('transitionend', (event) => {
      if (event.target === modal && event.propertyName === 'opacity') finishModalClose();
    }, { once: true });
  };

  renderCards();

  cardsContainer?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-program]');
    if (!trigger) return;
    const program = programs.find((item) => item.id === trigger.dataset.openProgram);
    if (program) openModal(program, trigger);
  });

  closeButton?.addEventListener('click', closeModal);
  modal?.querySelector('[data-modal-dismiss]')?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      closeMenu();
      return;
    }
    if (!modal || modal.hidden || event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    document.body.classList.add('program-reveal-ready');
    const cards = cardsContainer?.querySelectorAll('.program-card') || [];
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    cards.forEach((card) => observer.observe(card));
  }
})();
