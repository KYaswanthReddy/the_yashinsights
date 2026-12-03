export function createModalController(modalEl, titleEl, descEl, diagramEl, closeBtn) {
  const close = () => modalEl.classList.remove('open');

  closeBtn?.addEventListener('click', close);
  modalEl?.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) close();
  });

  return {
    open(project) {
      titleEl.textContent = `${project.title} — System Blueprint`;
      descEl.textContent = project.architectureDescription;
      const tags = project.tags.map((t) => t.name).join(' | ');
      diagramEl.textContent = [
        `[Client] ---> [Edge Cache / Gateway]`,
        `                   |`,
        `                   v`,
        `       [${project.title}]`,
        `       Stack: ${tags}`,
        `       Throughput: ${project.metrics?.throughput || 'N/A'} | Latency: ${project.metrics?.latency || 'N/A'}`,
      ].join('\n');
      modalEl.classList.add('open');
    },
    close,
  };
}
