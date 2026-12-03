import { fetchCachedJson } from './cache.js';

export async function initProfileSections(skillsMount, experienceMount) {
  const [skills, experience] = await Promise.all([
    fetchCachedJson('./src/data/skills.json'),
    fetchCachedJson('./src/data/experience.json'),
  ]);

  const grouped = {};
  for (const s of skills) {
    if (!grouped[s.category]) grouped[s.category] = [];
    grouped[s.category].push(s);
  }

  skillsMount.innerHTML = `<div class="skill-matrix">${Object.entries(grouped)
    .map(
      ([cat, items]) => `
        <div class="skill-category">
          <h3>${cat}</h3>
          <div class="skill-chips">
            ${items.map((i) => `<span class="chip chip-${i.level.toLowerCase()}">${i.name}</span>`).join('')}
          </div>
        </div>
      `
    )
    .join('')}</div>`;

  experienceMount.innerHTML = `<div class="timeline-container">${experience
    .map(
      (e) => `
        <article class="timeline-item">
          <div class="timeline-content">
            <span class="timeline-year">${e.year}</span>
            <h3>${e.role} @ ${e.organization}</h3>
            <p>${e.description}</p>
            <ul>${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
          </div>
        </article>
      `
    )
    .join('')}</div>`;
}
