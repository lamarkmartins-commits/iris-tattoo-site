// Animações de entrada com IntersectionObserver. Só actuam com a classe .js no <html>
// (adicionada por um script inline), para que o conteúdo nunca fique escondido sem JS.
export function initAnimations() {
  const items = document.querySelectorAll('.reveal, .tile');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const showAll = () => items.forEach((el) => el.classList.add('is-in'));
  if (!items.length) return;
  if (reduce.matches || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  items.forEach((el) => io.observe(el));
  reduce.addEventListener('change', () => {
    if (reduce.matches) {
      io.disconnect();
      showAll();
    }
  });
}
