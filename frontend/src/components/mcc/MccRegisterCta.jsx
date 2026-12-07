import { useId, useState } from "react";
import { mccUi } from "../../data/mccData";
import ComingSoon from "../landing/ComingSoon";
import { formatDate, formatFee } from "./format";

// Registration needs MCC_REGISTRATION and sign-in (#7), so nothing is saved yet.
// With an OPEN offering the button looks active and explains that sign-in is
// needed; without one it is disabled.
export default function MccRegisterCta({ offerings }) {
  const [showNote, setShowNote] = useState(false);
  const noteId = useId();
  const open = offerings.find((o) => o.offeringStatus === "OPEN");

  return (
    <section
      aria-labelledby="mcc-register"
      className="flex flex-col items-start gap-4 rounded-2xl border-2 border-[#0F3D2E]/15 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
    >
      <div>
        <h2 id="mcc-register" className="text-2xl font-bold text-[#0F3D2E]">
          {mccUi.registerTitle}
        </h2>
        <p className="mt-1 text-sm text-[#1B2A23]/75">
          {open
            ? `${mccUi.registerOpenHint} ${formatDate(open.offerDate)} · ${formatFee(open.regFee)}`
            : mccUi.registerClosedHint}
        </p>
        <div aria-live="polite">
          {showNote && (
            <p id={noteId} className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#17513E]">
              {mccUi.registerNote} <ComingSoon />
            </p>
          )}
        </div>
      </div>

      {open ? (
        <button
          type="button"
          title={mccUi.registerNote}
          aria-describedby={showNote ? noteId : undefined}
          onClick={() => setShowNote(true)}
          className="rounded-full bg-[#0F3D2E] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#17513E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
        >
          {mccUi.registerButton}
        </button>
      ) : (
        <button
          type="button"
          disabled
          title={mccUi.registerClosedHint}
          className="cursor-not-allowed rounded-full bg-gray-200 px-6 py-2.5 text-sm font-bold text-gray-500"
        >
          {mccUi.registerButton}
        </button>
      )}
    </section>
  );
}
