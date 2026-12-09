import { useRef, useState } from "react";
import { CheckCircle2, LinkIcon } from "lucide-react";
import FormField from "./FormField";
import { FormAlert, SubmitButton } from "./AuthLayout";
import { btnPrimary } from "../ui/classes";
import { authText, fieldText, validateReset } from "../../data/authData";
import { errorMessage, resetPassword } from "../../data/authApi";

const FIELDS = ["password", "confirmPassword"];

// /reset-password?token=…: the link from the reset email. On success the
// backend logs the user in (same body as login) unless the account still
// waits for approval, in which case we ask them to log in.
export default function ResetPasswordForm({ onLoggedIn, onModeChange }) {
  const t = authText.reset;
  const [token] = useState(() => new URLSearchParams(window.location.search).get("token") ?? "");
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const refs = useRef({});

  if (!token) {
    return (
      <div className="text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <LinkIcon className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="text-sm text-ink/75">{t.noToken}</p>
        <button type="button" onClick={() => onModeChange("forgot")} className={`${btnPrimary} mt-6`}>
          {t.newLink}
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center" aria-live="polite">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="text-sm text-ink/75">{t.done}</p>
        <button type="button" onClick={() => onModeChange("login")} className={`${btnPrimary} mt-6`}>
          {t.login}
        </button>
      </div>
    );
  }

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = validateReset(form);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) return refs.current[first]?.focus();

    setBusy(true);
    try {
      const body = await resetPassword(token, form.password);
      if (body.token) return onLoggedIn(body);
      setDone(true);
    } catch (err) {
      setBusy(false);
      setFormError(errorMessage(err, authText.errors));
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      {formError && (
        <>
          <FormAlert>{formError}</FormAlert>
          <button
            type="button"
            onClick={() => onModeChange("forgot")}
            className="-mt-2 mb-1 text-sm font-bold text-emerald-deep underline-offset-4 hover:underline"
          >
            {t.newLink}
          </button>
        </>
      )}
      <FormField
        ref={(el) => (refs.current.password = el)}
        label={fieldText.newPassword.label}
        type="password"
        name="password"
        autoComplete="new-password"
        placeholder={fieldText.newPassword.placeholder}
        hint={fieldText.password.hint}
        value={form.password}
        onChange={update("password")}
        error={errors.password}
        required
      />
      <FormField
        ref={(el) => (refs.current.confirmPassword = el)}
        label={fieldText.confirmPassword.label}
        type="password"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder={fieldText.confirmPassword.placeholder}
        value={form.confirmPassword}
        onChange={update("confirmPassword")}
        error={errors.confirmPassword}
        required
      />
      <SubmitButton busy={busy} label={t.submit} busyLabel={t.busy} />
    </form>
  );
}
