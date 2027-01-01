import { useRef, useState } from "react";
import FormField from "./FormField";
import { FormAlert, SubmitButton } from "./AuthLayout";
import { authText, fieldText, validateSignup } from "../../data/authData";
import { errorMessage, signup } from "../../data/authApi";

const FIELDS = ["userName", "email", "password", "confirmPassword"];
const EMPTY = { userName: "", email: "", password: "", confirmPassword: "" };

// Full name, email, password, confirm. Success creates a PENDING account and
// the backend sends a 6-digit code, so the popup moves to the verify view.
export default function SignupForm({ role, onSignedUp }) {
  const [form, setForm] = useState(EMPTY);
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
    const found = validateSignup(form);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) return refs.current[first]?.focus();

    setBusy(true);
    try {
      await signup(form, role);
      onSignedUp(form.email.trim().toLowerCase());
    } catch (err) {
      setBusy(false);
      setFormError(errorMessage(err, authText.errors));
    }
  }

  const field = (name, props) => (
    <FormField
      ref={(el) => (refs.current[name] = el)}
      name={name}
      value={form[name]}
      onChange={update(name)}
      error={errors[name]}
      required
      {...props}
    />
  );

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <FormAlert>{formError}</FormAlert>
      {field("userName", {
        label: fieldText.userName.label,
        autoComplete: "name",
        placeholder: fieldText.userName.placeholder,
        maxLength: 100,
      })}
      {field("email", {
        label: fieldText.email.label,
        type: "email",
        autoComplete: "email",
        inputMode: "email",
        placeholder: fieldText.email.placeholder,
        maxLength: 150,
      })}
      {field("password", {
        label: fieldText.password.label,
        type: "password",
        autoComplete: "new-password",
        placeholder: fieldText.password.placeholder,
        hint: fieldText.password.hint,
      })}
      {field("confirmPassword", {
        label: fieldText.confirmPassword.label,
        type: "password",
        autoComplete: "new-password",
        placeholder: fieldText.confirmPassword.placeholder,
      })}
      <SubmitButton busy={busy} label={authText.signup.submit} busyLabel={authText.signup.busy} />
    </form>
  );
}
