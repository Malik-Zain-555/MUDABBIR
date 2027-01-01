import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AuthLayout, { OrDivider, SwitchLine } from "./AuthLayout";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import GoogleButton from "./GoogleButton";
import RoleChoice from "./RoleChoice";
import VerifyEmail from "./VerifyEmail";
import ForgotPasswordForm from "./ForgotPasswordForm";
import ResetPasswordForm from "./ResetPasswordForm";
import { EASE } from "../ui/motion";
import { authText, homeFor, needsApproval } from "../../data/authData";
import { getAuth, saveAuth } from "../../data/authApi";

// The first text field, not the Learner / Scholar radios above it.
const FIRST_FIELD = 'input:not([type="radio"])';
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe, [tabindex]:not([tabindex="-1"])';

// Login / sign-up popup over a blurred page. `mode` is "login", "signup",
// "verify" or null (closed); the owner (PageShell) keeps it in step with the URL.
export default function AuthModal({ mode, email, justSent, onModeChange, onClose, onLoggedIn }) {
  return (
    <AnimatePresence>
      {mode && (
        <Dialog
          key="auth"
          mode={mode}
          email={email}
          justSent={justSent}
          onModeChange={onModeChange}
          onClose={onClose}
          onLoggedIn={onLoggedIn}
        />
      )}
    </AnimatePresence>
  );
}

function Dialog({ mode, email, justSent, onModeChange, onClose: closeDialog, onLoggedIn }) {
  const titleId = useId();
  // Set once the code is accepted: the user is logged in from then on.
  const [verified, setVerified] = useState(false);
  const [role, setRole] = useState("LEARNER");
  // After verifying, closing reloads so the Navbar shows the account.
  const goHome = () => window.location.assign(homeFor(getAuth()?.user));
  const onClose = verified ? goHome : closeDialog;
  const scholarNext = verified && needsApproval(getAuth()?.user);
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
    card.current?.querySelector(FIRST_FIELD)?.focus({ preventScroll: true });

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
    card.current?.querySelector(FIRST_FIELD)?.focus({ preventScroll: true });
  }, [mode]);

  const t = mode === "verify" && verified ? authText.verified : authText[mode];
  const other = mode === "signup" || mode === "forgot" ? "login" : "signup";
  const toVerify = (addr, opts) => onModeChange("verify", addr, opts);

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
        className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl md:max-w-4xl border border-emerald-deep/10 bg-surface shadow-2xl shadow-emerald-deep/30"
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
          intro={scholarNext && mode === "verify" ? t.scholarIntro : t.intro}
          footer={
            (mode === "login" || mode === "signup" || mode === "forgot") && (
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
              <VerifyEmail
                email={email}
                justSent={justSent}
                verified={verified}
                onVerified={(body) => {
                  saveAuth(body);
                  setVerified(true);
                }}
                onContinue={goHome}
                onModeChange={onModeChange}
              />
            ) : mode === "forgot" ? (
              <ForgotPasswordForm initialEmail={email} onBackToLogin={(addr) => onModeChange("login", addr)} />
            ) : mode === "reset" ? (
              <ResetPasswordForm onLoggedIn={onLoggedIn} onModeChange={onModeChange} />
            ) : (
              <>
                {mode === "signup" && <RoleChoice value={role} onChange={setRole} />}
                {mode === "login" ? (
                  <LoginForm
                    initialEmail={email}
                    onLoggedIn={onLoggedIn}
                    onNeedsVerify={toVerify}
                    onForgot={(addr) => onModeChange("forgot", addr)}
                  />
                ) : (
                  <SignupForm role={role} onSignedUp={(addr) => toVerify(addr, { justSent: true })} />
                )}
                <OrDivider />
                <GoogleButton mode={mode} role={role} onLoggedIn={onLoggedIn} />
              </>
            )}
          </motion.div>
        </AuthLayout>
      </motion.div>
    </motion.div>
  );
}
