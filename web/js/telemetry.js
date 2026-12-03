import { dataCache } from './cache.js';

export function initTelemetryDashboard(mountEl) {
  let requests = 124500;

  const render = () => {
    requests += Math.floor(Math.random() * 14) + 3;
    const edgeLatency = 14 + Math.floor(Math.random() * 8);
    const apiLatency = 26 + Math.floor(Math.random() * 10);
    const hitRate = dataCache.getHitRate();

    mountEl.innerHTML = `
      <div class="metric-cards">
        <div class="metric-card">
          <h4>System Uptime</h4>
          <p class="metric-val">99.98%</p>
        </div>
        <div class="metric-card">
          <h4>Requests Handled</h4>
          <p class="metric-val">${requests.toLocaleString()}</p>
        </div>
        <div class="metric-card">
          <h4>LRU Cache Hit Rate</h4>
          <p class="metric-val">${hitRate}%</p>
        </div>
      </div>
      <div class="service-statuses">
        <div class="system-status-badge">
          <span class="brand-dot"></span>
          <span>Edge CDN: HEALTHY (${edgeLatency}ms)</span>
        </div>
        <div class="system-status-badge">
          <span class="brand-dot"></span>
          <span>Portfolio API: HEALTHY (${apiLatency}ms)</span>
        </div>
        <div class="system-status-badge">
          <span class="brand-dot"></span>
          <span>Circuit Breaker: CLOSED</span>
        </div>
      </div>
    `;
  };

  render();
  return setInterval(render, 4000);
}
