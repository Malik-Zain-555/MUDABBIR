import { useState } from "react";
import { motion } from "framer-motion";
import { THEMES, getTheme, setTheme } from "../../theme";
import { focusRing } from "./motion";

// Navbar switch for the colour theme. The track shows every theme's colour,
// the white knob sits on the current one, and each click moves it to the next
// theme (Green -> Blue -> Purple -> Brown -> Green).
export default function ThemeSwitcher({ className = "" }) {
  const [current, setCurrent] = useState(getTheme);
  const index = THEMES.findIndex((t) => t.id === current);
  const next = THEMES[(index + 1) % THEMES.length];
  const label = THEMES[index]?.label ?? THEMES[0].label;

  const cycle = () => {
    setTheme(next.id);
    setCurrent(next.id);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Colour theme: ${label}. Switch to ${next.label}`}
      title={`Colour: ${label} (click for ${next.label})`}
      className={`flex h-10 items-center gap-1 rounded-full border border-emerald-deep/15 bg-sage-tint p-1.5 transition hover:border-emerald-deep/40 ${focusRing} ${className}`}
    >
      {THEMES.map((t) => (
        <span key={t.id} className="relative flex h-7 w-7 items-center justify-center">
          {t.id === current && (
            <motion.span
              layoutId="theme-knob"
              className="absolute inset-0 rounded-full bg-surface shadow-md shadow-emerald-deep/25"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          {/* data-theme on the dot shows that theme's own colour. */}
          <span
            data-theme={t.id}
            aria-hidden="true"
            className={`relative rounded-full bg-emerald-deep transition-all duration-300 ${
              t.id === current ? "h-4 w-4 ring-2 ring-gold-accent" : "h-3 w-3 opacity-70"
            }`}
          />
        </span>
      ))}
    </button>
  );
}
