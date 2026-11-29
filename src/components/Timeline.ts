export interface TimelineEvent {
  year: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
}

export function renderTimeline(events: TimelineEvent[]): string {
  const itemsHtml = events
    .map(
      (e) => `
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <span class="timeline-year">${e.year}</span>
          <h3>${e.role} @ ${e.organization}</h3>
          <p>${e.description}</p>
          <ul>${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      </div>
    `
    )
    .join('');

  return `<div class="timeline-container">${itemsHtml}</div>`;
}
