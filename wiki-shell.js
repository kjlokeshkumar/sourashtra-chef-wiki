import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

const NAV_ITEMS = [
  { href: 'index.html', icon: '🏠', label: 'System Overview' },
  { href: 'features.html', icon: '✨', label: 'Product Features' },
  { href: 'stack.html', icon: '🧱', label: 'Tech & Infra Stack' },
  { href: 'security.html', icon: '🔐', label: 'Security & Data Model' },
  { href: 'apis.html', icon: '🔌', label: 'API Reference' },
  { href: 'workflows.html', icon: '⚡', label: 'Core Workflows' },
  { href: 'release.html', icon: '🚀', label: 'CI/CD & OTA Pipeline' },
  { href: 'translations.html', icon: '🌐', label: '3-Lang Glossary' },
  { href: 'backlog.html', icon: '📋', label: 'Product Backlog' },
];

const currentFile = window.location.pathname.split('/').pop() || 'index.html';

const sidebar = document.getElementById('wiki-sidebar');
if (sidebar) {
  sidebar.innerHTML = `
    <div class="brand">
      <div class="brand-badge">👨‍🍳</div>
      <div class="brand-name">Sourashtra Chef</div>
    </div>
    <span class="version-pill">v1.26.0 · Engineering Wiki</span>
    <div class="nav-label">Pages</div>
    ${NAV_ITEMS.map(
      (item) =>
        `<a class="nav-link ${currentFile === item.href ? 'active' : ''}" href="${item.href}">${item.icon} ${item.label}</a>`,
    ).join('')}
    <div class="nav-label">App Links</div>
    <a class="nav-link" href="https://apps.apple.com/app/sourashtra-chef/id6845915218" target="_blank" rel="noopener">🍎 iOS App Store</a>
    <a class="nav-link" href="https://play.google.com/store/apps/details?id=com.fridge.ai" target="_blank" rel="noopener">🤖 Google Play Store</a>
    <a class="nav-link" href="https://fridge-inventory-one.vercel.app" target="_blank" rel="noopener">🌐 App Website</a>
  `;
}

mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  flowchart: {
    nodeSpacing: 55,
    rankSpacing: 68,
    padding: 18,
    curve: 'basis',
    useMaxWidth: false,
  },
  sequence: {
    actorMargin: 60,
    messageMargin: 42,
    boxMargin: 12,
    useMaxWidth: false,
  },
  themeVariables: {
    fontSize: '16px',
    primaryColor: '#deebff',
    primaryTextColor: '#172b4d',
    primaryBorderColor: '#0052cc',
    lineColor: '#0052cc',
    secondaryColor: '#f4f5f7',
    tertiaryColor: '#ffffff',
    actorBkg: '#deebff',
    actorBorder: '#0052cc',
    actorTextColor: '#172b4d',
    signalColor: '#0052cc',
    signalTextColor: '#172b4d',
    noteBkgColor: '#e9f2ff',
    noteTextColor: '#172b4d',
  },
});
