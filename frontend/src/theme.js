// Colour themes. Each theme swaps the brand tokens in index.css
// ([data-theme="…"] blocks), so every page follows without other changes.
// index.html applies the saved theme before the first paint (no flash).

export const THEMES = [
  { id: "green", label: "Green" },
  { id: "blue", label: "Blue" },
  { id: "purple", label: "Purple" },
  { id: "brown", label: "Brown" },
];

export const THEME_KEY = "mudabbir:v1:theme";
const DEFAULT = "green";

export function getTheme() {
  const t = document.documentElement.dataset.theme;
  return THEMES.some((x) => x.id === t) ? t : DEFAULT;
}

export function setTheme(id) {
  document.documentElement.dataset.theme = id;
  // Browser UI colour (mobile address bar) follows the theme's deep colour.
  const deep = getComputedStyle(document.documentElement).getPropertyValue("--color-emerald-deep").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", deep);
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // storage blocked: the theme still applies for this visit
  }
}
