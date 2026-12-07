import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { mccUi } from "../../data/mccData";
import ComingSoon from "../landing/ComingSoon";
import { formatDate, formatFee } from "./format";
import RevealOnScroll from "../ui/RevealOnScroll";

// Registration needs MCC_REGISTRATION and sign-in (#7), so nothing is saved yet.
// With an OPEN offering the button looks active and explains that sign-in is
// needed; without one it is disabled.
export default function MccRegisterCta({ offerings }) {
  const [showNote, setShowNote] = useState(false);
  const noteId = useId();
  const open = offerings.find((o) => o.offeringStatus === "OPEN");

  return (
    <RevealOnScroll
      as="section"
      aria-labelledby="mcc-register"
      className="bg-islamic-pattern flex flex-col items-start gap-5 overflow-hidden rounded-3xl p-6 text-white shadow-xl shadow-emerald-deep/20 sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <div>
        <h2 id="mcc-register" className="text-2xl font-extrabold">
          {mccUi.registerTitle}
        </h2>
        <p className="mt-1 text-sm text-white/75">
          {open
            ? `${mccUi.registerOpenHint} ${formatDate(open.offerDate)} · ${formatFee(open.regFee)}`
            : mccUi.registerClosedHint}
        </p>
        <div aria-live="polite">
          <AnimatePresence>
            {showNote && (
              <motion.p
                id={noteId}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-gold-accent"
              >
                {mccUi.registerNote} <ComingSoon />
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {open ? (
        <button
          type="button"
          title={mccUi.registerNote}
          aria-describedby={showNote ? noteId : undefined}
          onClick={() => setShowNote(true)}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-accent px-6 py-3 text-sm font-extrabold text-emerald-deep shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {mccUi.registerButton}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          disabled
          title={mccUi.registerClosedHint}
          className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-white/60"
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          {mccUi.registerButton}
        </button>
      )}
    </RevealOnScroll>
  );
}
