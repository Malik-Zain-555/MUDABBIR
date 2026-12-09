import { MailCheck } from "lucide-react";
import { btnOutline } from "../ui/classes";
import { authText } from "../../data/authData";

// Shown at /verify-email after sign-up (or a login by an unverified user).
// The 6-digit code entry and "resend" come in issue #8 (VerifyEmail.jsx).
export default function VerifyNotice({ email, onBack }) {
  const t = authText.verify;
  return (
    <div className="text-center">
      <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
        <MailCheck className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="text-sm text-ink/75">
        {email ? (
          <>
            {t.sentTo} <strong className="break-all font-bold text-emerald-deep">{email}</strong>.
          </>
        ) : (
          t.noEmail
        )}
      </p>
      <p className="mt-2 text-sm text-ink/60">{t.note}</p>
      <button type="button" onClick={onBack} className={`${btnOutline} mt-6`}>
        {t.back}
      </button>
    </div>
  );
}
