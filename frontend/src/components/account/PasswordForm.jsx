import { useRef, useState } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import FormField from "../auth/FormField";
import { FormAlert, SubmitButton } from "../auth/AuthLayout";
import { btnOutline, surfaceCard } from "../ui/classes";
import { accountText, AUTH_PATHS, authText, fieldText, validatePasswordChange } from "../../data/authData";
import { AuthError, changePassword, errorMessage } from "../../data/authApi";

const FIELDS = ["currentPassword", "password", "confirmPassword"];
const EMPTY = { currentPassword: "", password: "", confirmPassword: "" };

export default function PasswordForm({ token, profile, onExpired }) {
  const t = accountText;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const refs = useRef({});

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setStatus("");
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    setStatus("");
    const found = validatePasswordChange(form);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) return refs.current[first]?.focus();

    setBusy(true);
    try {
      await changePassword(token, form.currentPassword, form.password);
      setForm(EMPTY);
      setStatus(t.passwordSaved);
    } catch (err) {
      if (err instanceof AuthError && err.status === 401) return onExpired();
      const message = errorMessage(err, authText.errors);
      if (err instanceof AuthError && err.status === 400 && /current password/i.test(message)) {
        setErrors({ currentPassword: message });
        refs.current.currentPassword?.focus();
      } else {
        setFormError(message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={surfaceCard} aria-labelledby="password-heading">
      <h2 id="password-heading" className="text-xl font-extrabold text-emerald-deep">
        {t.passwordTitle}
      </h2>

      {profile.authProvider === "GOOGLE" ? (
        <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl bg-sage-tint/60 p-4 sm:flex-row sm:items-center">
          <KeyRound className="h-6 w-6 shrink-0 text-emerald-deep" aria-hidden="true" />
          <p className="flex-1 text-sm text-ink/75">{t.googleOnly}</p>
          <a href={AUTH_PATHS.forgot} className={btnOutline}>
            {t.googleOnlyCta}
          </a>
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-ink/65">{t.passwordIntro}</p>
          <form noValidate onSubmit={handleSubmit} className="mt-6">
            <FormAlert>{formError}</FormAlert>
            {/* Lets password managers tie the new password to this account. */}
            <input type="email" value={profile.email} autoComplete="username" readOnly hidden />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                ref={(el) => (refs.current.currentPassword = el)}
                className="sm:col-span-2"
                label={fieldText.currentPassword.label}
                type="password"
                autoComplete="current-password"
                placeholder={fieldText.currentPassword.placeholder}
                value={form.currentPassword}
                onChange={update("currentPassword")}
                error={errors.currentPassword}
                required
              />
              <FormField
                ref={(el) => (refs.current.password = el)}
                label={fieldText.newPassword.label}
                type="password"
                autoComplete="new-password"
                placeholder={fieldText.newPassword.placeholder}
                value={form.password}
                onChange={update("password")}
                error={errors.password}
                required
              />
              <FormField
                ref={(el) => (refs.current.confirmPassword = el)}
                label={fieldText.confirmPassword.label}
                type="password"
                autoComplete="new-password"
                placeholder={fieldText.confirmPassword.placeholder}
                value={form.confirmPassword}
                onChange={update("confirmPassword")}
                error={errors.confirmPassword}
                required
              />
            </div>
            <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="flex min-h-5 items-center gap-1.5 text-sm font-medium text-emerald-rich">
                {status && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                {status}
              </p>
              <div className="sm:w-48">
                <SubmitButton busy={busy} label={t.passwordSave} busyLabel={t.passwordSaving} />
              </div>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
