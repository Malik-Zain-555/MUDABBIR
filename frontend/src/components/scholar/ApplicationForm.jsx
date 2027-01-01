import { useRef, useState } from "react";
import FormField from "../auth/FormField";
import { FormAlert, SubmitButton } from "../auth/AuthLayout";
import { surfaceCard } from "../ui/classes";
import { authText } from "../../data/authData";
import { AuthError, errorMessage } from "../../data/authApi";
import {
  DOCUMENT_ACCEPT,
  scholarFields,
  scholarText as t,
  sendApplication,
  validateApplication,
} from "../../data/scholarData";

export default function ApplicationForm({ token, initial, onSent, onExpired }) {
  const [values, setValues] = useState(() => Object.fromEntries(scholarFields.map((f) => [f.name, initial?.[f.name] ?? ""])));
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const refs = useRef({});

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = validateApplication(values, file);
    setErrors(found);
    const first = [...scholarFields.map((f) => f.name), "document"].find((n) => found[n]);
    if (first) return refs.current[first]?.focus();

    const body = new FormData();
    for (const [name, value] of Object.entries(values)) body.append(name, value);
    body.append("document", file);
    setBusy(true);
    try {
      await sendApplication(token, body);
      onSent();
    } catch (err) {
      if (err instanceof AuthError && err.status === 401) return onExpired();
      setBusy(false);
      setFormError(errorMessage(err, authText.errors));
    }
  }

  return (
    <section className={surfaceCard} aria-labelledby="application-heading">
      <h2 id="application-heading" className="text-xl font-extrabold text-emerald-deep">
        {t.formTitle}
      </h2>
      <p className="mt-1 text-sm text-ink/65">{t.formIntro}</p>
      <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormAlert>{formError}</FormAlert>
        {scholarFields.map((f) => (
          <FormField
            key={f.name}
            ref={(el) => (refs.current[f.name] = el)}
            name={f.name}
            label={f.label}
            type={f.type}
            min={f.type === "number" ? 0 : undefined}
            max={f.type === "number" ? 80 : undefined}
            maxLength={f.max}
            placeholder={f.placeholder}
            required={f.required}
            value={values[f.name]}
            error={errors[f.name]}
            onChange={(e) => {
              setValues((v) => ({ ...v, [f.name]: e.target.value }));
              setErrors((prev) => ({ ...prev, [f.name]: undefined }));
            }}
          />
        ))}
        <FormField
          ref={(el) => (refs.current.document = el)}
          name="document"
          type="file"
          label={t.documentLabel}
          hint={t.documentHint}
          accept={DOCUMENT_ACCEPT}
          error={errors.document}
          required
          onChange={(e) => {
            setFile(e.target.files[0] ?? null);
            setErrors((prev) => ({ ...prev, document: undefined }));
          }}
        />
        <SubmitButton busy={busy} label={t.submit} busyLabel={t.busy} />
      </form>
    </section>
  );
}
