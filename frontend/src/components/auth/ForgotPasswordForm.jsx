import { useRef, useState } from "react";
import { MailCheck } from "lucide-react";
import FormField from "./FormField";
import { FormAlert, SubmitButton } from "./AuthLayout";
import { btnOutline } from "../ui/classes";
import { authText, fieldText, validationText, isEmail } from "../../data/authData";
import { errorMessage, forgotPassword } from "../../data/authApi";

// /forgot-password: ask for a reset link. The answer is the same whether or
// not the email has an account, so nobody can probe who is registered.
export default function ForgotPasswordForm({ initialEmail = "", onBackToLogin }) {
  const t = authText.forgot;
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const input = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = !email.trim() ? validationText.emailRequired : !isEmail(email) ? validationText.emailInvalid : "";
    setError(found);
    if (found) return input.current?.focus();

    setBusy(true);
    try {
      await forgotPassword(email);
      setSentTo(email.trim().toLowerCase());
    } catch (err) {
      setFormError(errorMessage(err, authText.errors));
    } finally {
      setBusy(false);
    }
  }

  if (sentTo) {
    return (
      <div className="text-center" aria-live="polite">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <MailCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold text-emerald-deep">{t.sentTitle}</h3>
        <p className="mt-2 text-sm text-ink/75">{t.sent(sentTo)}</p>
        <p className="mt-2 text-xs text-ink/55">{t.spam}</p>
        <button type="button" onClick={() => onBackToLogin(sentTo)} className={`${btnOutline} mt-6`}>
          {authText.verify.back}
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <FormAlert>{formError}</FormAlert>
      <FormField
        ref={input}
        label={fieldText.email.label}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder={fieldText.email.placeholder}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError("");
        }}
        error={error}
        required
      />
      <SubmitButton busy={busy} label={t.submit} busyLabel={t.busy} />
    </form>
  );
}
