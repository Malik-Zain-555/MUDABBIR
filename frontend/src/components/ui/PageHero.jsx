import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import IslamicStar from "./IslamicStar";
import { fadeUp, heroContainer } from "./motion";

// Shared hero / banner: islamic pattern background and a staggered entrance.
//   eyebrow   small gold label above the title
//   arabic    large Arabic line (rendered rtl, font-arabic)
//   title     the page's <h1>
//   intro     paragraph under the title
//   children  extra row (chips, buttons) under the intro
//   backHref / backLabel   "← back" link at the top
//   center    centre the text (detail banners)
//   compact   about a third less vertical padding (list pages)
//   width     max-width class of the inner container
//   className / backClassName   extra classes (print hooks such as khutbaat-banner)
export default function PageHero({
  eyebrow,
  arabic,
  title,
  intro,
  children,
  backHref,
  backLabel,
  center = false,
  compact = false,
  width = "max-w-6xl",
  className = "",
  backClassName = "",
}) {
  const align = center ? "items-center text-center" : "items-start text-left";
  return (
    <section className={`bg-islamic-pattern relative overflow-hidden text-white ${className}`}>
      {/* Large decorative star, bottom right */}
      <IslamicStar
        className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 text-gold-accent/15 sm:h-96 sm:w-96"
        strokeWidth={0.4}
      />
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className={`relative mx-auto flex ${width} flex-col ${align} px-4 ${compact ? "pb-10 pt-5 sm:pb-14 sm:pt-8" : "pb-14 pt-8 sm:pb-20 sm:pt-12"}`}
      >
        {backHref && (
          <motion.a
            variants={fadeUp}
            href={backHref}
            className={`group mb-8 inline-flex items-center gap-1.5 self-start rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white/85 backdrop-blur-sm transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${backClassName}`}
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            {backLabel}
          </motion.a>
        )}
        {eyebrow && (
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-gold-accent/40 bg-gold-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold-accent"
          >
            <IslamicStar className="h-3.5 w-3.5" />
            {eyebrow}
          </motion.p>
        )}
        {arabic && (
          <motion.p variants={fadeUp} lang="ar" dir="rtl" className="mt-5 font-arabic text-5xl leading-[1.6] text-white sm:text-7xl">
            {arabic}
          </motion.p>
        )}
        <motion.h1
          variants={fadeUp}
          className={`${arabic ? "mt-3 text-xl font-semibold text-white/90 sm:text-2xl" : `${eyebrow ? "mt-5 " : ""}text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl`} max-w-3xl text-balance`}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div variants={fadeUp} className={`mt-6 flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
