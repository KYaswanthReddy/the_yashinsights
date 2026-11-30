export interface SkillItem {
  name: string;
  category: 'Distributed Systems' | 'Cloud & DevOps' | 'Frontend Engineering' | 'Databases';
  level: 'Expert' | 'Advanced' | 'Proficient';
  icon?: string;
}

export function renderSkillMatrix(skills: SkillItem[]): string {
  const grouped: Record<string, SkillItem[]> = {};
  for (const s of skills) {
    if (!grouped[s.category]) grouped[s.category] = [];
    grouped[s.category].push(s);
  }

  const sectionsHtml = Object.entries(grouped)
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
    .join('');

  return `<section class="skill-matrix" id="skills">${sectionsHtml}</section>`;
}
