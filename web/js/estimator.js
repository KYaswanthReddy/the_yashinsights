export function estimateSystemCapacity({ rps, cacheHitPct, payloadKb }) {
  const safeRps = Math.max(1, Number(rps) || 1);
  const hitRatio = Math.min(99, Math.max(0, Number(cacheHitPct) || 0)) / 100;
  const kb = Math.max(1, Number(payloadKb) || 1);

  const originRps = Math.ceil(safeRps * (1 - hitRatio));
  const bandwidthMbps = Number(((safeRps * kb * 8) / 1000).toFixed(2));
  const estimatedP95Ms = Math.round(8 + (1 - hitRatio) * 42 + Math.log10(safeRps) * 4);
  const recommendedNodes = Math.max(2, Math.ceil(originRps / 1500));

  return { originRps, bandwidthMbps, estimatedP95Ms, recommendedNodes };
}

export function initCapacityEstimator(mountEl) {
  if (!mountEl) return;

  mountEl.innerHTML = `
    <div class="estimator-grid">
      <div class="estimator-controls">
        <label class="estimator-field">
          <span>Traffic Load: <strong id="est-rps-val">5,000</strong> req/sec</span>
          <input id="est-rps" type="range" min="100" max="50000" step="100" value="5000" />
        </label>
        <label class="estimator-field">
          <span>Edge/LRU Cache Hit Rate: <strong id="est-cache-val">85</strong>%</span>
          <input id="est-cache" type="range" min="0" max="99" step="1" value="85" />
        </label>
        <label class="estimator-field">
          <span>Avg Payload Size: <strong id="est-kb-val">16</strong> KB</span>
          <input id="est-kb" type="range" min="1" max="256" step="1" value="16" />
        </label>
      </div>
      <div class="metric-cards" id="est-results"></div>
    </div>
  `;

  const rpsEl = mountEl.querySelector('#est-rps');
  const cacheEl = mountEl.querySelector('#est-cache');
  const kbEl = mountEl.querySelector('#est-kb');
  const outEl = mountEl.querySelector('#est-results');

  const update = () => {
    const rps = Number(rpsEl.value);
    const cacheHitPct = Number(cacheEl.value);
    const payloadKb = Number(kbEl.value);

    mountEl.querySelector('#est-rps-val').textContent = rps.toLocaleString();
    mountEl.querySelector('#est-cache-val').textContent = String(cacheHitPct);
    mountEl.querySelector('#est-kb-val').textContent = String(payloadKb);

    const res = estimateSystemCapacity({ rps, cacheHitPct, payloadKb });
    outEl.innerHTML = `
      <div class="metric-card"><h4>Origin QPS</h4><p class="metric-val">${res.originRps.toLocaleString()}</p></div>
      <div class="metric-card"><h4>Egress Bandwidth</h4><p class="metric-val">${res.bandwidthMbps} Mbps</p></div>
      <div class="metric-card"><h4>Estimated p95</h4><p class="metric-val">${res.estimatedP95Ms} ms</p></div>
      <div class="metric-card"><h4>Min Origin Nodes</h4><p class="metric-val">${res.recommendedNodes}</p></div>
    `;
  };

  [rpsEl, cacheEl, kbEl].forEach((el) => el?.addEventListener('input', update));
  update();
}
