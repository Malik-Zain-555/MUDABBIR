import { motion } from "framer-motion";
import { ArrowLeft, LoaderCircle, SearchX } from "lucide-react";
import { fadeUp, heroContainer } from "./motion";

export function LoadingState({ label }) {
  return (
    <p role="status" className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-24 text-ink/70">
      <LoaderCircle className="h-5 w-5 animate-spin text-emerald-rich" aria-hidden="true" />
      {label}
    </p>
  );
}

export function NotFoundState({ title, body, backHref, backLabel }) {
  return (
    <motion.section
      variants={heroContainer}
      initial="hidden"
      animate="show"
      className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center"
    >
      <motion.span variants={fadeUp} className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
        <SearchX className="h-8 w-8" aria-hidden="true" />
      </motion.span>
      <motion.h1 variants={fadeUp} className="mt-6 text-2xl font-extrabold text-emerald-deep">
        {title}
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-3 text-ink/75">
        {body}
      </motion.p>
      <motion.a
        variants={fadeUp}
        href={backHref}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-deep/20 transition hover:bg-emerald-rich focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {backLabel}
      </motion.a>
    </motion.section>
  );
}
