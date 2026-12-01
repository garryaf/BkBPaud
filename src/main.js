import {
  ACTIVITIES,
  GALLERY_ITEMS,
  INSTAGRAM_REELS,
  PAUD_GUIDE_STEPS,
  SCHOOL_INFO,
} from './data/schoolContent.js';

const GUIDE_SEEN_KEY = 'bkbpaud_anggrek06_guide_seen';
const SAVED_REELS_KEY = 'bkbpaud_anggrek06_custom_reels';

function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function setOpen(open) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function getActivityIconSvg(iconType) {
  if (iconType === 'hoop') {
    return `
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="9.5" stroke="#B93827" stroke-width="3" />
        <circle cx="14" cy="14" r="4" fill="#F2B705" />
      </svg>
    `;
  }
  if (iconType === 'crayon') {
    return `
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M6 21L10 22L21 11L17 7L6 18V21Z" fill="#F2B705" stroke="#1D2939" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M14.5 9.5L18.5 13.5" stroke="#B93827" stroke-width="2.2" />
      </svg>
    `;
  }
  return `
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M5 7.5C5 6.4 5.9 5.5 7 5.5H13V22H7C5.9 22 5 21.1 5 20V7.5Z" fill="#E7F5EE" stroke="#1B6B49" stroke-width="2.2" />
      <path d="M23 7.5C23 6.4 22.1 5.5 21 5.5H15V22H21C22.1 22 23 21.1 23 20V7.5Z" fill="#FEF3C7" stroke="#1B6B49" stroke-width="2.2" />
    </svg>
  `;
}

function initActivities() {
  const container = document.getElementById('activities-container');
  const liveRegion = document.getElementById('activities-live');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  if (!container) return;

  function render(filterKey) {
    const filtered =
      filterKey === 'semua'
        ? ACTIVITIES
        : ACTIVITIES.filter((item) => item.category === filterKey);

    container.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <h3>Belum ada contoh kegiatan pada kategori ini</h3>
        <p>Pilih tombol di bawah ini untuk melihat kembali seluruh contoh kegiatan.</p>
        <button type="button" class="btn-compact" id="reset-filter-btn">Tampilkan Semua Contoh</button>
      `;
      container.appendChild(empty);
      const resetBtn = empty.querySelector('#reset-filter-btn');
      resetBtn?.addEventListener('click', () => applyFilter('semua'));
      return;
    }

    const featuredItem = filtered.find((item) => item.featured && item.image);
    const otherItems = filtered.filter((item) => item !== featuredItem);

    if (featuredItem) {
      const featuredEl = document.createElement('article');
      featuredEl.className = 'activity-featured';
      featuredEl.innerHTML = `
        <div class="activity-featured-media">
          <img
            src="${featuredItem.image.src}"
            alt="${featuredItem.image.alt}"
            width="${featuredItem.image.width}"
            height="${featuredItem.image.height}"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="activity-featured-body">
          <div class="activity-tags">
            <span class="tag-example">Contoh kegiatan</span>
            <span class="tag-category">${featuredItem.categoryLabel}</span>
          </div>
          <h3>${featuredItem.title}</h3>
          <p>${featuredItem.summary}</p>
        </div>
      `;
      container.appendChild(featuredEl);
    }

    if (otherItems.length > 0) {
      const listEl = document.createElement('div');
      listEl.className = 'activity-list';
      otherItems.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'activity-item';
        card.innerHTML = `
          <div class="activity-tags">
            <span class="tag-example">Contoh kegiatan</span>
            <span class="tag-category">${item.categoryLabel}</span>
          </div>
          <div class="activity-item-head">
            <span class="activity-icon">${getActivityIconSvg(item.iconType)}</span>
            <h3>${item.title}</h3>
          </div>
          <p>${item.summary}</p>
        `;
        listEl.appendChild(card);
      });
      container.appendChild(listEl);
    }

    if (liveRegion) {
      liveRegion.textContent = `Menampilkan ${filtered.length} contoh kegiatan.`;
    }
  }

  function applyFilter(filterKey) {
    filterButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute('data-filter') === filterKey;
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    render(filterKey);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-filter') || 'semua';
      applyFilter(key);
    });
  });

  applyFilter('semua');
}

function parseInstagramReelUrl(rawUrl) {
  try {
    const trimmed = String(rawUrl || '').trim();
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host !== 'instagram.com' && host !== 'm.instagram.com') return null;

    const match = parsed.pathname.match(/^\/(reel|reels|p)\/([A-Za-z0-9_-]+)/);
    if (!match) return null;

    const kind = match[1] === 'p' ? 'p' : 'reel';
    const shortcode = match[2];
    return {
      shortcode,
      canonicalUrl: `https://www.instagram.com/${kind}/${shortcode}/`,
      embedUrl: `https://www.instagram.com/${kind}/${shortcode}/embed/captioned/`,
    };
  } catch {
    return null;
  }
}

function initInstagramReels() {
  const grid = document.getElementById('reels-grid');
  const form = document.getElementById('reel-add-form');
  const urlInput = document.getElementById('reel-url-input');
  const titleInput = document.getElementById('reel-title-input');
  const feedbackEl = document.getElementById('reel-form-feedback');
  const copyConfigBtn = document.getElementById('copy-reels-config-btn');

  if (!grid) return;

  function loadSavedReels() {
    try {
      const raw = localStorage.getItem(SAVED_REELS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomReels(list) {
    try {
      localStorage.setItem(SAVED_REELS_KEY, JSON.stringify(list));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  let customReels = loadSavedReels();

  function getCombinedReels() {
    const base = INSTAGRAM_REELS.map((item) => ({ ...item, isCustom: false }));
    const extras = customReels.map((item) => ({ ...item, isCustom: true }));
    return [...base, ...extras];
  }

  function renderReels() {
    const allReels = getCombinedReels();
    grid.innerHTML = '';

    if (allReels.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'reels-empty-card';
      empty.innerHTML = `
        <div class="reels-empty-copy">
          <h3>Belum ada tautan Reel yang disematkan di halaman ini</h3>
          <p>
            Anda dapat langsung menonton seluruh video kegiatan terbaru di tab Reels resmi
            <strong>${SCHOOL_INFO.instagramHandle}</strong>, atau tempel tautan Reel dari akun
            tersebut pada kolom di bawah ini agar langsung tampil dalam satu halaman.
          </p>
        </div>
        <a
          class="btn btn-secondary"
          href="${SCHOOL_INFO.instagramReelsUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lihat Tab Reels ${SCHOOL_INFO.instagramHandle}
        </a>
      `;
      grid.appendChild(empty);
      return;
    }

    allReels.forEach((entry) => {
      const parsed = parseInstagramReelUrl(entry.url);
      if (!parsed) return;

      const card = document.createElement('article');
      card.className = 'reel-card';

      const headingTitle = entry.title ? entry.title : `Reel ${SCHOOL_INFO.instagramHandle}`;

      const head = document.createElement('div');
      head.className = 'reel-card-head';

      const titleEl = document.createElement('h3');
      titleEl.textContent = headingTitle;
      head.appendChild(titleEl);

      if (entry.isCustom) {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-compact';
        removeBtn.textContent = 'Hapus';
        removeBtn.setAttribute('aria-label', `Hapus Reel ${headingTitle}`);
        removeBtn.addEventListener('click', () => {
          customReels = customReels.filter((r) => r.url !== entry.url);
          saveCustomReels(customReels);
          renderReels();
          if (feedbackEl) {
            feedbackEl.textContent = 'Tautan Reel dihapus dari pratinjau halaman.';
          }
        });
        head.appendChild(removeBtn);
      }

      const embedWrap = document.createElement('div');
      embedWrap.className = 'reel-embed-frame';

      const iframe = document.createElement('iframe');
      iframe.src = parsed.embedUrl;
      iframe.title = `${headingTitle} dari Instagram ${SCHOOL_INFO.instagramHandle}`;
      iframe.width = '360';
      iframe.height = '580';
      iframe.loading = 'lazy';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      embedWrap.appendChild(iframe);

      const foot = document.createElement('div');
      foot.className = 'reel-card-foot';
      foot.innerHTML = `
        <a href="${parsed.canonicalUrl}" target="_blank" rel="noopener noreferrer">
          Buka Video Asli di Instagram
        </a>
      `;

      card.appendChild(head);
      card.appendChild(embedWrap);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const rawUrl = urlInput?.value.trim() || '';
    const rawTitle = titleInput?.value.trim() || '';
    const parsed = parseInstagramReelUrl(rawUrl);

    if (!parsed) {
      if (feedbackEl) {
        feedbackEl.textContent =
          'Format tautan belum sesuai. Gunakan tautan seperti https://www.instagram.com/reel/KODE_VIDEO/';
      }
      urlInput?.focus();
      return;
    }

    const exists = getCombinedReels().some((item) => {
      const p = parseInstagramReelUrl(item.url);
      return p && p.shortcode === parsed.shortcode;
    });

    if (exists) {
      if (feedbackEl) {
        feedbackEl.textContent = 'Reel tersebut sudah tampil di halaman ini.';
      }
      return;
    }

    customReels.push({
      url: parsed.canonicalUrl,
      title: rawTitle || `Kegiatan ${SCHOOL_INFO.name}`,
    });
    saveCustomReels(customReels);
    renderReels();

    if (urlInput) urlInput.value = '';
    if (titleInput) titleInput.value = '';
    if (feedbackEl) {
      feedbackEl.textContent = 'Reel berhasil ditambahkan dan ditampilkan di halaman ini.';
    }
  });

  copyConfigBtn?.addEventListener('click', async () => {
    const combined = getCombinedReels().map(({ url, title }) => ({ url, title }));
    const snippet = `export const INSTAGRAM_REELS = ${JSON.stringify(combined, null, 2)};`;
    const copied = await copyTextToClipboard(snippet);
    if (feedbackEl) {
      feedbackEl.textContent = copied
        ? 'Kode daftar INSTAGRAM_REELS berhasil disalin. Tempel di src/data/schoolContent.js agar tampil untuk semua pengunjung.'
        : 'Tidak dapat menyalin otomatis. Salin tautan secara manual ke src/data/schoolContent.js.';
    }
  });

  renderReels();
}

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const dialog = document.getElementById('gallery-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');
  const dialogCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid) return;

  let activeIndex = 0;
  let lastTrigger = null;

  function updateLightbox(index) {
    const safeIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    activeIndex = safeIndex;
    const item = GALLERY_ITEMS[safeIndex];
    if (!item || !dialogImg || !dialogTitle || !dialogCaption) return;

    dialogImg.src = item.src;
    dialogImg.alt = item.alt;
    dialogImg.width = item.width;
    dialogImg.height = item.height;
    dialogImg.hidden = false;
    dialogTitle.textContent = `Foto ${safeIndex + 1} dari ${GALLERY_ITEMS.length}`;
    dialogCaption.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    if (!dialog) return;
    lastTrigger = triggerEl;
    updateLightbox(index);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  GALLERY_ITEMS.forEach((item, index) => {
    const figure = document.createElement('figure');
    figure.className = item.layout === 'wide' ? 'gallery-card gallery-card--wide' : 'gallery-card';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-trigger';
    button.setAttribute('aria-label', `Perbesar foto: ${item.caption}`);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('error', () => {
      const errorBox = document.createElement('div');
      errorBox.className = 'img-error-box';
      errorBox.textContent = 'Foto tidak dapat dimuat saat ini. Muat ulang halaman untuk mencoba lagi.';
      img.replaceWith(errorBox);
    });

    button.appendChild(img);
    button.addEventListener('click', () => openLightbox(index, button));

    const figcaption = document.createElement('figcaption');
    figcaption.className = 'gallery-caption';
    figcaption.innerHTML = `
      <span>${item.caption}</span>
      <span class="gallery-open-hint" aria-hidden="true">Perbesar</span>
    `;

    figure.appendChild(button);
    figure.appendChild(figcaption);
    grid.appendChild(figure);
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => updateLightbox(activeIndex - 1));
  nextBtn?.addEventListener('click', () => updateLightbox(activeIndex + 1));

  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeLightbox();
    }
  });

  dialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });

  dialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      updateLightbox(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      updateLightbox(activeIndex + 1);
    }
  });
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    return true;
  } catch {
    return false;
  }
}

function initContactAndAnimatedMap() {
  const listEl = document.getElementById('contact-info-list');
  const copyBtn = document.getElementById('copy-address-btn');
  const feedbackEl = document.getElementById('copy-feedback');

  const modeAnimatedBtn = document.getElementById('map-mode-animated');
  const modeEmbedBtn = document.getElementById('map-mode-embed');
  const animatedPanel = document.getElementById('animated-map-panel');
  const embedPanel = document.getElementById('embed-map-panel');
  const mapIframe = document.getElementById('google-maps-iframe');
  const mapPauseBtn = document.getElementById('map-pause-btn');

  if (listEl) {
    listEl.innerHTML = '';
    SCHOOL_INFO.contactItems.forEach((entry) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'info-row';

      let valueMarkup = `<span class="${
        entry.isPlaceholder ? 'info-value info-value--placeholder' : 'info-value'
      }">${entry.value}</span>`;

      if (entry.href && entry.telHref) {
        valueMarkup = `
          <div class="info-link-group">
            <a class="info-link" href="${entry.telHref}">${entry.value}</a>
            <a class="info-link info-link--wa" href="${entry.href}" target="_blank" rel="noopener noreferrer">
              Buka WhatsApp
            </a>
          </div>
        `;
      } else if (entry.href) {
        valueMarkup = `
          <a class="info-link" href="${entry.href}" target="_blank" rel="noopener noreferrer">
            ${entry.value}
          </a>
        `;
      }

      wrapper.innerHTML = `
        <dt>${entry.label}</dt>
        <dd>
          ${valueMarkup}
          <span class="info-note">${entry.note}</span>
        </dd>
      `;
      listEl.appendChild(wrapper);
    });
  }

  let embedLoaded = false;

  function setMapMode(mode) {
    const isAnimated = mode === 'animated';
    modeAnimatedBtn?.setAttribute('aria-pressed', String(isAnimated));
    modeEmbedBtn?.setAttribute('aria-pressed', String(!isAnimated));
    if (animatedPanel) animatedPanel.hidden = !isAnimated;
    if (embedPanel) embedPanel.hidden = isAnimated;

    if (!isAnimated && mapIframe && !embedLoaded) {
      mapIframe.src = SCHOOL_INFO.mapsEmbedUrl;
      embedLoaded = true;
    }
  }

  modeAnimatedBtn?.addEventListener('click', () => setMapMode('animated'));
  modeEmbedBtn?.addEventListener('click', () => setMapMode('embed'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mapPaused = reducedMotion.matches;

  function syncMapMotion() {
    if (!animatedPanel || !mapPauseBtn) return;
    animatedPanel.classList.toggle('is-paused', mapPaused);
    mapPauseBtn.setAttribute('aria-pressed', String(mapPaused));
    mapPauseBtn.textContent = mapPaused ? 'Jalankan Animasi Peta' : 'Jeda Animasi Peta';
  }

  syncMapMotion();

  mapPauseBtn?.addEventListener('click', () => {
    mapPaused = !mapPaused;
    syncMapMotion();
  });

  copyBtn?.addEventListener('click', async () => {
    const addressText = `${SCHOOL_INFO.name}, ${SCHOOL_INFO.fullAddress} (${SCHOOL_INFO.coordinates.label})`;
    const ok = await copyTextToClipboard(addressText);
    if (feedbackEl) {
      feedbackEl.textContent = ok
        ? 'Alamat lengkap dan koordinat berhasil disalin.'
        : 'Tidak dapat menyalin otomatis. Anda bisa menyalin teks alamat secara manual.';
    }
  });
}

function initPaudGuidePopup() {
  const dialog = document.getElementById('paud-guide-dialog');
  const openBtnHero = document.getElementById('open-guide-btn');
  const openBtnInline = document.getElementById('open-guide-inline-btn');
  const closeBtn = document.getElementById('guide-close-btn');
  const prevBtn = document.getElementById('guide-prev-btn');
  const nextBtn = document.getElementById('guide-next-btn');
  const stepTabs = Array.from(document.querySelectorAll('[data-guide-step]'));

  const counterEl = document.getElementById('guide-step-counter');
  const titleEl = document.getElementById('guide-step-title');
  const bodyEl = document.getElementById('guide-step-body');
  const highlightEl = document.getElementById('guide-step-highlight');

  const canvas = document.getElementById('toy-canvas');
  const wrap = document.getElementById('toy-canvas-wrap');
  const fallback = document.getElementById('toy-fallback');
  const statusEl = document.getElementById('toy-status');
  const pauseBtn = document.getElementById('toy-pause-btn');
  const nudgeBtn = document.getElementById('toy-nudge-btn');

  if (!dialog) return;

  let currentStep = 0;
  let lastTrigger = null;
  let toyController = null;
  let toyInitialized = false;

  async function ensureToyWorldReady() {
    if (toyInitialized) {
      toyController?.resize?.();
      return;
    }
    toyInitialized = true;
    try {
      const { initToyWorld } = await import('./three/toyWorld.js');
      toyController = initToyWorld({
        canvas,
        container: wrap,
        fallbackEl: fallback,
        onInteract(message) {
          if (statusEl) statusEl.textContent = message;
        },
      });
    } catch {
      toyController = null;
    }

    if (!toyController) {
      if (pauseBtn) pauseBtn.hidden = true;
      if (nudgeBtn) nudgeBtn.hidden = true;
      if (statusEl) {
        statusEl.textContent = 'Menampilkan ilustrasi mainan versi statis agar tetap ringan.';
      }
      return;
    }

    syncPauseButton();
  }

  function syncPauseButton() {
    if (!pauseBtn || !toyController) return;
    const paused = toyController.isPaused();
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? 'Jalankan Animasi' : 'Jeda Animasi';
  }

  function renderStep(stepIndex, shouldNudge = true) {
    const safeIdx = Math.max(0, Math.min(PAUD_GUIDE_STEPS.length - 1, stepIndex));
    currentStep = safeIdx;
    const step = PAUD_GUIDE_STEPS[safeIdx];

    if (counterEl) counterEl.textContent = `Langkah ${safeIdx + 1} dari ${PAUD_GUIDE_STEPS.length}`;
    if (titleEl) titleEl.textContent = step.stepTitle;
    if (bodyEl) bodyEl.textContent = step.body;
    if (highlightEl) highlightEl.textContent = step.highlight;

    stepTabs.forEach((tab, idx) => {
      tab.setAttribute('aria-pressed', String(idx === safeIdx));
    });

    if (prevBtn) {
      prevBtn.disabled = safeIdx === 0;
    }
    if (nextBtn) {
      nextBtn.textContent =
        safeIdx === PAUD_GUIDE_STEPS.length - 1 ? 'Mulai Jelajahi Halaman' : 'Lanjut';
    }

    if (shouldNudge && toyController) {
      toyController.triggerGroup(step.toyTarget);
    }
  }

  async function openGuide(triggerEl = null, stepIndex = 0) {
    lastTrigger = triggerEl;
    renderStep(stepIndex, false);

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }

    try {
      sessionStorage.setItem(GUIDE_SEEN_KEY, '1');
    } catch {
      // Abaikan bila sessionStorage tidak tersedia
    }

    await ensureToyWorldReady();
    window.requestAnimationFrame(() => {
      toyController?.resize?.();
      toyController?.triggerGroup?.(PAUD_GUIDE_STEPS[currentStep].toyTarget);
    });
    closeBtn?.focus();
  }

  function closeGuide() {
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  openBtnHero?.addEventListener('click', () => openGuide(openBtnHero, 0));
  openBtnInline?.addEventListener('click', () => openGuide(openBtnInline, 0));
  closeBtn?.addEventListener('click', closeGuide);

  prevBtn?.addEventListener('click', () => {
    if (currentStep > 0) renderStep(currentStep - 1, true);
  });

  nextBtn?.addEventListener('click', () => {
    if (currentStep < PAUD_GUIDE_STEPS.length - 1) {
      renderStep(currentStep + 1, true);
    } else {
      closeGuide();
    }
  });

  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-guide-step') || 0);
      renderStep(idx, true);
    });
  });

  pauseBtn?.addEventListener('click', () => {
    if (!toyController) return;
    const nextPaused = !toyController.isPaused();
    toyController.setPaused(nextPaused);
    syncPauseButton();
    if (statusEl) {
      statusEl.textContent = nextPaused
        ? 'Animasi 3D dijeda. Anda masih bisa mengetuk tombol Goyangkan Mainan.'
        : 'Animasi 3D berjalan kembali dengan lembut.';
    }
  });

  nudgeBtn?.addEventListener('click', () => {
    toyController?.triggerAllToys();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeGuide();
    }
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeGuide();
  });

  // Tampilkan popup pemandu 3D otomatis sekali pada kunjungan pertama sesi ini
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(GUIDE_SEEN_KEY) === '1';
  } catch {
    alreadySeen = false;
  }

  if (!alreadySeen) {
    window.setTimeout(() => {
      openGuide(openBtnHero, 0);
    }, 350);
  }
}

initMobileMenu();
initActivities();
initInstagramReels();
initGallery();
initContactAndAnimatedMap();
initPaudGuidePopup();
