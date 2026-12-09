import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AuthLayout, { OrDivider, SwitchLine } from "./AuthLayout";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import GoogleButton from "./GoogleButton";
import VerifyNotice from "./VerifyNotice";
import { EASE } from "../ui/motion";
import { authText } from "../../data/authData";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe, [tabindex]:not([tabindex="-1"])';

// Login / sign-up popup over a blurred page. `mode` is "login", "signup",
// "verify" or null (closed); the owner (PageShell) keeps it in step with the URL.
export default function AuthModal({ mode, email, onModeChange, onClose, onLoggedIn }) {
  return (
    <AnimatePresence>
      {mode && (
        <Dialog key="auth" mode={mode} email={email} onModeChange={onModeChange} onClose={onClose} onLoggedIn={onLoggedIn} />
      )}
    </AnimatePresence>
  );
}

function Dialog({ mode, email, onModeChange, onClose, onLoggedIn }) {
  const titleId = useId();
  const card = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Lock page scroll, move focus in, trap Tab, close on Esc, restore focus on close.
  useEffect(() => {
    const opener = document.activeElement;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    card.current?.querySelector("input")?.focus({ preventScroll: true });

    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !card.current) return;
      const items = [...card.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !card.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, []);

  // Focus the first field when switching between Log in and Sign up.
  useEffect(() => {
    card.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [mode]);

  const t = authText[mode];
  const other = mode === "login" ? "signup" : "login";
  const toVerify = (addr) => onModeChange("verify", addr);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/45 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-2xl shadow-emerald-deep/30"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <AuthLayout
          titleId={titleId}
          mode={mode}
          onModeChange={onModeChange}
          onClose={onClose}
          title={t.title}
          intro={t.intro}
          footer={
            mode !== "verify" && (
              <SwitchLine prompt={t.switchPrompt} label={t.switchLabel} onClick={() => onModeChange(other)} />
            )
          }
        >
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: mode === "signup" ? 12 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {mode === "verify" ? (
              <VerifyNotice email={email} onBack={() => onModeChange("login", email)} />
            ) : (
              <>
                {mode === "login" ? (
                  <LoginForm initialEmail={email} onLoggedIn={onLoggedIn} onNeedsVerify={toVerify} />
                ) : (
                  <SignupForm onSignedUp={toVerify} />
                )}
                <OrDivider />
                <GoogleButton mode={mode} onLoggedIn={onLoggedIn} />
              </>
            )}
          </motion.div>
        </AuthLayout>
      </motion.div>
    </motion.div>
  );
}
