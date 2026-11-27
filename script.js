/**
 * IRIS TATTOO — Gallery & Lightbox Module
 * Gerencia o catálogo editorial assimétrico, fallback automático de imagens locais,
 * lightbox acessível, navegação por teclado e gestos de swipe no mobile.
 */

/**
 * Manifesto central do portfólio.
 * Para substituir os placeholders pelas fotografias reais extraídas do @iristattoo_:
 * 1. Salve os arquivos otimizados em assets/images/portfolio/
 * 2. Atualize os metadados (caption, year) conforme as legendas verificadas no Instagram.
 */
export const PORTFOLIO_WORKS = [
  {
    id: '01',
    src: 'assets/images/portfolio/work-01.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 01',
    ratio: '4:5',
    ratioClass: 'work-card__trigger--4-5',
    layoutClass: 'work-item--layout-1',
    width: 1000,
    height: 1250,
    caption: 'ARCHIVE 01 — @IRISTATTOO_'
  },
  {
    id: '02',
    src: 'assets/images/portfolio/work-02.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 02',
    ratio: '3:4',
    ratioClass: 'work-card__trigger--3-4',
    layoutClass: 'work-item--layout-2',
    width: 960,
    height: 1280,
    caption: 'ARCHIVE 02 — @IRISTATTOO_'
  },
  {
    id: '03',
    src: 'assets/images/portfolio/work-03.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 03',
    ratio: '16:10',
    ratioClass: 'work-card__trigger--16-10',
    layoutClass: 'work-item--layout-3',
    width: 1440,
    height: 900,
    caption: 'ARCHIVE 03 — @IRISTATTOO_'
  },
  {
    id: '04',
    src: 'assets/images/portfolio/work-04.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 04',
    ratio: '4:5',
    ratioClass: 'work-card__trigger--4-5',
    layoutClass: 'work-item--layout-4',
    width: 1000,
    height: 1250,
    caption: 'ARCHIVE 04 — @IRISTATTOO_'
  },
  {
    id: '05',
    src: 'assets/images/portfolio/work-05.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 05',
    ratio: '1:1',
    ratioClass: 'work-card__trigger--1-1',
    layoutClass: 'work-item--layout-5',
    width: 1080,
    height: 1080,
    caption: 'ARCHIVE 05 — @IRISTATTOO_'
  },
  {
    id: '06',
    src: 'assets/images/portfolio/work-06.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 06',
    ratio: '4:5',
    ratioClass: 'work-card__trigger--4-5',
    layoutClass: 'work-item--layout-6',
    width: 1000,
    height: 1250,
    caption: 'ARCHIVE 06 — @IRISTATTOO_'
  },
  {
    id: '07',
    src: 'assets/images/portfolio/work-07.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 07',
    ratio: '3:4',
    ratioClass: 'work-card__trigger--3-4',
    layoutClass: 'work-item--layout-7',
    width: 960,
    height: 1280,
    caption: 'ARCHIVE 07 — @IRISTATTOO_'
  },
  {
    id: '08',
    src: 'assets/images/portfolio/work-08.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 08',
    ratio: '4:5',
    ratioClass: 'work-card__trigger--4-5',
    layoutClass: 'work-item--layout-8',
    width: 1000,
    height: 1250,
    caption: 'ARCHIVE 08 — @IRISTATTOO_'
  },
  {
    id: '09',
    src: 'assets/images/portfolio/work-09.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 09',
    ratio: '4:5',
    ratioClass: 'work-card__trigger--4-5',
    layoutClass: 'work-item--layout-9',
    width: 1000,
    height: 1250,
    caption: 'ARCHIVE 09 — @IRISTATTOO_'
  },
  {
    id: '10',
    src: 'assets/images/portfolio/work-10.jpg',
    alt: 'Trabalho autoral de tatuagem por Iris Tattoo — Arquivo 10',
    ratio: '16:10',
    ratioClass: 'work-card__trigger--16-10',
    layoutClass: 'work-item--layout-10',
    width: 1440,
    height: 900,
    caption: 'ARCHIVE 10 — @IRISTATTOO_'
  }
];

/**
 * Cria um placeholder arquitetural identificável caso a imagem local ainda não esteja presente.
 */
export function buildPlaceholderElement({ id, filePath, ratio }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'placeholder-plate';
  wrapper.setAttribute('role', 'img');
  wrapper.setAttribute('aria-label', `Placeholder pendente para ${filePath}`);

  wrapper.innerHTML = `
    <div class="placeholder-plate__top">
      <span class="mono-tag">[PLATE ${id}]</span>
      <span class="mono-tag">RATIO ${ratio}</span>
    </div>
    <div class="placeholder-plate__center">
      <p class="placeholder-plate__code">Imagem pendente</p>
      <p class="placeholder-plate__path">${filePath}</p>
    </div>
    <div class="placeholder-plate__bottom">
      <span class="mono-tag">@IRISTATTOO_</span>
      <span class="mono-tag">AGUARDANDO ARQUIVO LOCAL</span>
    </div>
  `;

  return wrapper;
}

/**
 * Anexa fallback seguro para qualquer <img> que falhe ao carregar localmente.
 */
export function attachImageFallback(imgElement) {
  if (!imgElement) return;

  const handleMissing = () => {
    const parent = imgElement.parentElement;
    if (!parent || parent.dataset.fallbackApplied === 'true') return;

    parent.dataset.fallbackApplied = 'true';
    const placeholder = buildPlaceholderElement({
      id: imgElement.dataset.placeholderId || '00',
      filePath: imgElement.dataset.placeholderFile || imgElement.getAttribute('src'),
      ratio: imgElement.dataset.placeholderRatio || '4:5'
    });
    imgElement.replaceWith(placeholder);
  };

  imgElement.addEventListener('error', handleMissing, { once: true });

  if (imgElement.complete && imgElement.naturalWidth === 0) {
    handleMissing();
  }
}

export function initGallery() {
  const galleryContainer = document.getElementById('editorialGallery');
  const countLabel = document.getElementById('worksCountLabel');

  if (countLabel) {
    countLabel.textContent = `${String(PORTFOLIO_WORKS.length).padStart(2, '0')} TRABALHOS SELECIONADOS`;
  }

  // Aplica fallback na imagem em destaque do Hero e retrato da artista
  document.querySelectorAll('img[data-placeholder-id]').forEach(attachImageFallback);

  if (galleryContainer) {
    const fragment = document.createDocumentFragment();

    PORTFOLIO_WORKS.forEach((work, index) => {
      const article = document.createElement('article');
      article.className = `work-item ${work.layoutClass} reveal-item`;
      article.setAttribute('role', 'listitem');

      const figure = document.createElement('figure');
      figure.className = 'work-card';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = `gallery-trigger work-card__trigger ${work.ratioClass}`;
      trigger.dataset.lightboxIndex = String(index);
      trigger.setAttribute('aria-label', `Abrir trabalho ${work.id} em tela cheia`);

      const img = document.createElement('img');
      img.src = work.src;
      img.alt = work.alt;
      img.width = work.width;
      img.height = work.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = 'editorial-img';
      img.dataset.placeholderId = work.id;
      img.dataset.placeholderFile = work.src;
      img.dataset.placeholderRatio = work.ratio;

      attachImageFallback(img);
      trigger.appendChild(img);

      const figcaption = document.createElement('figcaption');
      figcaption.className = 'work-card__meta';
      figcaption.innerHTML = `
        <span class="mono-tag">[${work.id}]</span>
        <span class="mono-tag">${work.caption}</span>
      `;

      figure.appendChild(trigger);
      figure.appendChild(figcaption);
      article.appendChild(figure);
      fragment.appendChild(article);
    });

    galleryContainer.appendChild(fragment);
  }

  initLightbox();
  initReveal();
}

function initReveal() {
  const revealItems = document.querySelectorAll('.reveal-item');

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -4% 0px'
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const mediaWrap = document.getElementById('lightboxMediaWrap');
  const counterEl = document.getElementById('lightboxCounter');
  const titleEl = document.getElementById('lightboxTitle');
  const captionEl = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const closeBtn = document.getElementById('lightboxClose');
  const stageEl = document.getElementById('lightboxStage');

  if (!lightbox || !mediaWrap) return;

  let currentIndex = 0;
  let lastFocusedTrigger = null;
  let touchStartX = 0;
  let touchEndX = 0;

  function renderSlide(index) {
    const total = PORTFOLIO_WORKS.length;
    currentIndex = (index + total) % total;
    const work = PORTFOLIO_WORKS[currentIndex];

    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    titleEl.textContent = `WORK ${work.id}`;
    captionEl.textContent = work.caption;

    mediaWrap.innerHTML = '';
    const img = document.createElement('img');
    img.src = work.src;
    img.alt = work.alt;
    img.decoding = 'async';

    img.addEventListener(
      'error',
      () => {
        mediaWrap.innerHTML = '';
        mediaWrap.appendChild(
          buildPlaceholderElement({
            id: work.id,
            filePath: work.src,
            ratio: work.ratio
          })
        );
      },
      { once: true }
    );

    mediaWrap.appendChild(img);
  }

  function openLightbox(index, triggerElement = null) {
    lastFocusedTrigger = triggerElement || document.activeElement;
    renderSlide(index);

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  // Delegação de clique para qualquer gatilho de galeria (Hero + Works)
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-lightbox-index]');
    if (trigger) {
      const idx = Number.parseInt(trigger.dataset.lightboxIndex, 10) || 0;
      openLightbox(idx, trigger);
      return;
    }

    if (event.target.closest('[data-lightbox-close]')) {
      closeLightbox();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  // Navegação por teclado + Focus Trap dentro do modal
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    } else if (event.key === 'Tab') {
      const focusable = lightbox.querySelectorAll('button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Suporte a gestos de swipe horizontais no mobile
  if (stageEl) {
    stageEl.addEventListener(
      'touchstart',
      (event) => {
        touchStartX = event.changedTouches[0].screenX;
      },
      { passive: true }
    );

    stageEl.addEventListener(
      'touchend',
      (event) => {
        touchEndX = event.changedTouches[0].screenX;
        const deltaX = touchEndX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          if (deltaX < 0) {
            renderSlide(currentIndex + 1);
          } else {
            renderSlide(currentIndex - 1);
          }
        }
      },
      { passive: true }
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGallery, { once: true });
} else {
  initGallery();
}