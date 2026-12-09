import { forwardRef, useId, useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { authText } from "../../data/authData";
import { focusRing } from "../ui/motion";


// Label + input + hint/error. Errors are linked with aria-describedby.
// type="password" adds a show/hide toggle; `options` renders a <select>.
const FormField = forwardRef(function FormField(
  { label, error, hint, type = "text", options, className = "", ...inputProps },
  ref,
) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && !error && hintId].filter(Boolean).join(" ") || undefined;

  const fieldClass = `w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 transition-colors focus:outline-none focus:ring-2 [&[readonly]]:cursor-default [&[readonly]]:bg-sage-tint/50 [&[readonly]]:text-ink/60 ${
    error
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
      : "border-emerald-deep/15 hover:border-emerald-deep/30 focus:border-emerald-deep focus:ring-emerald-deep/15"
  }`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-emerald-deep">
        {label}
      </label>
      <div className="relative">
        {options ? (
          <select
            ref={ref}
            id={id}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`${fieldClass} appearance-none pr-10`}
            {...inputProps}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            ref={ref}
            id={id}
            type={isPassword && shown ? "text" : type}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`${fieldClass} ${isPassword ? "pr-11" : ""}`}
            {...inputProps}
          />
        )}
        {options && (
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50"
            aria-hidden="true"
          />
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? authText.hidePassword : authText.showPassword}
            aria-pressed={shown}
            aria-controls={id}
            className={`absolute inset-y-0 right-1 my-auto flex h-9 w-9 items-center justify-center rounded-lg text-ink/50 transition-colors hover:bg-sage-tint hover:text-emerald-deep ${focusRing}`}
          >
            {shown ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 text-xs text-ink/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default FormField;
