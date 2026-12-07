import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, GraduationCap, Layers, Sparkles } from "lucide-react";
import { services, QURAN_PATH } from "../../data/landingData";
import ComingSoon from "./ComingSoon";
import IslamicStar from "../ui/IslamicStar";
import { EASE, fadeUp, heroContainer } from "../ui/motion";

// Icon per service id (landingData.services).
const ICONS = { "quran-reader": BookOpen, "subject-study": Layers, mcc: GraduationCap, "ai-duroos": Sparkles };

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  exit: (dir) => ({ opacity: 0, x: dir * -60, transition: { duration: 0.3, ease: EASE } }),
};

function Arrow({ dir, onClick }) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous service" : "Next service"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

// Landing hero: title, then a carousel of the four services.
export default function ServicesCarousel() {
  const [[i, dir], setState] = useState([0, 1]);
  const n = services.length;
  const go = (d) => setState(([cur]) => [(cur + d + n) % n, d]);
  const s = services[i];
  const Icon = ICONS[s.id] ?? BookOpen;

  return (
    <section aria-label="Our services" className="bg-islamic-pattern relative overflow-hidden text-white">
      <IslamicStar
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] text-gold-accent/10"
        strokeWidth={0.3}
      />
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:pb-20 sm:pt-16"
      >
        <motion.p
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-gold-accent/40 bg-gold-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold-accent"
        >
          <IslamicStar className="h-3.5 w-3.5" />
          Subject Specific Study of Quran al-Hakeem
        </motion.p>
        <motion.h1 variants={fadeUp} className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Reflect on the Quran, <span className="text-gold-accent">one subject</span> at a time.
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
          Read every ayah, follow Quranic subjects, take short courses and study AI-drafted duroos, all reviewed by scholars.
        </motion.p>

        <motion.div
          variants={fadeUp}
          aria-roledescription="carousel"
          className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/20 backdrop-blur-sm"
        >
          <div className="relative min-h-[340px] sm:min-h-[300px]">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.article
                key={s.id}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                aria-label={`${i + 1} of ${n}: ${s.title}`}
                className="flex flex-col items-center justify-between gap-6 px-6 py-10 sm:px-12 md:flex-row md:gap-10"
              >
                <div className="max-w-lg text-center md:text-left">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-accent text-emerald-deep shadow-lg shadow-gold-accent/30">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{s.title}</h2>
                  <p className="mt-3 text-base text-white/80 sm:text-lg">{s.blurb}</p>
                  <div className="mt-6">
                    {s.live ? (
                      <a
                        href={s.href ?? QURAN_PATH}
                        className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-deep shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {s.cta ?? "Open the Quran reader"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    ) : (
                      <ComingSoon />
                    )}
                  </div>
                </div>
                <p lang="ar" dir="rtl" className="select-none font-arabic text-6xl text-gold-accent/40 sm:text-7xl md:text-8xl" aria-hidden="true">
                  {s.arabic}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 sm:px-6">
            <Arrow dir="left" onClick={() => go(-1)} />
            <div className="flex justify-center gap-2" role="tablist" aria-label="Choose a service">
              {services.map((sv, idx) => (
                <button
                  key={sv.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={sv.title}
                  onClick={() => setState([idx, idx > i ? 1 : -1])}
                  className="relative h-2.5 w-6 rounded-full bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {idx === i && (
                    <motion.span layoutId="carousel-dot" className="absolute inset-0 rounded-full bg-gold-accent" />
                  )}
                </button>
              ))}
            </div>
            <Arrow dir="right" onClick={() => go(1)} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
