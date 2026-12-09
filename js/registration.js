(() => {
  'use strict';

  // TODO: Set the deployed Apps Script Web App URL after the backend contract is ready.
  // This frontend deliberately does not claim success while this value is empty.
  const CONFIG = {
    appsScriptEndpoint: '',
    whatsappNumber: '6285895207715', // TODO PPSB: Confirm this number for registration follow-up before launch.
    maxFileBytes: 5 * 1024 * 1024,
    documentTypes: ['application/pdf', 'image/jpeg', 'image/png'],
    photoTypes: ['image/jpeg', 'image/png'],
    wilayahBaseUrl: 'https://www.emsifa.com/api-wilayah-indonesia/v2',
  };

  const form = document.querySelector('#registration-form');
  if (!form) return;

  const steps = [...form.querySelectorAll('.form-step')];
  const stepNavItems = [...document.querySelectorAll('[data-step-nav]')];
  const progressBar = document.querySelector('#progress-bar');
  const progressTrack = document.querySelector('.progress-track');
  const progressLabel = document.querySelector('#progress-label');
  const globalErrorMessage = document.querySelector('[data-global-error-message]');
  const errorStageLinks = document.querySelector('[data-error-stage-links]');
  const backButton = document.querySelector('#back-button');
  const nextButton = document.querySelector('#next-button');
  const submitButton = document.querySelector('#submit-button');
  const footerHint = document.querySelector('#form-footer-hint');
  const globalError = document.querySelector('#global-error');
  const submissionStatus = document.querySelector('#submission-status');
  const successView = document.querySelector('#success-view');
  const regionCache = new Map();
  let activeStep = 0;
  let sending = false;
  let validationAttempted = false;

  document.querySelector('#current-year').textContent = new Date().getFullYear();
  steps.forEach((step) => step.querySelector('h2')?.setAttribute('tabindex', '-1'));

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const clearGlobalError = () => {
    globalErrorMessage.textContent = '';
    errorStageLinks.replaceChildren();
    globalError.hidden = true;
  };

  const setStage = (index, { focus = true, scroll = true } = {}) => {
    activeStep = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== activeStep;
      step.classList.toggle('is-active', stepIndex === activeStep);
    });

    stepNavItems.forEach((item, stepIndex) => {
      item.classList.toggle('is-active', stepIndex === activeStep);
      if (stepIndex === activeStep) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });

    const progress = ((activeStep + 1) / steps.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressTrack.setAttribute('aria-valuenow', String(activeStep + 1));
    progressLabel.textContent = `Tahap ${activeStep + 1} dari ${steps.length}`;
    backButton.hidden = activeStep === 0;
    nextButton.hidden = activeStep === steps.length - 1;
    submitButton.hidden = activeStep !== steps.length - 1;
    footerHint.hidden = activeStep === steps.length - 1;

    if (activeStep === 4) renderReview();
    updateStepStatuses();
    if (focus) window.requestAnimationFrame(() => steps[activeStep].querySelector('h2')?.focus({ preventScroll: true }));
    if (scroll) {
      const top = document.querySelector('.form-area').getBoundingClientRect().top + window.scrollY - 14;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const resetSelect = (select, placeholder, disabled = true) => {
    select.replaceChildren(new Option(placeholder, ''));
    select.disabled = disabled;
    select.value = '';
  };

  const getRegionUrl = (level, parentId = '') => {
    const paths = {
      province: '/provinces.json',
      regency: `/regencies/${encodeURIComponent(parentId)}.json`,
      district: `/districts/${encodeURIComponent(parentId)}.json`,
      village: `/villages/${encodeURIComponent(parentId)}.json`,
    };
    return `${CONFIG.wilayahBaseUrl}${paths[level]}`;
  };

  const fetchRegionData = async (url) => {
    if (!regionCache.has(url)) {
      const request = fetch(url, { headers: { Accept: 'application/json' } })
        .then(async (response) => {
          if (!response.ok) throw new Error(`Layanan wilayah merespons ${response.status}.`);
          const payload = await response.json();
          if (!Array.isArray(payload?.data)) throw new Error('Format data wilayah tidak dikenali.');
          return payload.data;
        })
        .catch((error) => {
          regionCache.delete(url);
          throw error;
        });
      regionCache.set(url, request);
    }
    return regionCache.get(url);
  };

  const initRegionGroup = (group) => {
    const selects = Object.fromEntries(['province', 'regency', 'district', 'village'].map((level) => [
      level,
      group.querySelector(`[data-region="${level}"]`),
    ]));
    const message = group.querySelector('.region-message');
    const retryButton = group.querySelector('.region-retry');
    const placeholders = {
      province: 'Pilih provinsi',
      regency: 'Pilih kabupaten/kota',
      district: 'Pilih kecamatan',
      village: 'Pilih desa/kelurahan',
    };
    let requestVersion = 0;
    let selectedParent = null;

    const setMessage = (text = '', isError = false) => {
      message.textContent = text;
      message.classList.toggle('is-error', isError);
    };

    const populate = (select, items, placeholder) => {
      const options = [new Option(placeholder, '')];
      items.forEach((item) => options.push(new Option(item.name, String(item.id))));
      select.replaceChildren(...options);
      select.disabled = false;
    };

    const load = async (level, parentId = '') => {
      const select = selects[level];
      const version = ++requestVersion;
      selectedParent = parentId || 'root';
      select.disabled = true;
      select.replaceChildren(new Option('Memuat wilayah…', ''));
      retryButton.hidden = true;
      setMessage('Memuat pilihan wilayah…');
      try {
        const data = await fetchRegionData(getRegionUrl(level, parentId));
        if (version !== requestVersion || selectedParent !== (parentId || 'root')) return;
        populate(select, data, placeholders[level]);
        setMessage('');
      } catch (error) {
        if (version !== requestVersion) return;
        select.replaceChildren(new Option('Data wilayah belum tersedia', ''));
        select.disabled = true;
        setMessage(`${error.message} Periksa koneksi lalu coba lagi.`, true);
        retryButton.hidden = false;
      }
    };

    const clearChildren = (fromLevel) => {
      requestVersion += 1;
      selectedParent = null;
      const levels = ['province', 'regency', 'district', 'village'];
      const start = levels.indexOf(fromLevel) + 1;
      levels.slice(start).forEach((level) => resetSelect(selects[level], placeholders[level]));
    };

    selects.province.addEventListener('change', () => {
      clearChildren('province');
      if (selects.province.value) load('regency', selects.province.value);
      else setMessage('');
    });
    selects.regency.addEventListener('change', () => {
      clearChildren('regency');
      if (selects.regency.value) load('district', selects.regency.value);
      else setMessage('');
    });
    selects.district.addEventListener('change', () => {
      clearChildren('district');
      if (selects.district.value) load('village', selects.district.value);
      else setMessage('');
    });
    retryButton.addEventListener('click', () => {
      if (selects.province.options.length <= 1 && !selects.province.value) load('province');
      else if (selects.province.value && !selects.regency.value) load('regency', selects.province.value);
      else if (selects.regency.value && !selects.district.value) load('district', selects.regency.value);
      else if (selects.district.value && !selects.village.value) load('village', selects.district.value);
    });
    return { loadProvince: () => load('province') };
  };

  const regionGroups = [...document.querySelectorAll('[data-region-group]')];
  const regionControllers = new Map(regionGroups.map((group) => [group.dataset.regionGroup, initRegionGroup(group)]));
  regionControllers.get('student')?.loadProvince();

  const addressSame = form.elements.namedItem('guardianAddressSame');
  const guardianAddressSection = document.querySelector('[data-guardian-address]');
  const guardianAddressControls = [...guardianAddressSection.querySelectorAll('input,textarea,select')];
  const syncGuardianAddress = () => {
    const same = addressSame.checked;
    guardianAddressSection.hidden = same;
    guardianAddressControls.forEach((control) => {
      control.disabled = same;
      control.required = !same && control.name !== 'guardianPostalCode';
    });
    if (!same && !guardianAddressSection.dataset.initialized) {
      guardianAddressSection.dataset.initialized = 'true';
      regionControllers.get('guardian')?.loadProvince();
    }
  };
  addressSame.addEventListener('change', syncGuardianAddress);
  syncGuardianAddress();

  const fileExtension = (file) => file.name.split('.').pop()?.toLowerCase() || '';
  const fileTypeAllowed = (file, input) => {
    const photoOnly = input.dataset.imageOnly === 'true';
    const allowedTypes = photoOnly ? CONFIG.photoTypes : CONFIG.documentTypes;
    const allowedExtensions = photoOnly ? ['jpg', 'jpeg', 'png'] : ['pdf', 'jpg', 'jpeg', 'png'];
    return allowedTypes.includes(file.type) || allowedExtensions.includes(fileExtension(file));
  };

  const clearPreview = (slot) => {
    const preview = slot.querySelector('[data-file-preview]');
    const oldUrl = preview.dataset.objectUrl;
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    delete preview.dataset.objectUrl;
    preview.replaceChildren();
    preview.hidden = true;
  };

  const refreshFileSlot = (input) => {
    const slot = input.closest('.file-slot');
    const file = input.files?.[0];
    const meta = slot.querySelector('[data-file-meta]');
    const removeButton = slot.querySelector('.remove-file');
    const preview = slot.querySelector('[data-file-preview]');
    clearPreview(slot);
    if (!file) {
      meta.textContent = 'Belum ada file';
      removeButton.hidden = true;
      return;
    }
    meta.textContent = `${file.name} · ${formatFileSize(file.size)}`;
    removeButton.hidden = false;
    if (file.type.startsWith('image/') || ['jpg', 'jpeg', 'png'].includes(fileExtension(file))) {
      const url = URL.createObjectURL(file);
      preview.dataset.objectUrl = url;
      const image = document.createElement('img');
      image.src = url;
      image.alt = `Pratinjau ${input.dataset.fileLabel || file.name}`;
      preview.append(image);
      preview.hidden = false;
    }
  };

  form.querySelectorAll('input[type="file"]').forEach((input) => {
    const slot = input.closest('.file-slot');
    const uploadCard = input.closest('.upload-card');
    input.addEventListener('change', () => {
      uploadCard.classList.remove('has-error');
      uploadCard.querySelector('.upload-error').textContent = '';
      const file = input.files?.[0];
      if (!file) return refreshFileSlot(input);
      let reason = '';
      if (file.size > CONFIG.maxFileBytes) reason = 'Ukuran file melebihi batas 5 MB.';
      else if (!fileTypeAllowed(file, input)) reason = 'Format file tidak sesuai dengan jenis dokumen ini.';
      if (reason) {
        input.value = '';
        refreshFileSlot(input);
        uploadCard.classList.add('has-error');
        uploadCard.querySelector('.upload-error').textContent = reason;
        input.focus();
        return;
      }
      refreshFileSlot(input);
    });
    slot.querySelector('.remove-file').addEventListener('click', () => {
      input.value = '';
      refreshFileSlot(input);
      uploadCard.classList.remove('has-error');
      uploadCard.querySelector('.upload-error').textContent = '';
      input.focus();
    });
  });

  const normalizePhone = (value) => value.replace(/[\s().-]/g, '').replace(/^\+/, '');
  const isValidPhone = (value) => /^(?:0\d{8,13}|62\d{8,13})$/.test(normalizePhone(value));
  const fieldLabel = (control) => {
    const label = control.closest('.field')?.querySelector(':scope > span:first-child')
      || control.closest('.file-slot')?.querySelector(':scope > span:first-child');
    return label?.textContent.replace(/\*/g, '').replace(/\s+/g, ' ').trim() || control.name || 'Bagian ini';
  };

  const getStageIssues = (stepIndex) => {
    const issues = [];
    const addIssue = (message, control = null, card = null, label = '') => {
      issues.push({ stepIndex, message, control, card, label: label || (control ? fieldLabel(control) : 'Bagian ini') });
    };
    const stage = steps[stepIndex];

    [...stage.querySelectorAll('input, select, textarea')].forEach((control) => {
      if (control.disabled || control.type === 'file' || control.name === 'gender') return;
      if (!control.checkValidity()) addIssue(control.validationMessage || 'Periksa kembali bagian ini.', control);
    });

    if (stepIndex === 0) {
      const nik = form.elements.namedItem('nik');
      if (nik.value.trim() && !/^\d{16}$/.test(nik.value.trim())) addIssue('NIK harus terdiri dari 16 digit angka.', nik);
      const email = form.elements.namedItem('studentEmail');
      const emailValue = email.value.trim();
      if (emailValue && emailValue !== '-' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) addIssue('Masukkan alamat email yang valid atau kosongkan kolom ini.', email);
      const phone = form.elements.namedItem('studentPhone');
      if (phone.value.trim() && !isValidPhone(phone.value)) addIssue('Masukkan nomor WhatsApp calon santri yang valid.', phone);

      stage.querySelectorAll('select[data-region]').forEach((select) => {
        if (select.disabled && !select.value) addIssue('Pilih wilayah. Jika pilihan belum tersedia, coba muat ulang data wilayah.', select);
      });
    }

    if (stepIndex === 1) {
      const contacts = ['fatherPhone', 'motherPhone', 'guardianPhone'].map((name) => form.elements.namedItem(name));
      const anyContact = contacts.some((input) => input.value.trim() && input.value.trim() !== '-');
      if (!anyContact) addIssue('Isi minimal satu nomor WhatsApp ayah, ibu, atau wali yang dapat dihubungi.', contacts[0], null, 'Kontak orang tua/wali');
      contacts.forEach((input) => {
        if (input.value.trim() && input.value.trim() !== '-' && !isValidPhone(input.value)) addIssue('Masukkan nomor WhatsApp yang valid.', input);
      });

      if (!addressSame.checked) {
        stage.querySelector('[data-guardian-address]')?.querySelectorAll('select[data-region]').forEach((select) => {
          if (select.disabled && !select.value) addIssue('Pilih wilayah alamat orang tua/wali. Jika pilihan belum tersedia, coba muat ulang data wilayah.', select);
        });
      }
    }

    if (stepIndex === 2) {
      ['schoolStartYear', 'schoolGraduationYear'].forEach((name) => {
        const input = form.elements.namedItem(name);
        const value = input.value.trim();
        if (value && value !== '-' && !/^\d{4}$/.test(value)) addIssue('Masukkan tahun dengan 4 digit atau kosongkan kolom ini.', input);
      });
    }

    if (stepIndex === 3) {
      stage.querySelectorAll('input[type="file"]').forEach((input) => {
        const file = input.files?.[0];
        if (!file) return;
        if (file.size > CONFIG.maxFileBytes) addIssue('Ukuran file melebihi batas 5 MB.', input, input.closest('.upload-card'));
        else if (!fileTypeAllowed(file, input)) addIssue('Format file tidak sesuai dengan jenis dokumen ini.', input, input.closest('.upload-card'));
      });

      const groups = [
        { selector: '[data-upload-group="identity"]', names: ['fileKk', 'fileKtp'], message: 'Unggah minimal satu dokumen identitas: KK atau KTP.' },
        { selector: '[data-upload-group="educationDocs"]', names: ['fileDiploma', 'fileSkl'], message: 'Unggah minimal satu bukti pendidikan: ijazah atau SKL.' },
        { selector: '[data-upload-group="photo"]', names: ['filePhoto'], message: 'Pas foto wajib diunggah.' },
        { selector: '[data-upload-group="birthCertificate"]', names: ['fileBirthCertificate'], message: 'Akta kelahiran wajib diunggah.' },
      ];
      groups.forEach(({ selector, names, message }) => {
        const card = stage.querySelector(selector);
        const hasValidFile = names.some((name) => {
          const input = form.elements.namedItem(name);
          const file = input.files?.[0];
          return file && file.size <= CONFIG.maxFileBytes && fileTypeAllowed(file, input);
        });
        if (!hasValidFile) addIssue(message, card.querySelector('input[type="file"]'), card, card.querySelector('h3')?.textContent.replace(/\*/g, '').trim());
      });
    }

    if (stepIndex === 4) {
      const truth = form.elements.namedItem('consentTruth');
      const privacy = form.elements.namedItem('consentPrivacy');
      if (!truth.checked) addIssue('Setujui pernyataan kebenaran data.', truth, null, 'Persetujuan kebenaran data');
      if (!privacy.checked) addIssue('Setujui pemrosesan data pribadi.', privacy, null, 'Persetujuan data pribadi');
    }

    return issues;
  };

  const getAllValidationIssues = () => steps.flatMap((_, index) => getStageIssues(index));

  const stageHasData = (stepIndex) => {
    const stage = steps[stepIndex];
    const hasTextOrChoice = [...stage.querySelectorAll('input, select, textarea')].some((control) => {
      if (control.disabled || control.type === 'file' || control.name === 'gender' || control.name === 'guardianAddressSame') return false;
      if (control.type === 'checkbox') return control.checked;
      const value = control.value.trim();
      return value !== '' && value !== '-';
    });
    const hasFile = [...stage.querySelectorAll('input[type="file"]')].some((input) => input.files?.length);
    return hasTextOrChoice || hasFile;
  };

  const updateStepStatuses = () => {
    stepNavItems.forEach((item, stepIndex) => {
      const hasData = stageHasData(stepIndex);
      const hasIssues = getStageIssues(stepIndex).length > 0;
      const status = !hasData ? 'empty' : hasIssues ? 'incomplete' : 'complete';
      const statusText = status === 'empty' ? 'Belum diisi' : status === 'incomplete' ? 'Perlu dilengkapi' : 'Lengkap';
      const shortStatusText = status === 'empty' ? 'Belum' : status === 'incomplete' ? 'Belum lengkap' : 'Lengkap';
      item.classList.toggle('is-empty', status === 'empty');
      item.classList.toggle('has-data', hasData);
      item.classList.toggle('is-incomplete', status === 'incomplete');
      item.classList.toggle('is-complete', status === 'complete');
      item.querySelector('[data-step-status]').textContent = window.matchMedia('(max-width: 820px)').matches ? shortStatusText : statusText;
      const title = item.querySelector('strong').textContent;
      item.setAttribute('aria-label', `Tahap ${stepIndex + 1}, ${title}. Status: ${statusText}.`);
      item.title = statusText;
    });
  };

  const renderValidationFeedback = (issues) => {
    form.querySelectorAll('[aria-invalid="true"]').forEach((control) => control.removeAttribute('aria-invalid'));
    const invalidControls = new Set(issues.map((issue) => issue.control).filter(Boolean));
    invalidControls.forEach((control) => control.setAttribute('aria-invalid', 'true'));

    form.querySelectorAll('.upload-card').forEach((card) => {
      const cardIssues = issues.filter((issue) => issue.card === card);
      card.classList.toggle('has-error', cardIssues.length > 0);
      card.querySelector('.upload-error').textContent = [...new Set(cardIssues.map((issue) => issue.message))].join(' ');
    });
    const contactIssue = issues.find((issue) => issue.stepIndex === 1 && issue.label === 'Kontak orang tua/wali');
    document.querySelector('[data-validation-summary]').textContent = contactIssue?.message || '';

    if (!issues.length) {
      clearGlobalError();
      return;
    }

    globalErrorMessage.textContent = 'Masih ada data yang perlu dilengkapi sebelum pendaftaran dapat dikirim. Buka tahap berikut untuk memeriksa:';
    errorStageLinks.replaceChildren();
    const stageGroups = [...new Set(issues.map((issue) => issue.stepIndex))];
    stageGroups.forEach((stepIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.goStep = String(stepIndex);
      const title = stepNavItems[stepIndex].querySelector('strong').textContent;
      const issueCount = issues.filter((issue) => issue.stepIndex === stepIndex).length;
      button.textContent = `Tahap ${stepIndex + 1} — ${title} (${issueCount})`;
      errorStageLinks.append(button);
    });
    globalError.hidden = false;
  };

  const focusIssue = (issue) => {
    const target = issue.control || issue.card?.querySelector('input[type="file"]');
    if (!target) return;
    if (target.willValidate && !target.checkValidity()) target.reportValidity();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const valueOf = (name) => {
    const control = form.elements.namedItem(name);
    if (!control) return '';
    if (control.type === 'checkbox') return control.checked;
    if (control.tagName === 'SELECT') return control.value ? control.selectedOptions[0].textContent : '';
    return control.value.trim();
  };

  const fieldValue = (name) => {
    const value = valueOf(name);
    return value === '' ? 'Belum diisi' : value;
  };

  const makeReviewCard = (title, stepIndex, rows) => {
    const article = document.createElement('article');
    article.className = 'review-card';
    const header = document.createElement('header');
    header.className = 'review-card-header';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.textContent = 'Ubah data';
    edit.addEventListener('click', () => setStage(stepIndex));
    header.append(heading, edit);
    const body = document.createElement('dl');
    body.className = 'review-card-body';
    rows.forEach(({ label, value, wide = false }) => {
      const item = document.createElement('div');
      item.className = `review-item${wide ? ' review-item-wide' : ''}`;
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = String(value || 'Belum diisi');
      item.append(dt, dd);
      body.append(item);
    });
    article.append(header, body);
    return article;
  };

  const fileReviewValue = (names) => names.map((name) => {
    const input = form.elements.namedItem(name);
    const file = input.files?.[0];
    return file ? `${input.dataset.fileLabel}: ${file.name} (${formatFileSize(file.size)})` : null;
  }).filter(Boolean).join('\n') || 'Belum diunggah';

  const renderReview = () => {
    const review = document.querySelector('#review-list');
    review.replaceChildren();
    const studentAddress = [
      valueOf('studentAddress'), valueOf('studentVillage'), valueOf('studentDistrict'),
      valueOf('studentRegency'), valueOf('studentProvince'), valueOf('studentPostalCode'),
    ].filter(Boolean).join(', ');
    const guardianAddress = addressSame.checked
      ? 'Sama dengan alamat calon santri'
      : [valueOf('guardianAddress'), valueOf('guardianVillage'), valueOf('guardianDistrict'), valueOf('guardianRegency'), valueOf('guardianProvince'), valueOf('guardianPostalCode')].filter(Boolean).join(', ');

    review.append(
      makeReviewCard('Data diri calon santri', 0, [
        { label: 'Nama lengkap', value: fieldValue('studentName') },
        { label: 'NIK', value: fieldValue('nik') },
        { label: 'Jenis kelamin', value: 'Laki-laki' },
        { label: 'Tempat lahir', value: fieldValue('birthPlace') },
        { label: 'Tanggal lahir', value: fieldValue('birthDate') },
        { label: 'WhatsApp calon santri', value: fieldValue('studentPhone') },
        { label: 'Email', value: fieldValue('studentEmail') },
        { label: 'Alamat', value: studentAddress, wide: true },
      ]),
      makeReviewCard('Data orang tua / wali', 1, [
        { label: 'Nama ayah', value: fieldValue('fatherName') },
        { label: 'Pekerjaan ayah', value: fieldValue('fatherOccupation') },
        { label: 'WhatsApp ayah', value: fieldValue('fatherPhone') },
        { label: 'Nama ibu', value: fieldValue('motherName') },
        { label: 'Pekerjaan ibu', value: fieldValue('motherOccupation') },
        { label: 'WhatsApp ibu', value: fieldValue('motherPhone') },
        { label: 'Nama wali', value: fieldValue('guardianName') },
        { label: 'Hubungan wali', value: fieldValue('guardianRelation') },
        { label: 'WhatsApp wali', value: fieldValue('guardianPhone') },
        { label: 'Alamat orang tua/wali', value: guardianAddress, wide: true },
      ]),
      makeReviewCard('Riwayat pendidikan', 2, [
        { label: 'Jenjang pendidikan', value: fieldValue('educationLevel') },
        { label: 'Jenis sekolah', value: fieldValue('schoolType') },
        { label: 'Nama sekolah', value: fieldValue('schoolName') },
        { label: 'Jurusan / program keahlian', value: fieldValue('schoolMajor') },
        { label: 'Status pendidikan', value: fieldValue('educationStatus') },
        { label: 'Tahun mulai', value: fieldValue('schoolStartYear') },
        { label: 'Tahun lulus', value: fieldValue('schoolGraduationYear') },
        { label: 'Alamat sekolah', value: fieldValue('schoolAddress'), wide: true },
      ]),
      makeReviewCard('Dokumen persyaratan', 3, [
        { label: 'Identitas', value: fileReviewValue(['fileKk', 'fileKtp']) },
        { label: 'Bukti pendidikan', value: fileReviewValue(['fileDiploma', 'fileSkl']) },
        { label: 'Pas foto', value: fileReviewValue(['filePhoto']) },
        { label: 'Akta kelahiran', value: fileReviewValue(['fileBirthCertificate']) },
        { label: 'Dokumen pendukung', value: fileReviewValue(['fileSupporting']) },
      ]),
    );
  };

  const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(new Error(`File ${file.name} tidak dapat dibaca.`));
    reader.readAsDataURL(file);
  });

  const collectTextData = () => {
    const data = {};
    [...form.elements].forEach((control) => {
      if (!control.name || control.disabled || control.type === 'file' || control.type === 'submit' || control.type === 'button') return;
      if (control.type === 'checkbox') data[control.name] = control.checked;
      else if (control.matches?.('[data-region]')) {
        data[control.name] = control.value.trim();
        data[`${control.name}Name`] = control.value ? control.selectedOptions[0].textContent : '';
      } else data[control.name] = control.value.trim();
    });
    return data;
  };

  const collectFiles = async () => {
    const uploads = [];
    for (const input of form.querySelectorAll('input[type="file"]')) {
      const file = input.files?.[0];
      if (!file) continue;
      uploads.push({
        field: input.name,
        label: input.dataset.fileLabel,
        name: file.name,
        mimeType: file.type || ({ pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }[fileExtension(file)] || 'application/octet-stream'),
        size: file.size,
        base64: await fileToBase64(file),
      });
    }
    return uploads;
  };

  const showSubmissionMessage = (message, success = false) => {
    submissionStatus.textContent = message;
    submissionStatus.classList.toggle('is-success', success);
    submissionStatus.hidden = false;
    submissionStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const showSuccess = (result) => {
    document.querySelector('#registration-number-value').textContent = result.registrationNumber;
    document.querySelector('#registration-status-value').textContent = result.status || 'Menunggu Verifikasi Admin';
    const successWhatsApp = document.querySelector('#success-whatsapp');
    const message = encodeURIComponent(`Assalamu'alaikum, saya sudah mengirim pendaftaran PPSB dengan nomor registrasi ${result.registrationNumber}.`);
    successWhatsApp.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
    form.hidden = true;
    document.querySelector('.form-topline').hidden = true;
    document.querySelector('.progress-track').hidden = true;
    successView.hidden = false;
    successView.focus?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitRegistration = async () => {
    if (sending) return;
    if (!CONFIG.appsScriptEndpoint) {
      showSubmissionMessage('Pengiriman online belum aktif karena endpoint Google Apps Script belum dikonfigurasi. Data dan dokumen belum dikirim atau disimpan. Silakan hubungi PPSB untuk informasi pendaftaran.');
      return;
    }

    sending = true;
    submitButton.disabled = true;
    submitButton.textContent = 'Mengirim…';
    submissionStatus.hidden = true;
    try {
      // Payload contract to implement on Apps Script: { data, files:[{field,label,name,mimeType,size,base64}] }.
      // Apps Script must validate all fields/files again, write to Sheets/Drive, then return JSON:
      // { success:true, registrationNumber:"...", status:"Menunggu Verifikasi Admin" }.
      // TODO integration: Test aggregate payload size/service limits and duplicate protection with the deployed backend.
      const files = await collectFiles();
      const response = await fetch(CONFIG.appsScriptEndpoint, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ data: collectTextData(), files }),
      });
      if (!response.ok) throw new Error('Server pendaftaran belum dapat dihubungi.');
      const result = await response.json();
      if (result?.success !== true || typeof result.registrationNumber !== 'string' || !result.registrationNumber.trim()) {
        throw new Error(result?.message || 'Server belum mengonfirmasi penyimpanan pendaftaran.');
      }
      showSuccess(result);
    } catch (error) {
      showSubmissionMessage(`${error.message || 'Terjadi kendala saat mengirim.'} Data belum dikonfirmasi tersimpan. Periksa koneksi atau coba lagi nanti.`);
    } finally {
      sending = false;
      submitButton.disabled = false;
      submitButton.textContent = 'Kirim pendaftaran';
    }
  };

  nextButton.addEventListener('click', () => setStage(activeStep + 1));

  backButton.addEventListener('click', () => setStage(activeStep - 1));
  stepNavItems.forEach((item) => item.addEventListener('click', () => setStage(Number(item.dataset.stepNav))));
  window.matchMedia('(max-width: 820px)').addEventListener?.('change', updateStepStatuses);
  errorStageLinks.addEventListener('click', (event) => {
    const button = event.target.closest('[data-go-step]');
    if (button) setStage(Number(button.dataset.goStep));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (activeStep !== 4 || sending) return;
    validationAttempted = true;
    const issues = getAllValidationIssues();
    renderValidationFeedback(issues);
    updateStepStatuses();
    if (issues.length) {
      setStage(issues[0].stepIndex, { focus: false });
      window.requestAnimationFrame(() => focusIssue(issues[0]));
      return;
    }
    submitRegistration();
  });

  const handleFormChange = (event) => {
    const control = event.target;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement)) return;
    control.setCustomValidity('');
    if (control.getAttribute('aria-invalid') === 'true') control.removeAttribute('aria-invalid');
    if (submissionStatus && !submissionStatus.hidden) submissionStatus.hidden = true;
    if (validationAttempted) renderValidationFeedback(getAllValidationIssues());
    updateStepStatuses();
  };
  form.addEventListener('input', handleFormChange);
  form.addEventListener('change', handleFormChange);

  window.addEventListener('beforeunload', () => {
    form.querySelectorAll('[data-object-url]').forEach((preview) => URL.revokeObjectURL(preview.dataset.objectUrl));
  });

  setStage(0, { focus: false, scroll: false });
})();
