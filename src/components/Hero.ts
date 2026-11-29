export function renderHero(): string {
  return `
    <section class="hero-section" id="hero">
      <div class="hero-content">
        <span class="eyebrow">Engineering & Scalability</span>
        <h1 class="hero-title">Architecting Resilient, High-Throughput Systems</h1>
        <p class="hero-subtitle">
          Portfolio showcasing modular distributed systems, event-driven pipelines, and high-performance cloud architectures.
        </p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">Explore Architecture</a>
          <a href="#telemetry" class="btn btn-secondary">System Telemetry</a>
        </div>
      </div>
    </section>
  `;
}
