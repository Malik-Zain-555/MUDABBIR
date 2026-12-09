import { motion } from "framer-motion";
import { AlertCircle, Loader2, X } from "lucide-react";
import IslamicStar from "../ui/IslamicStar";
import { btnPrimary } from "../ui/classes";
import { focusRing } from "../ui/motion";
import { authText } from "../../data/authData";

// Inside of the popup card: patterned header with title, Log in / Sign up
// tabs, the form, and the "switch mode" line at the bottom.
export default function AuthLayout({ titleId, mode, onModeChange, onClose, title, intro, children, footer }) {
  const showTabs = mode === "login" || mode === "signup";
  return (
    <>
      <div className="relative bg-islamic-pattern px-6 pb-6 pt-7 text-white sm:px-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={authText.close}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-gold-accent ring-1 ring-white/15">
          <IslamicStar className="h-5 w-5" />
        </span>
        <h2 id={titleId} className="text-2xl font-extrabold tracking-tight">
          {title}
        </h2>
        <p className="mt-1 text-sm text-white/75">{intro}</p>
      </div>

      <div className="px-6 pb-6 pt-5 sm:px-8">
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
    </>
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
