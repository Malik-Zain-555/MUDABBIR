import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Loader2, MailCheck, RotateCw } from "lucide-react";
import CodeInput from "./CodeInput";
import { SubmitButton } from "./AuthLayout";
import { btnPrimary } from "../ui/classes";
import { focusRing } from "../ui/motion";
import { AUTH_PATHS, CODE_LENGTH, RESEND_SECONDS, authText, needsApproval } from "../../data/authData";
import { AuthError, errorMessage, getAuth, resendCode, verifyEmail } from "../../data/authApi";

const EMPTY = Array(CODE_LENGTH).fill("");

// /verify-email (issue #8): type the 6-digit code from the email.
// `justSent` is true right after sign-up, so "Resend" starts on its 60 s
// cooldown; the server enforces the same wait either way.
export default function VerifyEmail({ email, justSent, verified, onVerified, onContinue, onModeChange }) {
  const t = authText.verify;
  const labelId = useId();
  const statusId = useId();
  const codeRef = useRef(null);
  const [digits, setDigits] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [cooldown, setCooldown] = useState(justSent ? RESEND_SECONDS : 0);
  const [resending, setResending] = useState(false);

  // Count the resend cooldown down once a second.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  if (verified) {
    const v = authText.verified;
    return (
      <div className="text-center" aria-live="polite">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="text-sm text-ink/75">{needsApproval(getAuth()?.user) ? v.scholarMessage : v.message}</p>
        <button type="button" onClick={onContinue} className={`${btnPrimary} mt-6 w-full py-3`} autoFocus>
          {v.continue}
        </button>
      </div>
    );
  }

  if (!email) {
    return (
      <div className="text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <MailCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="text-sm text-ink/75">{t.noEmail}</p>
        <a
          href={AUTH_PATHS.signup}
          onClick={(e) => {
            e.preventDefault();
            onModeChange("signup");
          }}
          className={`${btnPrimary} mt-6`}
        >
          {t.signup}
        </a>
      </div>
    );
  }

  async function submit(code) {
    if (busy) return;
    if (code.length !== CODE_LENGTH) {
      setError(t.incomplete);
      codeRef.current?.focus();
      return;
    }
    setBusy(true);
    setError("");
    setInfo("");
    try {
      onVerified(await verifyEmail(email, code));
    } catch (err) {
      setBusy(false);
      setError(errorMessage(err, authText.errors));
      setDigits(EMPTY);
      // Focus after React has re-enabled and emptied the boxes.
      setTimeout(() => codeRef.current?.focus(), 0);
    }
  }

  async function resend() {
    setResending(true);
    setError("");
    setInfo("");
    try {
      await resendCode(email);
      setInfo(t.resent(email));
      setCooldown(RESEND_SECONDS);
      setDigits(EMPTY);
      codeRef.current?.focus();
    } catch (err) {
      if (err instanceof AuthError && err.status === 429 && err.detail?.retryAfter) {
        setCooldown(err.detail.retryAfter);
      }
      setError(errorMessage(err, authText.errors));
    } finally {
      setResending(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(digits.join(""));
      }}
    >
      <p className="text-center text-sm text-ink/75">
        {t.sentTo} <strong className="break-all font-bold text-emerald-deep">{email}</strong>
      </p>
      <p className="mb-5 mt-1 text-center text-xs text-ink/55">{t.note}</p>

      <span id={labelId} className="sr-only">
        {t.codeLabel}
      </span>
      <CodeInput
        ref={codeRef}
        digits={digits}
        onChange={(next) => {
          setDigits(next);
          if (error) setError("");
        }}
        onComplete={submit}
        labelId={labelId}
        digitLabel={t.digitLabel}
        invalid={Boolean(error)}
        describedBy={statusId}
        disabled={busy}
      />

      {/* Error / info messages, read out by screen readers. */}
      <div id={statusId} aria-live="polite" className="mt-3 min-h-5 text-center text-sm">
        {error ? (
          <p className="font-medium text-red-600">{error}</p>
        ) : info ? (
          <p className="font-medium text-emerald-rich">{info}</p>
        ) : null}
      </div>

      <div className="mt-4">
        <SubmitButton busy={busy} label={t.submit} busyLabel={t.busy} />
      </div>

      <p className="mt-5 flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-ink/65">
        {t.resendPrompt}
        <button
          type="button"
          onClick={resend}
          disabled={cooldown > 0 || resending}
          className={`inline-flex items-center gap-1 rounded font-bold text-emerald-deep underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-ink/45 disabled:no-underline ${focusRing}`}
        >
          {resending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {resending ? t.resending : cooldown > 0 ? t.resendIn(cooldown) : t.resend}
        </button>
      </p>
      <p className="mt-2 text-center">
        <button
          type="button"
          onClick={() => onModeChange("login", email)}
          className={`rounded text-sm font-semibold text-ink/60 underline-offset-4 hover:text-emerald-deep hover:underline ${focusRing}`}
        >
          {t.back}
        </button>
      </p>
    </form>
  );
}
