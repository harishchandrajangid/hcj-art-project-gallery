const glyphs: Record<string, string> = {
  "shopping-bag": "\uf290",
  "vuejs": "\uf41f",
  "laptop-code": "\uf5fc",
  "image": "\uf03e",
  "book": "\uf02d",
  "phone-alt": "\uf879",
  "github": "\uf09b",
  "gem": "\uf3a5",
  "heartbeat": "\uf21e",
  "credit-card": "\uf09d",
  "circle": "\uf111",
  "hands": "\uf4c2",
  "squarespace": "\uf5be",
  "life-ring": "\uf1cd",
  "check": "\uf00c",
  "atom": "\uf5d2",
  "wix": "\uf5cf",
  "search": "\uf002",
  "plus-circle": "\uf055",
  "file-alt": "\uf15c",
  "globe-americas": "\uf57d",
  "wordpress": "\uf19a",
  "spray-can": "\uf5bd",
  "gamepad": "\uf11b",
  "dog": "\uf6d3",
  "leaf": "\uf06c",
  "google": "\uf1a0",
  "seedling": "\uf4d8",
  "js": "\uf3b8",
  "globe": "\uf0ac",
  "html5": "\uf13b",
  "css3": "\uf13c",
  "paint-brush": "\uf1fc"
};
const brands = new Set(['html5', 'css3', 'js', 'wordpress', 'github', 'vuejs', 'wix', 'squarespace', 'google']);

export function OriginalIcon({ name }: { name: string }) {
  return <span aria-hidden="true" className={`original-icon ${brands.has(name) ? 'original-brand' : ''}`}>{glyphs[name] ?? glyphs['globe']}</span>;
}
