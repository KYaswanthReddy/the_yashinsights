export function initCommandPalette(paletteEl, triggerBtn) {
  if (!paletteEl) return;

  const links = [
    { label: 'Jump to Blueprint', href: '#architecture', keywords: 'system design architecture' },
    { label: 'Browse Systems & Projects', href: '#projects', keywords: 'projects catalog search' },
    { label: 'Capacity & Latency Estimator', href: '#estimator', keywords: 'qps latency throughput calculator' },
    { label: 'Inspect Engineering Skills', href: '#skills', keywords: 'skills stack matrix' },
    { label: 'View Experience Timeline', href: '#experience', keywords: 'experience career timeline' },
    { label: 'Check Live Telemetry', href: '#telemetry', keywords: 'telemetry metrics uptime cache' },
    { label: 'Send Contact Message', href: '#contact', keywords: 'contact form email' },
  ];

  paletteEl.innerHTML = `
    <div class="modal-dialog palette-dialog">
      <header class="modal-header">
        <h3>Quick Navigation (Esc to close)</h3>
        <button id="palette-close-btn" class="modal-close" type="button" aria-label="Close palette">&times;</button>
      </header>
      <input id="palette-search" class="palette-search" type="search" placeholder="Filter sections..." aria-label="Filter navigation targets" />
      <div id="palette-list" class="palette-list"></div>
    </div>
  `;

  const inputEl = paletteEl.querySelector('#palette-search');
  const listEl = paletteEl.querySelector('#palette-list');

  const renderList = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = links.filter(
      (item) => !q || item.label.toLowerCase().includes(q) || item.keywords.includes(q)
    );
    listEl.innerHTML = matches.length
      ? matches.map((item) => `<a class="palette-item" href="${item.href}">${item.label}</a>`).join('')
      : '<p class="section-desc">No matching sections found.</p>';
  };

  const close = () => paletteEl.classList.remove('open');
  const open = () => {
    renderList('');
    if (inputEl) inputEl.value = '';
    paletteEl.classList.add('open');
    inputEl?.focus();
  };

  renderList('');
  triggerBtn?.addEventListener('click', open);
  inputEl?.addEventListener('input', (e) => renderList(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      paletteEl.classList.contains('open') ? close() : open();
    } else if (e.key === 'Escape' && paletteEl.classList.contains('open')) {
      close();
    }
  });

  paletteEl.addEventListener('click', (e) => {
    if (e.target === paletteEl || e.target.id === 'palette-close-btn' || e.target.classList.contains('palette-item')) {
      close();
    }
  });
}
