import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import FormField from "../auth/FormField";
import { FormAlert, SubmitButton } from "../auth/AuthLayout";
import { surfaceCard } from "../ui/classes";
import { accountText, authText, PROFILE_KEYS, profileFields, validateProfile } from "../../data/authData";
import { AuthError, errorMessage, updateProfile } from "../../data/authApi";

// Profile values as form strings ("" for empty).
const toForm = (profile) => Object.fromEntries(PROFILE_KEYS.map((k) => [k, profile[k] ?? ""]));

// Pydantic 422 errors -> { field: message } for the fields we show.
function fieldErrors(err) {
  if (!(err instanceof AuthError) || err.status !== 422 || !Array.isArray(err.detail)) return null;
  const out = {};
  for (const d of err.detail) {
    const field = d.loc?.[1];
    if (PROFILE_KEYS.includes(field)) out[field] = String(d.msg ?? "").replace(/^Value error, /, "");
  }
  return Object.keys(out).length ? out : null;
}

export default function ProfileForm({ token, profile, onSaved, onExpired }) {
  const t = accountText;
  const [initial, setInitial] = useState(() => toForm(profile));
  const [form, setForm] = useState(initial);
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
    const found = validateProfile(form);
    setErrors(found);
    const first = PROFILE_KEYS.find((k) => found[k]);
    if (first) return refs.current[first]?.focus();

    // Send only what changed.
    const changes = Object.fromEntries(
      PROFILE_KEYS.filter((k) => form[k].trim() !== String(initial[k]).trim()).map((k) => [k, form[k].trim()]),
    );
    if (!Object.keys(changes).length) return setStatus(t.noChanges);

    setBusy(true);
    try {
      const saved = await updateProfile(token, changes);
      const next = toForm(saved);
      setInitial(next);
      setForm(next);
      setStatus(t.saved);
      onSaved(saved);
    } catch (err) {
      if (err instanceof AuthError && err.status === 401) return onExpired();
      const byField = fieldErrors(err);
      if (byField) {
        setErrors(byField);
        refs.current[PROFILE_KEYS.find((k) => byField[k])]?.focus();
      } else {
        setFormError(errorMessage(err, authText.errors));
      }
    } finally {
      setBusy(false);
    }
  }

  const field = (name, props = {}) => (
    <FormField
      ref={(el) => (refs.current[name] = el)}
      name={name}
      label={profileFields[name].label}
      value={form[name]}
      onChange={update(name)}
      error={errors[name]}
      autoComplete={profileFields[name].autoComplete}
      placeholder={profileFields[name].placeholder}
      maxLength={profileFields[name].maxLength}
      options={profileFields[name].options}
      {...props}
    />
  );

  return (
    <section className={surfaceCard} aria-labelledby="profile-heading">
      <h2 id="profile-heading" className="text-xl font-extrabold text-emerald-deep">
        {t.profileTitle}
      </h2>
      <p className="mt-1 text-sm text-ink/65">{t.profileIntro}</p>

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <FormAlert>{formError}</FormAlert>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("userName", { className: "sm:col-span-2", required: true })}
          <FormField
            label={profileFields.email.label}
            type="email"
            value={profile.email}
            readOnly
            hint={t.emailNote}
            className="sm:col-span-2"
          />
          {field("prefferedLanguage")}
          {field("gender")}
          {field("birthDate", { type: "date", max: new Date().toISOString().slice(0, 10), min: "1900-01-01" })}
          {field("highestQualification")}
          {field("country")}
          {field("city")}
          {field("contactNo1", { type: "tel", inputMode: "tel" })}
          {field("contactNo2", { type: "tel", inputMode: "tel" })}
        </div>

        <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="flex min-h-5 items-center gap-1.5 text-sm font-medium text-emerald-rich">
            {status && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            {status}
          </p>
          <div className="sm:w-48">
            <SubmitButton busy={busy} label={t.save} busyLabel={t.saving} />
          </div>
        </div>
      </form>
    </section>
  );
}
