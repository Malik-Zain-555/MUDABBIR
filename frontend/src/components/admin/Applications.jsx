import { useState } from "react";
import { Check, FileText, X } from "lucide-react";
import Loadable from "./Loadable";
import ReasonForm from "./ReasonForm";
import { useAdminData } from "./useAdminData";
import { useAdminAction } from "./useAdminAction";
import { FormAlert } from "../auth/AuthLayout";
import { btnOutline, btnPrimary, surfaceCard } from "../ui/classes";
import { adminText as t, decide, formatDate, getApplications, getDocument } from "../../data/adminData";

function Application({ token, item, onChanged, onDenied }) {
  const [rejecting, setRejecting] = useState(false);
  const [file, setFile] = useState(null); // { url, type } once "View" is pressed
  const { busy, error, run } = useAdminAction(onChanged, onDenied);
  const view = useAdminAction(() => {}, onDenied);

  const showDocument = () =>
    view.run(async () => {
      const blob = await getDocument(token, item.userId);
      setFile({ url: URL.createObjectURL(blob), type: blob.type });
    });
  const closeDocument = () => {
    URL.revokeObjectURL(file.url);
    setFile(null);
  };

  return (
    <li className={surfaceCard}>
      <h3 className="text-lg font-extrabold text-emerald-deep">{item.userName}</h3>
      <p className="break-all text-sm text-ink/65">{item.email}</p>
      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {Object.entries(t.fields)
          .filter(([key]) => item[key] != null)
          .map(([key, label]) => (
            <div key={key}>
              <dt className="text-ink/55">{label}</dt>
              <dd className="break-words font-semibold">{key === "submittedAt" ? formatDate(item[key]) : item[key]}</dd>
            </div>
          ))}
      </dl>

      <div className="mt-4">
        <FormAlert>{error || view.error}</FormAlert>
      </div>
      {file && (
        <div className="mb-4">
          {file.type === "application/pdf" ? (
            <iframe src={file.url} title={item.documentName} className="h-[32rem] w-full rounded-2xl border border-emerald-deep/10" />
          ) : (
            <img src={file.url} alt={item.documentName} className="max-h-[32rem] rounded-2xl border border-emerald-deep/10" />
          )}
          <a href={file.url} download={item.documentName} className="mt-2 block break-all text-sm font-semibold text-emerald-deep underline">
            {item.documentName}
          </a>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={file ? closeDocument : showDocument} disabled={view.busy} className={btnOutline}>
          {file ? <X className="h-4 w-4" aria-hidden="true" /> : <FileText className="h-4 w-4" aria-hidden="true" />}
          {file ? t.hide : t.view}
        </button>
        <button type="button" disabled={busy} className={btnPrimary} onClick={() => run(() => decide(token, item.userId, "approve", ""))}>
          <Check className="h-4 w-4" aria-hidden="true" />
          {t.approve}
        </button>
        <button type="button" disabled={busy} className={btnOutline} onClick={() => setRejecting(true)}>
          {t.reject}
        </button>
      </div>
      {rejecting && (
        <ReasonForm
          label={t.reasonLabel}
          confirmLabel={t.confirmReject}
          busy={busy}
          onCancel={() => setRejecting(false)}
          onConfirm={(reason) => run(() => decide(token, item.userId, "reject", reason))}
        />
      )}
    </li>
  );
}

export default function Applications({ token, onDenied }) {
  const resource = useAdminData(() => getApplications(token), token, onDenied);
  return (
    <Loadable {...resource}>
      {({ applications }) =>
        applications.length ? (
          <ul className="space-y-4">
            {applications.map((a) => (
              <Application key={a.userId} token={token} item={a} onChanged={resource.reload} onDenied={onDenied} />
            ))}
          </ul>
        ) : (
          <p className={`${surfaceCard} text-center text-ink/65`}>{t.noApplications}</p>
        )
      }
    </Loadable>
  );
}
