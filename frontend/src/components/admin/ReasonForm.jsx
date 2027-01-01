import { useState } from "react";
import FormField from "../auth/FormField";
import { btnOutline, btnPrimary } from "../ui/classes";
import { adminText as t } from "../../data/adminData";

// Inline "say why, then confirm" box used to reject and to block.
export default function ReasonForm({ label, confirmLabel, busy, onConfirm, onCancel }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      noValidate
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!reason.trim()) return setError(t.reasonRequired);
        onConfirm(reason.trim());
      }}
    >
      <FormField
        label={label}
        value={reason}
        maxLength={500}
        error={error}
        autoFocus
        required
        onChange={(e) => {
          setReason(e.target.value);
          setError("");
        }}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className={btnPrimary}>
          {confirmLabel}
        </button>
        <button type="button" onClick={onCancel} className={btnOutline}>
          {t.cancel}
        </button>
      </div>
    </form>
  );
}
