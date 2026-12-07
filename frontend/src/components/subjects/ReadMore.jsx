import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";

// Text longer than this gets clamped to ~4 lines with a toggle.
const CLAMP_AFTER_CHARS = 260;

export default function ReadMore({ text, className = "", lang, dir }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const long = text.length > CLAMP_AFTER_CHARS;

  return (
    <div>
      <p id={id} lang={lang} dir={dir} className={`${className} ${long && !open ? "line-clamp-4" : ""}`}>
        {text}
      </p>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="mt-3 inline-flex items-center gap-1 rounded-full text-sm font-bold text-emerald-rich hover:text-emerald-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
        >
          {open ? subjectsUi.readLess : `${subjectsUi.readMore}…`}
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
