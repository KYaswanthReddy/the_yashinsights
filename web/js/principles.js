import { fetchCachedJson } from './cache.js';

export async function initPrinciplesSection(mountEl) {
  if (!mountEl) return;
  const principles = await fetchCachedJson('./src/data/principles.json');
  mountEl.innerHTML = principles
    .map(
      (item, idx) => `
      <div class="arch-node">
        <h3>0${idx + 1}. ${item.title}</h3>
        <p>${item.detail}</p>
      </div>
    `
    )
    .join('');
}
