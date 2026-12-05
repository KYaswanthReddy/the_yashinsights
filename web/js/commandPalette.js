export function initCommandPalette(paletteEl, triggerBtn) {
  if (!paletteEl) return;

  const links = [
    { label: 'Jump to Blueprint', href: '#architecture' },
    { label: 'Browse Systems & Projects', href: '#projects' },
    { label: 'Inspect Engineering Skills', href: '#skills' },
    { label: 'View Experience Timeline', href: '#experience' },
    { label: 'Check Live Telemetry', href: '#telemetry' },
    { label: 'Send Contact Message', href: '#contact' },
  ];

  paletteEl.innerHTML = `
    <div class="modal-dialog palette-dialog">
      <header class="modal-header">
        <h3>Quick Navigation (Esc to close)</h3>
        <button id="palette-close-btn" class="modal-close" type="button" aria-label="Close palette">&times;</button>
      </header>
      <div class="palette-list">
        ${links
          .map((item) => `<a class="palette-item" href="${item.href}">${item.label}</a>`)
          .join('')}
      </div>
    </div>
  `;

  const close = () => paletteEl.classList.remove('open');
  const open = () => paletteEl.classList.add('open');
  triggerBtn?.addEventListener('click', open);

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
