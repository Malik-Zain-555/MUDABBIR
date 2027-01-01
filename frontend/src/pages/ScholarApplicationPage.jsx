import { useEffect, useState } from "react";
import { BadgeCheck, Clock, LogIn, TriangleAlert } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import PageHero from "../components/ui/PageHero";
import { LoadingState, NotFoundState } from "../components/ui/StatusMessage";
import { btnOutline, btnPrimary, surfaceCard } from "../components/ui/classes";
import ApplicationForm from "../components/scholar/ApplicationForm";
import { AUTH_PATHS } from "../data/authData";
import { AuthError, clearAuth, getAuth, saveAuth } from "../data/authApi";
import { getApplication, scholarFields, scholarText as t } from "../data/scholarData";

function Notice({ icon: Icon, title, body, children }) {
  return (
    <div className={`${surfaceCard} text-center`}>
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-xl font-extrabold text-emerald-deep">{title}</h2>
      <p className="mt-2 text-sm text-ink/75">{body}</p>
      {children}
    </div>
  );
}

// /scholar-application: send, follow and resend the verification application.
export default function ScholarApplicationPage() {
  const [auth, setAuth] = useState(getAuth);
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const scholar = auth?.user.role === "SCHOLAR";

  const expire = () => {
    clearAuth();
    setAuth(null);
  };

  useEffect(() => {
    if (!auth || !scholar) return;
    let cancelled = false;
    getApplication(auth.token)
      .then((d) => {
        if (cancelled) return;
        // An admin may have decided since the login was saved.
        saveAuth({ token: auth.token, user: { ...auth.user, accountStatus: d.accountStatus } });
        setData(d);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AuthError && err.status === 401) expire();
        else setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [auth, scholar, attempt]);

  const reload = () => {
    setFailed(false);
    setData(null);
    setEditing(false);
    setAttempt((n) => n + 1);
  };

  let view;
  if (!auth) {
    view = (
      <Notice icon={LogIn} title={t.loggedOutTitle} body={t.loggedOutBody}>
        <a href={AUTH_PATHS.login} className={`${btnPrimary} mt-6`}>
          {t.loggedOutCta}
        </a>
      </Notice>
    );
  } else if (!scholar) {
    view = <NotFoundState title={t.notFoundTitle} body={t.notFoundBody} backHref="/" backLabel={t.home} />;
  } else if (failed) {
    view = (
      <div className="text-center" role="alert">
        <p className="text-ink/75">{t.loadFailed}</p>
        <button type="button" className={`${btnPrimary} mt-6`} onClick={reload}>
          {t.retry}
        </button>
      </div>
    );
  } else if (!data) {
    view = <LoadingState label={t.loading} />;
  } else if (data.accountStatus === "ACTIVE") {
    view = <Notice icon={BadgeCheck} title={t.approvedTitle} body={t.approvedBody} />;
  } else if (data.accountStatus === "PENDING" && data.application && !editing) {
    view = (
      <Notice icon={Clock} title={t.reviewTitle} body={t.reviewBody}>
        <dl className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
          {[...scholarFields, { name: "documentName", label: t.sentFile }]
            .filter((f) => data.application[f.name] != null)
            .map((f) => (
              <div key={f.name} className="flex justify-between gap-4">
                <dt className="text-ink/60">{f.label}</dt>
                <dd className="break-all text-right font-semibold">{data.application[f.name]}</dd>
              </div>
            ))}
        </dl>
        <button type="button" className={`${btnOutline} mt-6`} onClick={() => setEditing(true)}>
          {t.change}
        </button>
      </Notice>
    );
  } else {
    view = (
      <>
        {data.accountStatus === "REJECTED" && (
          <div role="alert" className="mb-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <TriangleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">{t.rejectedTitle}</p>
              <p>{t.rejectedBody}</p>
              <p className="mt-2 font-semibold">{data.remarks}</p>
            </div>
          </div>
        )}
        <ApplicationForm token={auth.token} initial={data.application} onSent={reload} onExpired={expire} />
      </>
    );
  }

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} compact />
      <div className="mx-auto max-w-2xl px-4 py-10">{view}</div>
    </PageShell>
  );
}
