import Loadable from "./Loadable";
import { useAdminData } from "./useAdminData";
import { surfaceCard } from "../ui/classes";
import { adminText as t, formatDate, getHistory } from "../../data/adminData";

export default function History({ token, onDenied }) {
  const resource = useAdminData(() => getHistory(token), token, onDenied);
  return (
    <Loadable {...resource}>
      {({ actions }) => (
        <div className={surfaceCard}>
          {actions.length ? (
            <ul>
              {actions.map((a) => (
                <li key={a.actionId} className="border-b border-emerald-deep/10 py-3 text-sm last:border-0">
                  <p>
                    <strong className="text-emerald-deep">{a.adminName}</strong> {t.actions[a.action]}{" "}
                    <strong className="text-emerald-deep">{a.targetName}</strong>{" "}
                    <span className="break-all text-ink/60">({a.targetEmail})</span>
                  </p>
                  {a.remarks && <p className="text-ink/70">{a.remarks}</p>}
                  <p className="text-xs text-ink/50">{formatDate(a.actionAt)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-ink/65">{t.noHistory}</p>
          )}
        </div>
      )}
    </Loadable>
  );
}
