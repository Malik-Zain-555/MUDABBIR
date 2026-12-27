import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, heroContainer } from "../ui/motion";
import { codevora } from "../../data/codevoraData";
import { focus, wrap } from "./styles";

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

// The first screen: it fills the window below the header.
export default function Hero() {
  const slide = codevora.heroSlides[useSlide(codevora.heroSlides.length)];
  const photo = codevora.photos[slide.id];
  return (
    <motion.section
      variants={heroContainer}
      initial="hidden"
      animate="show"
      className="flex min-h-[calc(100svh-4rem)] items-center pb-16 pt-10"
    >
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <motion.p variants={fadeUp} className="border-l-2 border-[#9cc9f5] pl-5 text-sm font-semibold tracking-wide">
            {codevora.heroLabel}
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {codevora.heroTitle}
            <Slide text={slide.word} className="text-[#1677e8]" />
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg font-light leading-8 text-[#14213d]/75">
            {codevora.headline}
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="#contact"
            className={`group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#14213d] px-8 py-3 text-sm font-semibold transition-colors hover:border-[#1677e8] hover:bg-[#1677e8] hover:text-white ${focus}`}
          >
            {codevora.heroCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </motion.a>
        </div>
        <motion.div variants={fadeUp} className="w-full text-center">
          <div className="mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl shadow-[#1677e8]/20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={slide.id}
                src={photo.src}
                alt={photo.alt}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          <Slide text={slide.caption} className="mt-4 text-xl font-semibold text-[#14213d]/60" />
        </motion.div>
      </div>
    </motion.section>
  );
}
