import { initThemeToggle } from './theme.js';
import { initProjectsSection } from './projects.js';
import { createModalController } from './modal.js';
import { initProfileSections } from './profile.js';
import { initTelemetryDashboard } from './telemetry.js';
import { initContactForm } from './contact.js';
import { initCommandPalette } from './commandPalette.js';
import { clientAnalytics } from './analytics.js';
import { initScrollSpy } from './scrollspy.js';
import { initCapacityEstimator } from './estimator.js';
import { initScrollTopButton } from './scrollTop.js';
import { initPrinciplesSection } from './principles.js';

async function bootstrapPortfolio() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initThemeToggle(document.getElementById('theme-toggle-btn'));
  initScrollSpy();
  initScrollTopButton(document.getElementById('scroll-top-btn'));
  initCommandPalette(document.getElementById('command-palette'), document.getElementById('palette-trigger-btn'));

  const modal = createModalController(
    document.getElementById('arch-modal'),
    document.getElementById('modal-title'),
    document.getElementById('modal-desc'),
    document.getElementById('modal-diagram'),
    document.getElementById('modal-close-btn')
  );

  await Promise.all([
    initProjectsSection({
      gridEl: document.getElementById('projects-grid'),
      countEl: document.getElementById('projects-count'),
      searchEl: document.getElementById('project-search'),
      pillsEl: document.getElementById('category-pills'),
      onInspect: (project) => { clientAnalytics.track('project_inspected', { slug: project.slug }); modal.open(project); },
    }),
    initPrinciplesSection(document.getElementById('principles-mount')),
    initProfileSections(
      document.getElementById('skills-mount'),
      document.getElementById('experience-mount')
    ),
  ]);

  clientAnalytics.track('portfolio_bootstrapped');
  initCapacityEstimator(document.getElementById('estimator-mount'));
  initTelemetryDashboard(document.getElementById('telemetry-mount'));
  initContactForm(
    document.getElementById('contact-form'),
    document.getElementById('toast-container')
  );
}

bootstrapPortfolio().catch((err) => console.error('[Portfolio] Bootstrap failed:', err));
