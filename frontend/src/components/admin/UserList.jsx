import { useEffect, useState } from "react";
import Loadable from "./Loadable";
import ReasonForm from "./ReasonForm";
import { useAdminData } from "./useAdminData";
import { useAdminAction } from "./useAdminAction";
import FormField from "../auth/FormField";
import { FormAlert } from "../auth/AuthLayout";
import { btnOutline, chip, surfaceCard } from "../ui/classes";
import { accountText } from "../../data/authData";
import { adminText as t, formatDate, getUsers, setBlocked } from "../../data/adminData";

const statusLabel = (value) => t.statuses.find((s) => s.value === value)?.label ?? value;

function User({ token, user, onChanged, onDenied }) {
  const [blocking, setBlocking] = useState(false);
  const { busy, error, run } = useAdminAction(() => {
    setBlocking(false);
    onChanged();
  }, onDenied);
  const blocked = user.accountStatus === "BLOCKED";

  return (
    <li className="border-b border-emerald-deep/10 py-4 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-bold text-emerald-deep">{user.userName}</p>
          <p className="break-all text-sm text-ink/65">{user.email}</p>
          {user.remarks && <p className="mt-1 text-xs text-ink/55">{user.remarks}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={chip}>{accountText.role[user.role] ?? user.role}</span>
          <span className={chip}>{statusLabel(user.accountStatus)}</span>
          <span className="text-xs text-ink/50">{formatDate(user.regDate)}</span>
          {user.role !== "ADMIN" && (
            <button
              type="button"
              disabled={busy}
              className={btnOutline}
              onClick={() => (blocked ? run(() => setBlocked(token, user.userId, "unblock", "")) : setBlocking(true))}
            >
              {blocked ? t.unblock : t.block}
            </button>
          )}
        </div>
      </div>
      {error && (
        <div className="mt-3">
          <FormAlert>{error}</FormAlert>
        </div>
      )}
      {blocking && (
        <ReasonForm
          label={t.blockReasonLabel}
          confirmLabel={t.confirmBlock}
          busy={busy}
          onCancel={() => setBlocking(false)}
          onConfirm={(reason) => run(() => setBlocked(token, user.userId, "block", reason))}
        />
      )}
    </li>
  );
}

export default function UserList({ token, onDenied }) {
  const [typed, setTyped] = useState("");
  const [filters, setFilters] = useState({ q: "", role: "", status: "", offset: 0 });
  const resource = useAdminData(() => getUsers(token, filters), JSON.stringify(filters), onDenied);

  // Search once typing pauses.
  useEffect(() => {
    const timer = setTimeout(() => setFilters((f) => (f.q === typed ? f : { ...f, q: typed, offset: 0 })), 300);
    return () => clearTimeout(timer);
  }, [typed]);

  const filter = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value, offset: 0 }));

  return (
    <div className={surfaceCard}>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_10rem_10rem]">
        <FormField label={t.searchLabel} type="search" value={typed} onChange={(e) => setTyped(e.target.value)} />
        <FormField label={t.roleLabel} options={t.roles} value={filters.role} onChange={filter("role")} />
        <FormField label={t.statusLabel} options={t.statuses} value={filters.status} onChange={filter("status")} />
      </div>
      <Loadable {...resource}>
        {({ users, total, pageSize }) => (
          <>
            {users.length ? (
              <ul className="mt-2">
                {users.map((u) => (
                  <User key={u.userId} token={token} user={u} onChanged={resource.reload} onDenied={onDenied} />
                ))}
              </ul>
            ) : (
              <p className="py-10 text-center text-ink/65">{t.noUsers}</p>
            )}
            {total > pageSize && (
              <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <button
                  type="button"
                  className={`${btnOutline} disabled:pointer-events-none disabled:opacity-40`}
                  disabled={filters.offset === 0}
                  onClick={() => setFilters((f) => ({ ...f, offset: Math.max(f.offset - pageSize, 0) }))}
                >
                  {t.previous}
                </button>
                <span className="text-ink/60">{t.pageOf(filters.offset + 1, Math.min(filters.offset + pageSize, total), total)}</span>
                <button
                  type="button"
                  className={`${btnOutline} disabled:pointer-events-none disabled:opacity-40`}
                  disabled={filters.offset + pageSize >= total}
                  onClick={() => setFilters((f) => ({ ...f, offset: f.offset + pageSize }))}
                >
                  {t.next}
                </button>
              </div>
            )}
          </>
        )}
      </Loadable>
    </div>
  );
}
