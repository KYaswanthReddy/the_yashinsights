export interface SearchFilterProps {
  categories: string[];
  activeCategory: string;
  query: string;
}

export function renderSearchFilter(props: SearchFilterProps): string {
  const buttons = ['all', ...props.categories]
    .map((cat) => {
      const isActive = cat.toLowerCase() === props.activeCategory.toLowerCase();
      return `<button class="filter-pill ${isActive ? 'active' : ''}" data-category="${cat}">${cat}</button>`;
    })
    .join('');

  return `
    <div class="search-filter-bar" role="search">
      <input
        type="search"
        class="search-input"
        placeholder="Search architectures, patterns, or technologies..."
        value="${props.query}"
        aria-label="Search portfolio projects"
      />
      <div class="category-pills">${buttons}</div>
    </div>
  `;
}
