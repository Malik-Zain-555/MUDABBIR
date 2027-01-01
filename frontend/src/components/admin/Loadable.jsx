import { LoadingState } from "../ui/StatusMessage";
import { btnPrimary } from "../ui/classes";
import { adminText as t } from "../../data/adminData";

// Loading and error states shared by the admin sections.
export default function Loadable({ data, failed, reload, children }) {
  if (failed) {
    return (
      <div className="py-12 text-center" role="alert">
        <p className="text-ink/75">{t.loadFailed}</p>
        <button type="button" onClick={reload} className={`${btnPrimary} mt-4`}>
          {t.retry}
        </button>
      </div>
    );
  }
  return data ? children(data) : <LoadingState label={t.loading} />;
}
