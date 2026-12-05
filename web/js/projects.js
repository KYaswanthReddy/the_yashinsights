import { fetchCachedJson } from './cache.js';

export function renderProjectsList(container, projects, onInspect) {
  if (!projects.length) {
    container.innerHTML = '<p class="section-desc">No matching architectures found for this filter.</p>';
    return;
  }

  container.innerHTML = projects
    .map((p) => {
      const tagsHtml = p.tags
        .map((t) => `<span class="badge">${t.name}</span>`)
        .join('');
      return `
        <article class="project-card" data-slug="${p.slug}">
          <header class="project-card-header">
            <h3>${p.title}</h3>
            <div class="project-tags">${tagsHtml}</div>
          </header>
          <p class="project-summary">${p.summary}</p>
          <div class="architecture-highlight">
            <strong>Architecture:</strong> ${p.architectureDescription}
          </div>
          <footer class="project-metrics">
            <span>Latency: ${p.metrics?.latency || 'N/A'}</span>
            <span>Throughput: ${p.metrics?.throughput || 'N/A'}</span>
            <button type="button" class="filter-pill inspect-btn" data-slug="${p.slug}">Inspect Blueprint</button>
          </footer>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('.inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = projects.find((item) => item.slug === btn.dataset.slug);
      if (target && onInspect) onInspect(target);
    });
  });
}

export async function initProjectsSection({ gridEl, countEl, searchEl, pillsEl, onInspect }) {
  const allProjects = await fetchCachedJson('./src/data/projects.json');
  let activeCategory = 'all';
  let query = '';

  const applyFilter = () => {
    const q = query.trim().toLowerCase();
    const filtered = allProjects.filter((p) => {
      const catMatch =
        activeCategory === 'all' ||
        p.tags.some((t) => t.category.toLowerCase() === activeCategory);
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.architectureDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.name.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
    if (countEl) countEl.textContent = `Showing ${filtered.length} of ${allProjects.length} architectures`;
    renderProjectsList(gridEl, filtered, onInspect);
  };

  let timer;
  searchEl?.addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = e.target.value;
      applyFilter();
    }, 150);
  });

  pillsEl?.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      pillsEl.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category || 'all';
      applyFilter();
    });
  });

  applyFilter();
}
