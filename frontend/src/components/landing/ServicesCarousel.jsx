import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { services, QURAN_PATH } from "../../data/landingData";
import ComingSoon from "./ComingSoon";
import { HeroBackdrop, HeroCredits, HeroPhotoStack } from "./HeroPhotos";
import { EASE } from "../ui/motion";

const AUTOPLAY_MS = 5000;

// Text column: each line arrives in turn whenever the slide changes.
const textGroup = {
  enter: {},
  center: { transition: { staggerChildren: 0.05, delayChildren: 0.03 } },
  exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};
const line = {
  enter: { opacity: 0, y: 18 },
  center: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.15, ease: EASE } },
};
const word = {
  enter: { opacity: 0, y: "0.6em" },
  center: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};
const visual = {
  enter: (dir) => ({ opacity: 0, x: dir * 70 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
  exit: (dir) => ({ opacity: 0, x: dir * -50, transition: { duration: 0.18, ease: EASE } }),
};

// Where the soft gold glow sits behind each slide, so every change feels like a new scene.
const GLOWS = ["78% 30%", "22% 70%", "80% 80%", "30% 20%"];

function Arrow({ dir, onClick }) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous slide" : "Next slide"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

// Landing hero: a full-width carousel, one slide per service.
export default function ServicesCarousel() {
  const [[i, dir], setState] = useState([0, 1]);
  // Autoplay runs until the visitor presses pause. It starts paused only for
  // people who asked their system for reduced motion; play still works for them.
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const n = services.length;
  const s = services[i];
  const autoplay = !paused;

  const go = useCallback((d) => setState(([cur]) => [(cur + d + n) % n, d]), [n]);

  // Fetch every slide's photos once, so a slide never waits for its images
  // (photos only appear after they load).
  useEffect(() => {
    services.forEach(({ photos }) =>
      [photos?.background, ...(photos?.frames ?? [])].forEach((p) => {
        if (p?.src) new Image().src = p.src;
      }),
    );
  }, []);

  // Advance on a timer; skip the step while the tab is in the background.
  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => {
      if (!document.hidden) go(1);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [autoplay, i, go]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Mudabbir services"
      onKeyDown={onKeyDown}
      className="bg-islamic-pattern relative overflow-hidden text-white"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={{ backgroundPosition: GLOWS[i % GLOWS.length] }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{
          backgroundImage: "radial-gradient(circle, color-mix(in oklab, var(--color-gold-accent) 18%, transparent), transparent 45%)",
          backgroundSize: "200% 200%",
        }}
      />
      <AnimatePresence initial={false}>
        <HeroBackdrop key={s.id} photo={s.photos?.background} />
      </AnimatePresence>

      <div className="relative mx-auto grid h-[620px] max-w-7xl items-center px-6 pb-24 pt-10 sm:h-[560px] sm:px-16 md:h-[600px] md:pb-20 md:pt-14 lg:h-[640px] lg:px-20">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.article
            key={s.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${s.eyebrow}`}
            className="grid items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12"
            initial="enter"
            animate="center"
            exit="exit"
          >
            <motion.div variants={textGroup} className="text-center md:text-left">
              <motion.h2
                variants={textGroup}
                className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
              >
                {s.title.split(" ").map((w, idx) => (
                  <motion.span key={idx} variants={word} className="inline-block">
                    {w}&nbsp;
                  </motion.span>
                ))}
              </motion.h2>
              <motion.p variants={line} className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg md:mx-0">
                {s.blurb}
              </motion.p>
              {s.facts && (
                <motion.ul variants={line} className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                  {s.facts.map((f) => (
                    <li key={f} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                      {f}
                    </li>
                  ))}
                </motion.ul>
              )}
              <motion.div variants={line} className="mt-8">
                {s.live ? (
                  <a
                    href={s.href ?? QURAN_PATH}
                    className="group inline-flex items-center gap-2 rounded-full bg-gold-accent px-6 py-3 text-sm font-bold text-emerald-deep shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {s.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                ) : (
                  <ComingSoon />
                )}
              </motion.div>
            </motion.div>

            <motion.div custom={dir} variants={visual} aria-hidden="true" className="hidden justify-end md:flex">
              <div className="relative h-[440px] w-full max-w-lg lg:h-[500px]">
                <HeroPhotoStack frames={s.photos?.frames} />
              </div>
            </motion.div>
          </motion.article>
        </AnimatePresence>
      </div>

      <HeroCredits photos={s.photos} />

      {/* Side arrows, like a portal banner */}
      <div className="absolute left-2 top-1/2 hidden -translate-y-1/2 sm:block lg:left-4">
        <Arrow dir="left" onClick={() => go(-1)} />
      </div>
      <div className="absolute right-2 top-1/2 hidden -translate-y-1/2 sm:block lg:right-4">
        <Arrow dir="right" onClick={() => go(1)} />
      </div>

      {/* Slide picker; the active bar fills while autoplay counts down */}
      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-3">
        <div className="sm:hidden">
          <Arrow dir="left" onClick={() => go(-1)} />
        </div>
        <div className="flex gap-2" role="group" aria-label="Choose a slide">
          {services.map((sv, idx) => (
            <button
              key={sv.id}
              type="button"
              aria-label={`Slide ${idx + 1}: ${sv.eyebrow}`}
              aria-current={idx === i ? "true" : undefined}
              onClick={() => idx !== i && setState([idx, idx > i ? 1 : -1])}
              className={`relative h-2 overflow-hidden rounded-full bg-white/25 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                idx === i ? "w-12" : "w-6 hover:bg-white/40"
              }`}
            >
              {idx === i && (
                <motion.span
                  key={`${i}-${autoplay}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-gold-accent"
                  initial={{ width: autoplay ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={autoplay ? { duration: AUTOPLAY_MS / 1000, ease: "linear" } : { duration: 0 }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <div className="sm:hidden">
          <Arrow dir="right" onClick={() => go(1)} />
        </div>
      </div>
    </section>
  );
}
