import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { fadeUp, heroContainer } from "../ui/motion";
import { codevora } from "../../data/codevoraData";
import HeroShapes from "./HeroShapes";
import { focus, wrap } from "./styles";

// Steps through the slides, unless the visitor asked for reduced motion.
// Choosing a slide by hand starts the wait again.
function useSlide(count) {
  const [index, setIndex] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => setIndex((index + 1) % count), 3500);
    return () => clearTimeout(timer);
  }, [index, count, still]);
  const move = (by) => setIndex((index + by + count) % count);
  return [index, move];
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

const arrow = `absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#14213d] shadow-md transition-colors hover:text-[#1677e8] ${focus}`;

// The first screen: it fills the window below the header. The headline is
// beside a carousel of photos, one for each service.
export default function Hero() {
  const [index, move] = useSlide(codevora.heroSlides.length);
  const slide = codevora.heroSlides[index];
  const photo = codevora.photos[slide.id];
  return (
    <motion.section
      variants={heroContainer}
      initial="hidden"
      animate="show"
      className="flex min-h-[calc(100svh-4rem)] items-center py-8"
    >
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12`}>
        <div>
          <motion.div variants={fadeUp} className="mb-5">
            <HeroShapes formation={slide.id} />
          </motion.div>
          <motion.p variants={fadeUp} className="border-l-2 border-[#9cc9f5] pl-5 text-sm font-semibold tracking-wide">
            {codevora.heroLabel}
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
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
        <motion.div
          variants={fadeUp}
          aria-roledescription="carousel"
          aria-label={codevora.carouselLabel}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl shadow-[#1677e8]/20 lg:aspect-auto lg:h-[min(72vh,36rem)]"
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={slide.id}
              src={photo.src}
              alt={photo.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14213d] to-transparent px-6 pb-5 pt-16 text-center text-xl font-semibold text-white">
            {slide.caption}
          </p>
          <button type="button" className={`${arrow} left-4`} aria-label={codevora.previousLabel} onClick={() => move(-1)}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" className={`${arrow} right-4`} aria-label={codevora.nextLabel} onClick={() => move(1)}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
