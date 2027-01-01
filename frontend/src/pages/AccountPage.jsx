import { useEffect, useState } from "react";
import { CalendarDays, LogIn, LogOut, ShieldCheck, UserRound } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import PageHero from "../components/ui/PageHero";
import HeroChip from "../components/ui/HeroChip";
import RevealOnScroll from "../components/ui/RevealOnScroll";
import { LoadingState } from "../components/ui/StatusMessage";
import { btnOutline, btnPrimary, chip, surfaceCard } from "../components/ui/classes";
import ProfileForm from "../components/account/ProfileForm";
import PasswordForm from "../components/account/PasswordForm";
import { accountText as t, APPLICATION_PATH, AUTH_PATHS, needsApproval } from "../data/authData";
import { AuthError, clearAuth, getAuth, getProfile, saveAuth } from "../data/authApi";

const memberSince = (iso) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

// /account: profile and password for the logged-in user.
export default function AccountPage() {
  const [auth, setAuth] = useState(getAuth);
  const [profile, setProfile] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const expire = () => {
    clearAuth();
    setAuth(null);
  };

  useEffect(() => {
    if (!auth) return;
    // The profile routes are for approved accounts; asking would log a waiting scholar out.
    if (needsApproval(auth.user)) return window.location.replace(APPLICATION_PATH);
    let cancelled = false;
    getProfile(auth.token)
      .then((p) => !cancelled && setProfile(p))
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AuthError && err.status === 401) {
          clearAuth();
          setAuth(null);
        } else {
          setFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [auth, attempt]);

  // Keep the stored user (Navbar name, language) in step with the profile.
  function handleSaved(saved) {
    setProfile(saved);
    const user = {
      userId: saved.userId,
      userName: saved.userName,
      email: saved.email,
      role: saved.role,
      accountStatus: auth.user.accountStatus,
      prefferedLanguage: saved.prefferedLanguage,
    };
    saveAuth({ token: auth.token, user });
    setAuth({ token: auth.token, user });
  }

  let view;
  if (!auth) {
    view = (
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
          <UserRound className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-extrabold text-emerald-deep">{t.loggedOutTitle}</h2>
        <p className="mt-3 text-ink/75">{t.loggedOutBody}</p>
        <a href={AUTH_PATHS.login} className={`${btnPrimary} mt-8`}>
          <LogIn className="h-4 w-4" aria-hidden="true" />
          {t.loggedOutCta}
        </a>
      </section>
    );
  } else if (failed) {
    view = (
      <section className="mx-auto max-w-xl px-4 py-20 text-center" role="alert">
        <p className="text-ink/75">{t.loadFailed}</p>
        <button
          type="button"
          className={`${btnPrimary} mt-6`}
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
        >
          {t.retry}
        </button>
      </section>
    );
  } else if (!profile) {
    view = <LoadingState label={t.loading} />;
  } else {
    const signIn =
      profile.authProvider === "GOOGLE" ? t.google : profile.googleLinked ? t.emailAndGoogle : t.emailPassword;
    view = (
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-14">
        <div className="space-y-6">
          <RevealOnScroll>
            <ProfileForm token={auth.token} profile={profile} onSaved={handleSaved} onExpired={expire} />
          </RevealOnScroll>
          <RevealOnScroll index={1}>
            <PasswordForm token={auth.token} profile={profile} onExpired={expire} />
          </RevealOnScroll>
        </div>

        <RevealOnScroll as="section" index={2} className="lg:sticky lg:top-24 lg:self-start" aria-labelledby="about-heading">
          <div className={surfaceCard}>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-deep text-2xl font-extrabold uppercase text-gold-accent">
              {profile.userName.trim()[0]}
            </span>
            <h2 id="about-heading" className="mt-4 text-lg font-extrabold text-emerald-deep">
              {t.aboutTitle}
            </h2>
            <p className="mt-1 break-all text-sm text-ink/65">{profile.email}</p>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink/60">Role</dt>
                <dd className={chip}>{t.role[profile.role] ?? profile.role}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink/60">{t.memberSince}</dt>
                <dd className="font-semibold text-ink">{memberSince(profile.regDate)}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink/60">{t.signIn}</dt>
                <dd className="text-right font-semibold text-ink">{signIn}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => {
                clearAuth();
                window.location.assign("/");
              }}
              className={`${btnOutline} mt-6 w-full`}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {t.logOut}
            </button>
          </div>
        </RevealOnScroll>
      </div>
    );
  }

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        {profile && auth && (
          <>
            <HeroChip icon={UserRound}>{profile.userName}</HeroChip>
            <HeroChip icon={ShieldCheck}>{t.role[profile.role] ?? profile.role}</HeroChip>
            {profile.regDate && (
              <HeroChip icon={CalendarDays}>
                {t.memberSince} {memberSince(profile.regDate)}
              </HeroChip>
            )}
          </>
        )}
      </PageHero>
      {view}
    </PageShell>
  );
}
