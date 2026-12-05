export function initScrollTopButton(btnEl) {
  if (!btnEl) return;

  const toggleVisibility = () => {
    btnEl.classList.toggle('visible', window.scrollY > 360);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  btnEl.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  toggleVisibility();
}
