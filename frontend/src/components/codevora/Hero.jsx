import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp, heroContainer } from "../ui/motion";
import { codevora } from "../../data/codevoraData";
import { button, wrap } from "./styles";

// Steps through the slides, unless the visitor asked for reduced motion.
function useSlide(count) {
  const [index, setIndex] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 2800);
    return () => clearInterval(timer);
  }, [count, still]);
  return index;
}

function Slide({ text, className }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={text}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        transition={{ duration: 0.35 }}
        className={`block ${className}`}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

// A metal model: one core joined to three spheres, one for each service.
function Molecule() {
  const spheres = [
    [200, 70, 44],
    [70, 290, 44],
    [330, 290, 44],
    [200, 210, 66],
  ];
  return (
    <svg viewBox="0 0 400 380" aria-hidden="true" className="w-full motion-safe:animate-[cv-float_7s_ease-in-out_infinite]">
      <defs>
        <radialGradient id="cv-metal" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#cfe4fc" />
          <stop offset=".75" stopColor="#5b9ce8" />
          <stop offset="1" stopColor="#1d4f91" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="356" rx="150" ry="12" fill="#1677e8" opacity=".12" />
      {spheres.slice(0, 3).map(([x, y]) => (
        <line key={`${x}-${y}`} x1="200" y1="210" x2={x} y2={y} stroke="#9fc4ee" strokeWidth="13" strokeLinecap="round" />
      ))}
      {spheres.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="url(#cv-metal)" />
      ))}
    </svg>
  );
}

// The first screen: it fills the window below the header.
export default function Hero() {
  const word = useSlide(codevora.heroWords.length);
  return (
    <motion.section
      variants={heroContainer}
      initial="hidden"
      animate="show"
      className="flex min-h-[calc(100svh-4rem)] items-center pb-16 pt-10"
    >
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <motion.p variants={fadeUp} className="border-l-2 border-[#9cc9f5] pl-5 text-sm font-semibold tracking-wide">
            {codevora.heroLabel}
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {codevora.heroTitle}
            <Slide text={codevora.heroWords[word]} className="text-[#1677e8]" />
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg font-light leading-8 text-[#14213d]/75">
            {codevora.headline}
          </motion.p>
          <motion.a variants={fadeUp} href="#contact" className={`mt-8 !py-2 !pr-2 ${button}`}>
            {codevora.heroCta}
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-[#1677e8]">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </motion.a>
        </div>
        <motion.div variants={fadeUp} className="mx-auto w-full max-w-md text-center">
          <Molecule />
          <Slide text={codevora.services[word % codevora.services.length].title} className="mt-4 text-xl font-semibold text-[#14213d]/50" />
        </motion.div>
      </div>
    </motion.section>
  );
}
