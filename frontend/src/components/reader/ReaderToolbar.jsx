import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  AlignJustify,
  Languages,
  List,
  Maximize2,
  Minimize2,
  Minus,
  PanelLeftOpen,
  Plus,
  Rows3,
  SlidersHorizontal,
} from "lucide-react";
import Pill from "./Pill";
import { ARABIC_SIZES, TR_SIZES } from "./readerUtils";

const TR_OPTIONS = [
  { id: "none", label: "Arabic only" },
  { id: "en", label: "English" },
  { id: "ur", label: "Urdu" },
  { id: "both", label: "Both" },
];

const ICON_BTN =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-deep/15 bg-surface text-emerald-deep transition hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep disabled:cursor-not-allowed disabled:opacity-40";

function Stepper({ label, value, max, onChange }) {
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label={`${label} size`}>
      <span className="text-xs font-semibold text-ink/60">{label}</span>
      <button type="button" className={`${ICON_BTN} h-7 w-7`} disabled={value === 0} onClick={() => onChange(value - 1)} aria-label={`Smaller ${label} text`}>
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span className="w-4 text-center text-xs font-bold text-emerald-deep" aria-live="polite">
        {value + 1}
      </span>
      <button type="button" className={`${ICON_BTN} h-7 w-7`} disabled={value === max} onClick={() => onChange(value + 1)} aria-label={`Larger ${label} text`}>
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

// Sticky reader toolbar with a gold scroll-progress bar on top.
export default function ReaderToolbar({ contentRef, title, prefs, setPref, jumpOptions, onJump, onBrowse, zen }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: contentRef, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  const { mode, tr, arSize, trSize, mushafInline } = prefs;

  return (
    <section
      aria-label="Reading options"
      className={`sticky top-16 z-20 mt-4 overflow-hidden rounded-2xl border border-emerald-deep/10 bg-white/85 shadow-sm backdrop-blur-md transition-opacity ${
        zen ? "opacity-80 hover:opacity-100 focus-within:opacity-100" : ""
      }`}
    >
      <div className="h-1 w-full bg-sage-tint" aria-hidden="true">
        <motion.div className="h-full origin-left bg-gold-accent" style={{ scaleX }} />
      </div>

      <div className="flex flex-wrap items-center gap-2 p-2.5 sm:gap-3 sm:p-3">
        <button
          type="button"
          onClick={onBrowse}
          className={`${ICON_BTN} ${zen ? "" : "lg:hidden"}`}
          aria-label="Browse surahs and parahs"
          title="Browse surahs and parahs"
        >
          <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-bold text-emerald-deep">{title}</p>

        <div className="flex items-center gap-1.5">
          <Pill layoutGroup="reader-mode" active={mode === "verse"} onClick={() => setPref("mode", "verse")} title="Verse by verse">
            <List className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Verses</span>
          </Pill>
          <Pill layoutGroup="reader-mode" active={mode === "mushaf"} onClick={() => setPref("mode", "mushaf")} title="Mushaf page flow">
            <AlignJustify className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Mushaf</span>
          </Pill>
        </div>

        <label className="sr-only" htmlFor="jump-ayah">
          Jump to ayah
        </label>
        <select
          id="jump-ayah"
          value=""
          onChange={(e) => e.target.value && onJump(e.target.value)}
          className="h-9 max-w-[8.5rem] shrink-0 rounded-full border border-emerald-deep/15 bg-surface px-3 text-sm font-semibold text-emerald-deep focus-visible:outline-2 focus-visible:outline-emerald-deep"
        >
          <option value="">Jump to…</option>
          {jumpOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setSettingsOpen((o) => !o)}
          aria-expanded={settingsOpen}
          aria-controls="reader-settings"
          className={`${ICON_BTN} md:hidden`}
          aria-label="Reading settings"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setPref("zen", !zen)}
          aria-pressed={zen}
          className={`${ICON_BTN} ${zen ? "border-gold-accent bg-gold-accent/15" : ""}`}
          aria-label={zen ? "Exit focus mode" : "Focus mode"}
          title={zen ? "Exit focus mode" : "Focus mode: hide the sidebar"}
        >
          {zen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="reader-settings"
        className={`${settingsOpen ? "flex" : "hidden"} flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-emerald-deep/10 px-3 py-2.5 md:flex`}
      >
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Translation">
          <Languages className="h-4 w-4 text-ink/50" aria-hidden="true" />
          {TR_OPTIONS.map((o) => (
            <Pill key={o.id} small layoutGroup="reader-tr" active={tr === o.id} onClick={() => setPref("tr", o.id)}>
              {o.label}
            </Pill>
          ))}
        </div>
        {mode === "mushaf" && (
          <Pill
            small
            active={mushafInline}
            disabled={tr === "none"}
            title={tr === "none" ? "Choose a translation first" : "Show translations under the text"}
            onClick={() => setPref("mushafInline", !mushafInline)}
          >
            <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            Inline translation
          </Pill>
        )}
        <div className="flex flex-wrap items-center gap-4 md:ml-auto">
          <Stepper label="Arabic" value={arSize} max={ARABIC_SIZES.length - 1} onChange={(v) => setPref("arSize", v)} />
          <Stepper label="Translation" value={trSize} max={TR_SIZES.length - 1} onChange={(v) => setPref("trSize", v)} />
        </div>
      </div>
    </section>
  );
}
