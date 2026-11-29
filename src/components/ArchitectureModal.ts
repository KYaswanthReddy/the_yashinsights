export interface ArchitectureDiagramData {
  diagramId: string;
  title: string;
  mermaidCode: string;
  description: string;
}

export function renderArchitectureModal(data: ArchitectureDiagramData): string {
  return `
    <div class="modal-backdrop" id="modal-${data.diagramId}">
      <div class="modal-dialog">
        <header class="modal-header">
          <h3>${data.title}</h3>
          <button class="modal-close" aria-label="Close modal">&times;</button>
        </header>
        <div class="modal-body">
          <p>${data.description}</p>
          <div class="mermaid-diagram" data-diagram="${data.diagramId}">
            ${data.mermaidCode}
          </div>
        </div>
      </div>
    </div>
  `;
}
