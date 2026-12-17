// Shared Tailwind class strings built from the design tokens.

// White card used for every content section.
export const surfaceCard = "rounded-3xl border border-emerald-deep/10 bg-surface p-6 shadow-sm sm:p-8";

// Filled and outline pill buttons.
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-deep/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-rich active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep disabled:pointer-events-none disabled:opacity-50";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-emerald-deep/20 bg-surface px-4 py-2 text-sm font-bold text-emerald-deep transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-deep hover:bg-sage-tint active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";

// Small sage label chip.
export const chip = "inline-flex items-center gap-1 rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-emerald-deep";

// Gold "AI" badge.
export const aiBadge =
  "inline-flex items-center gap-1 rounded-full border border-gold-accent/50 bg-gold-accent/15 px-2.5 py-0.5 text-xs font-bold text-emerald-deep";

// Card that is clickable as a whole without nesting links: the title's link
// (cardLink) stretches over the card, and the card shows its focus ring. Any
// other button or link inside the card needs `relative z-10` to sit above it.
export const linkCard =
  "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface p-6 shadow-sm hover:border-gold-accent/50 has-[[data-card-link]:focus-visible]:outline-2 has-[[data-card-link]:focus-visible]:outline-offset-2 has-[[data-card-link]:focus-visible]:outline-emerald-deep";
export const cardLink = "outline-none after:absolute after:inset-0 after:content-['']";
