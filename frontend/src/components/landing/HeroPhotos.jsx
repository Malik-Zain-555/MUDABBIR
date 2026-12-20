import { useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "../ui/motion";

// Photos for a hero slide, laid out like a university portal banner: a faded,
// emerald-tinted photo behind the whole slide, a tall rounded photo panel on
// the right and a round thumbnail overlapping its lower-left edge. Paths and credits live in
// landingData (services[].photos). Nothing is drawn, not even the frame,
// until the photo has actually loaded, so a missing file leaves no trace.

function useLoaded() {
  const [state, setState] = useState("loading"); // loading | ok | failed
  return [state, { onLoad: () => setState("ok"), onError: () => setState("failed") }];
}

// Full-bleed background, tinted so the white text stays readable.
// The emerald base lives inside the fading layer (and the layer is isolated) so
// the photo's luminosity blend always has green under it. Without it, the blend
// only kicks in once the fade reaches full opacity, and the photo flashes in its
// real colours first.
export function HeroBackdrop({ photo }) {
  const [state, handlers] = useLoaded();
  if (!photo?.src || state === "failed") return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate"
      initial={{ opacity: 0 }}
      animate={{ opacity: state === "ok" ? 1 : 0, transition: { duration: 0.6, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <div className="bg-islamic-pattern absolute inset-0" />
      <img src={photo.src} alt="" decoding="async" {...handlers} className="h-full w-full object-cover opacity-50 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep via-emerald-deep/80 to-emerald-deep/25" />
    </motion.div>
  );
}

// Main photo: an upright rounded panel with a slow zoom and a thin gold inset border.
function PhotoPanel({ photo }) {
  const [state, handlers] = useLoaded();
  if (!photo?.src || state === "failed") return null;
  const ok = state === "ok";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={ok ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
      className="absolute inset-y-0 right-0 w-[80%] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/30 ring-1 ring-white/15"
    >
      <motion.img
        src={photo.src}
        alt={photo.alt ?? ""}
        decoding="async"
        {...handlers}
        initial={{ scale: 1.08 }}
        animate={ok ? { scale: 1 } : { scale: 1.08 }}
        transition={{ duration: 6, ease: "easeOut" }}
        className="h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-emerald-deep/70 via-transparent to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-gold-accent/40" />
    </motion.div>
  );
}

// Second photo: a round thumbnail over the panel's lower-left edge.
function PhotoBadge({ photo }) {
  const [state, handlers] = useLoaded();
  if (!photo?.src || state === "failed") return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={state === "ok" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ delay: 0.18, duration: 0.45, ease: EASE }}
      className="absolute bottom-10 left-0 z-10 h-36 w-36 overflow-hidden rounded-full border-4 border-surface shadow-xl shadow-black/30 ring-2 ring-gold-accent/60 lg:h-44 lg:w-44"
    >
      <img src={photo.src} alt={photo.alt ?? ""} decoding="async" {...handlers} className="h-full w-full object-cover" />
    </motion.div>
  );
}

export function HeroPhotoStack({ frames = [] }) {
  const [main, badge] = frames;
  return (
    <>
      <PhotoPanel key={main?.src} photo={main} />
      <PhotoBadge key={badge?.src} photo={badge} />
    </>
  );
}

// "Photos: name, licence" line for the slide's photos (needed for CC BY / BY-SA).
export function HeroCredits({ photos }) {
  const all = [photos?.background, ...(photos?.frames ?? [])].filter((p) => p?.src && p.credit);
  if (!all.length) return null;
  return (
    <p className="absolute bottom-2 right-4 max-w-[60%] truncate text-right text-[10px] text-white/45">
      Photos: {all.map((p) => p.credit).join(" · ")}
    </p>
  );
}
