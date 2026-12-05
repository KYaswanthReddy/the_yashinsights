export function initScrollSpy(navLinksSelector = '.nav-links a[href^="#"]') {
  const links = Array.from(document.querySelectorAll(navLinksSelector));
  if (!links.length || typeof IntersectionObserver === 'undefined') return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('active-nav', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible?.target?.id) {
        setActive(visible.target.id);
      }
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}
