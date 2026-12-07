import { ArrowLeft, ArrowRight } from "lucide-react";
import { btnOutline, btnPrimary } from "../ui/classes";

// Previous / next Surah or Parah at the bottom of the reading pane.
export default function ReaderPager({ prev, next, onGo }) {
  return (
    <nav aria-label="Previous and next" className="mt-10 grid gap-3 sm:grid-cols-2">
      {prev ? (
        <button type="button" onClick={() => onGo(prev)} className={`${btnOutline} justify-start py-3 text-left`}>
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-ink/55">Previous</span>
            <span className="block truncate">{prev.label}</span>
          </span>
        </button>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next && (
        <button type="button" onClick={() => onGo(next)} className={`${btnPrimary} justify-end py-3 text-right`}>
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-white/70">Next</span>
            <span className="block truncate">{next.label}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      )}
    </nav>
  );
}
