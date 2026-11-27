// Iris Tattoo — comportamentos gerais: header, menu móvel, indicador de navegação,
// progresso de leitura e cursor personalizado. Sem dependências.
import { initGallery } from './gallery.js';
import { initAnimations } from './animations.js';

document.documentElement.classList.add('js');

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function initHeader() {
  const header = document.querySelector('[data-header]');
  const bar = document.querySelector('[data-progress]');
  if (!header) return;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

function initMenu() {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  if (!burger || !menu) return;
  const links = menu.querySelectorAll('a');
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
    if (open) links[0]?.focus();
  };
  burger.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      burger.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

// marca no menu o link da seção visível
function initNavIndicator() {
  const links = [...document.querySelectorAll('[data-nav-link]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = byId.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      } else if (!document.querySelector('[data-nav-link][aria-current]')) {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  byId.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) io.observe(sec);
  });
}

// cursor de acompanhamento com o rótulo "Ver" sobre as obras (só em ponteiro fino)
function initCursor() {
  const cursor = document.querySelector('[data-cursor]');
  const label = cursor?.querySelector('[data-cursor-label]');
  if (!cursor) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!fine.matches || reduce.matches) return;
  let x = -200;
  let y = -200;
  let raf = 0;
  const paint = () => {
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${cursor.classList.contains('is-on') ? 1 : 0})`;
    raf = 0;
  };
  const schedule = () => {
    if (!raf) raf = window.requestAnimationFrame(paint);
  };
  window.addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    const on = !!e.target.closest?.('[data-open]');
    if (on !== cursor.classList.contains('is-on')) {
      cursor.classList.toggle('is-on', on);
      if (label) label.textContent = 'Ver';
    }
    schedule();
  }, { passive: true });
  document.addEventListener('pointerleave', () => {
    cursor.classList.remove('is-on');
    schedule();
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) cursor.style.display = 'none';
  });
}

initHeader();
initMenu();
initNavIndicator();
initAnimations();
initGallery();
initCursor();
