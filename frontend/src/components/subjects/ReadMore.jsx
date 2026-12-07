import { useId, useState } from "react";
import { subjectsUi } from "../../data/subjectsData";

// Text longer than this gets clamped to ~4 lines with a toggle.
const CLAMP_AFTER_CHARS = 260;

export default function ReadMore({ text, className = "", lang, dir }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const long = text.length > CLAMP_AFTER_CHARS;

  return (
    <div>
      <p id={id} lang={lang} dir={dir} className={`${className} ${long && !open ? "subjects-clamp" : ""}`}>
        {text}
      </p>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="mt-2 rounded text-sm font-semibold text-[#17513E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F3D2E]"
        >
          {open ? subjectsUi.readLess : `${subjectsUi.readMore}…`}
        </button>
      )}
    </div>
  );
}
