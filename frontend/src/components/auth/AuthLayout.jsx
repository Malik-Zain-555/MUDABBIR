import { motion } from "framer-motion";
import { AlertCircle, Check, Loader2, X } from "lucide-react";
import { btnPrimary } from "../ui/classes";
import { focusRing } from "../ui/motion";
import { authText } from "../../data/authData";
import BrandLogo from "../ui/BrandLogo";

// Ayah and join benefits on the brand side (ayah copied from public/quran, 4:82).
const AYAH = {
  arabic: "أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ",
  english: "Then do they not reflect upon the Qur'an?",
  ref: "An-Nisa 4:82",
};
const BENEFITS = [
  "Read all 114 surahs with Urdu and English",
  "Follow one subject across the whole Quran",
  "Earn certificates from short courses",
  "Duroos and khutbaat approved by scholars",
];

// Brand side of the popup (desktop): emblem, the ayah the name comes from, and what you get.
function BrandPanel() {
  return (
    <div className="relative hidden flex-col overflow-hidden bg-islamic-pattern p-8 text-white md:flex">
      <BrandLogo plate className="h-16 self-start" />

      <figure className="mt-10">
        <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-[2] text-gold-accent">
          {AYAH.arabic}
        </p>
        <figcaption className="mt-1 text-sm text-white/75">
          “{AYAH.english}” <span className="font-semibold text-white/60">({AYAH.ref})</span>
        </figcaption>
      </figure>

      <ul className="mt-8 space-y-3 text-sm">
        {BENEFITS.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-accent text-emerald-deep">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="text-white/85">{b}</span>
          </li>
        ))}
      </ul>

      <p className="mt-auto pt-10 text-xs text-white/50">Subject Specific Study of Quran al-Hakeem</p>
    </div>
  );
}

// Inside of the popup card: brand panel (desktop) or patterned header (mobile),
// then title, Log in / Sign up tabs, the form, and the "switch mode" line.
export default function AuthLayout({ titleId, mode, onModeChange, onClose, title, intro, children, footer }) {
  const showTabs = mode === "login" || mode === "signup";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <BrandPanel />

      <div className="relative min-w-0">
        <button
          type="button"
          onClick={onClose}
          aria-label={authText.close}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent md:text-ink/50 md:hover:bg-sage-tint md:hover:text-emerald-deep md:focus-visible:outline-emerald-deep"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Header: patterned band on mobile, plain on desktop beside the brand panel */}
        <div className="bg-islamic-pattern px-6 pb-6 pt-7 text-white sm:px-8 md:bg-none md:bg-surface md:px-10 md:pb-2 md:pt-10 md:text-ink">
          <span className="mb-3 inline-flex md:hidden">
            <BrandLogo plate alt="" className="h-12" />
          </span>
          <h2 id={titleId} className="text-2xl font-extrabold tracking-tight md:text-3xl md:text-emerald-deep">
            {title}
          </h2>
          <p className="mt-1 text-sm text-white/75 md:text-ink/60">{intro}</p>
        </div>

        <div className="px-6 pb-6 pt-5 sm:px-8 md:px-10 md:pb-10">
          {showTabs && (
            <div role="tablist" aria-label="Account" className="mb-5 grid grid-cols-2 rounded-full bg-sage-tint p-1">
              {["login", "signup"].map((m) => {
                const active = m === mode;
                return (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => !active && onModeChange(m)}
                    className={`relative isolate rounded-full py-2 text-sm font-bold transition-colors ${focusRing} ${
                      active ? "text-white" : "text-emerald-deep/70 hover:text-emerald-deep"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="auth-tab"
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-deep shadow-md shadow-emerald-deep/20"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {authText.tabs[m]}
                  </button>
                );
              })}
            </div>
          )}
          {children}
          {footer}
        </div>
      </div>
    </div>
  );
}

// "or" divider between the form and the Google button.
export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink/40" aria-hidden="true">
      <span className="h-px flex-1 bg-emerald-deep/10" />
      {authText.or}
      <span className="h-px flex-1 bg-emerald-deep/10" />
    </div>
  );
}

// Form-level error (backend errors such as 409 or 401).
export function FormAlert({ children }) {
  if (!children) return null;
  return (
    <div role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

// Full-width primary submit button with a spinner while busy.
export function SubmitButton({ busy, label, busyLabel }) {
  return (
    <button type="submit" disabled={busy} aria-busy={busy || undefined} className={`${btnPrimary} w-full py-3`}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {busy ? busyLabel : label}
    </button>
  );
}

// "Don't have an account? Sign up" line.
export function SwitchLine({ prompt, label, onClick }) {
  return (
    <p className="mt-5 text-center text-sm text-ink/65">
      {prompt}{" "}
      <button type="button" onClick={onClick} className={`rounded font-bold text-emerald-deep underline-offset-4 hover:underline ${focusRing}`}>
        {label}
      </button>
    </p>
  );
}
