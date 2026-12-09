import { useRef, useState } from "react";
import FormField from "./FormField";
import { FormAlert, SubmitButton } from "./AuthLayout";
import { authText, fieldText, validateLogin } from "../../data/authData";
import { AuthError, errorMessage, login } from "../../data/authApi";
import { focusRing } from "../ui/motion";

const FIELDS = ["email", "password"];

// Email + password. 403 EMAIL_NOT_VERIFIED sends the user to the verify view.
export default function LoginForm({ initialEmail = "", onLoggedIn, onNeedsVerify, onForgot }) {
  const [form, setForm] = useState({ email: initialEmail, password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const refs = useRef({});

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = validateLogin(form);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) return refs.current[first]?.focus();

    setBusy(true);
    try {
      onLoggedIn(await login(form));
    } catch (err) {
      setBusy(false);
      if (err instanceof AuthError && err.status === 403 && err.detail === "EMAIL_NOT_VERIFIED") {
        return onNeedsVerify(form.email.trim().toLowerCase());
      }
      setFormError(
        err instanceof AuthError && err.status === 401 ? authText.errors.invalidLogin : errorMessage(err, authText.errors),
      );
      setForm((f) => ({ ...f, password: "" }));
      refs.current.password?.focus();
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <FormAlert>{formError}</FormAlert>
      <FormField
        ref={(el) => (refs.current.email = el)}
        label={fieldText.email.label}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder={fieldText.email.placeholder}
        value={form.email}
        onChange={update("email")}
        error={errors.email}
        required
      />
      <FormField
        ref={(el) => (refs.current.password = el)}
        label={fieldText.loginPassword.label}
        type="password"
        name="password"
        autoComplete="current-password"
        placeholder={fieldText.loginPassword.placeholder}
        value={form.password}
        onChange={update("password")}
        error={errors.password}
        required
      />
      <div className="-mt-1 flex justify-end">
        <button
          type="button"
          onClick={() => onForgot(form.email.trim())}
          className={`rounded text-sm font-semibold text-emerald-deep underline-offset-4 hover:underline ${focusRing}`}
        >
          {authText.forgotLink}
        </button>
      </div>
      <SubmitButton busy={busy} label={authText.login.submit} busyLabel={authText.login.busy} />
    </form>
  );
}
