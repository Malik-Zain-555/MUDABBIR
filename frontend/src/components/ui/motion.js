// Shared motion settings for framer-motion. Import these instead of writing
// new timings so every page moves the same way.

export const EASE = [0.22, 1, 0.36, 1];

// Parent of a hero: children appear one after another.
export const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

// Child of heroContainer: fade up with a slight scale.
export const fadeUp = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

// Card hover lift (plain Tailwind, no JS).
export const cardHover = "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

// Shared focus ring for links and buttons on light backgrounds.
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";
