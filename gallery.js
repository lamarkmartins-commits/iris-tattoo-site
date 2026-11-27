// Lightbox acessível: <dialog> nativo + teclado + swipe + travamento do scroll.
// Os dados vêm do próprio HTML (botões [data-open]); nada de array paralelo.
export function initGallery() {
  const gallery = document.querySelector('[data-gallery]');
  const dialog = document.getElementById('lightbox');
  if (!gallery || !dialog || typeof dialog.showModal !== 'function') return;

  const buttons = [...gallery.querySelectorAll('[data-open]')];
  const fig = dialog.querySelector('[data-lb-fig]');
  const name = dialog.querySelector('[data-lb-name]');
  const tag = dialog.querySelector('[data-lb-tag]');
  const count = dialog.querySelector('[data-lb-count]');
  const prevBtn = dialog.querySelector('[data-lb-prev]');
  const nextBtn = dialog.querySelector('[data-lb-next]');
  const closeBtn = dialog.querySelector('[data-lb-close]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const total = buttons.length;
  let index = -1;
  let lastFocus = null;
  let closing = false;

  const pad = (n) => String(n).padStart(2, '0');

  function preload(i) {
    const b = buttons[i];
    if (!b) return;
    const img = new Image();
    img.src = b.dataset.jpg;
  }

  function render(i) {
    const b = buttons[i];
    const thumb = b.querySelector('img');
    fig.replaceChildren();
    const img = document.createElement('img');
    img.src = b.dataset.jpg;
    img.alt = thumb ? thumb.alt : '';
    fig.append(img);
    name.textContent = b.dataset.title || '';
    tag.textContent = b.dataset.tag || '';
    count.textContent = `${pad(i + 1)} / ${pad(total)}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === total - 1;
    preload(i - 1);
    preload(i + 1);
  }

  function open(i) {
    index = i;
    lastFocus = document.activeElement;
    render(index);
    dialog.showModal();
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduce.matches) {
      dialog.close();
      return;
    }
    closing = true;
    dialog.classList.add('lb--out');
    window.setTimeout(() => {
      dialog.classList.remove('lb--out');
      dialog.close();
      closing = false;
    }, 220);
  }

  const go = (step) => {
    const next = index + step;
    if (next < 0 || next >= total) return;
    index = next;
    render(index);
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  closeBtn.addEventListener('click', close);

  dialog.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    closing = false;
    fig.replaceChildren();
    index = -1;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  });
  // Esc dispara "cancel"; mantemos o fechamento animado
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  });
  // clique fora da imagem (na área escura) fecha
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.tagName === 'IMG') return;
    close();
  });

  // swipe horizontal no toque
  let startX = 0;
  let startY = 0;
  let tracking = false;
  fig.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    startX = e.clientX;
    startY = e.clientY;
    tracking = true;
  });
  fig.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1);
  });
  fig.addEventListener('pointercancel', () => { tracking = false; });
}
