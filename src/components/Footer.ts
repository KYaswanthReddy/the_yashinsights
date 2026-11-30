export function renderFooter(): string {
  const currentYear = new Date().getFullYear();
  return `
    <footer class="app-footer">
      <div class="footer-container">
        <p>&copy; ${currentYear} K. Yaswanth Reddy. Built with System Design Architecture principles.</p>
        <div class="footer-links">
          <a href="https://github.com/KYaswanthReddy" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#hero">Back to Top</a>
        </div>
      </div>
    </footer>
  `;
}
