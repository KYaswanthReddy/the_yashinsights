import { fetchCachedJson } from './cache.js';

export function createModalController(modalEl, titleEl, descEl, diagramEl, closeBtn) {
  let caseStudiesPromise = null;

  const getCaseStudies = () => {
    if (!caseStudiesPromise) {
      caseStudiesPromise = fetchCachedJson('./src/data/caseStudies.json').catch(() => []);
    }
    return caseStudiesPromise;
  };

  const copyBtn = modalEl?.querySelector('#modal-copy-btn');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard?.writeText(diagramEl.textContent || '');
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy Blueprint'; }, 1500);
    } catch {
      copyBtn.textContent = 'Copy Failed';
    }
  });

  const close = () => modalEl.classList.remove('open');

  closeBtn?.addEventListener('click', close);
  modalEl?.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) close();
  });

  return {
    async open(project) {
      titleEl.textContent = `${project.title} — System Blueprint`;
      descEl.textContent = project.architectureDescription;

      const studies = await getCaseStudies();
      const study = studies.find((s) => s.slug === project.slug);
      const tags = project.tags.map((t) => t.name).join(' | ');

      const lines = [
        `[Client] ---> [Edge Cache / Gateway]`,
        `                   |`,
        `                   v`,
        `       [${project.title}]`,
        `       Stack: ${tags}`,
        `       Throughput: ${project.metrics?.throughput || 'N/A'} | Latency: ${project.metrics?.latency || 'N/A'}`,
      ];

      if (study) {
        lines.push(
          ``,
          `--- Architectural Trade-offs ---`,
          `Bottleneck : ${study.bottleneck}`,
          `Solution   : ${study.solution}`,
          `Trade-off  : ${study.tradeoffs}`
        );
      }

      diagramEl.textContent = lines.join('\n');
      modalEl.classList.add('open');
    },
    close,
  };
}
