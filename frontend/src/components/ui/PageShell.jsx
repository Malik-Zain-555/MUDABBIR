import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../landing/Navbar";
import Footer from "../landing/Footer";
import AuthModal from "../auth/AuthModal";
import { AUTH_PATHS, authFromLocation, homeFor } from "../../data/authData";
import { saveAuth } from "../../data/authApi";

function authUrl(mode, email) {
  if (mode === "verify" && email) return `${AUTH_PATHS.verify}?email=${encodeURIComponent(email)}`;
  if (mode === "reset") return AUTH_PATHS.reset + window.location.search; // keep ?token=
  return AUTH_PATHS[mode];
}

// Every page: glass navbar, <main>, footer, and the login / sign-up popup.
// MotionConfig makes all framer-motion animations respect the OS "reduce
// motion" setting. The popup follows the URL (/login, /signup, /verify-email),
// so those links work directly and the browser's Back button closes it.
export default function PageShell({ className = "", children }) {
  const [auth, setAuth] = useState(authFromLocation);

  useEffect(() => {
    const onPop = () => setAuth(authFromLocation());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Open (or switch) the popup. The first open pushes one history entry that
  // remembers the page underneath; switching views only replaces it.
  // opts.justSent: a code was just emailed (starts the resend cooldown).
  function openAuth(mode, email = "", opts = {}) {
    const url = authUrl(mode, email);
    if (auth.mode) {
      window.history.replaceState(window.history.state, "", url);
    } else {
      window.history.pushState({ authFrom: window.location.pathname + window.location.search }, "", url);
    }
    setAuth({ mode, email, justSent: Boolean(opts.justSent) });
  }

  function closeAuth() {
    setAuth({ mode: null, email: "" });
    if (window.history.state?.authFrom) window.history.back();
    else window.history.replaceState(null, "", "/"); // opened from a direct link: the page underneath is home
  }

  function handleLoggedIn(body) {
    saveAuth(body);
    window.location.assign(homeFor(body.user));
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={`flex min-h-screen flex-col bg-alabaster font-sans text-ink ${className}`}>
        <Navbar onOpenAuth={openAuth} />
        <main className="flex-1">{children}</main>
        <Footer onOpenAuth={openAuth} />
      </div>
      <AuthModal
        mode={auth.mode}
        email={auth.email}
        justSent={auth.justSent}
        onModeChange={openAuth}
        onClose={closeAuth}
        onLoggedIn={handleLoggedIn}
      />
    </MotionConfig>
  );
}
