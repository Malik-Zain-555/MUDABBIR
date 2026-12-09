import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { authText } from "../../data/authData";
import { focusRing } from "../ui/motion";

// Label + input + hint/error. Errors are linked with aria-describedby.
// type="password" adds a show/hide toggle.
const FormField = forwardRef(function FormField(
  { label, error, hint, type = "text", className = "", ...inputProps },
  ref,
) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && !error && hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-emerald-deep">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={isPassword && shown ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 transition-colors focus:outline-none focus:ring-2 ${
            isPassword ? "pr-11" : ""
          } ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
              : "border-emerald-deep/15 hover:border-emerald-deep/30 focus:border-emerald-deep focus:ring-emerald-deep/15"
          }`}
          {...inputProps}
        />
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
