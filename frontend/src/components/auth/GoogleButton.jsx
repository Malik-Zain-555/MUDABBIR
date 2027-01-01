import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { FormAlert } from "./AuthLayout";
import { authText } from "../../data/authData";
import { errorMessage, googleLogin } from "../../data/authApi";
import "../../styles/auth.css";

const CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? "").trim();
const GIS_SRC = "https://accounts.google.com/gsi/client";

// Load Google Identity Services once for the whole app.
let gisPromise;
function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve();
  gisPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = GIS_SRC;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => {
      gisPromise = undefined; // allow a retry next time the popup opens
      reject(new Error("GIS failed to load"));
    };
    document.head.appendChild(s);
  });
  return gisPromise;
}

// "Continue with Google": Google's own button; its credential (an ID token)
// goes to POST /api/auth/google, which answers like a normal login.
export default function GoogleButton({ mode, role, onLoggedIn }) {
  const slot = useRef(null);
  const onLoggedInRef = useRef(onLoggedIn);
  const roleRef = useRef(role);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    onLoggedInRef.current = onLoggedIn;
    roleRef.current = role;
  });

  useEffect(() => {
    if (!CLIENT_ID) return;
    let cancelled = false;
    loadGis()
      .then(() => {
        if (cancelled || !slot.current) return;
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: async ({ credential }) => {
            setError("");
            setBusy(true);
            try {
              onLoggedInRef.current(await googleLogin(credential, mode === "signup" ? roleRef.current : undefined));
            } catch (err) {
              setBusy(false);
              setError(errorMessage(err, { ...authText.errors, generic: authText.google.failed }));
            }
          },
        });
        window.google.accounts.id.renderButton(slot.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          shape: "pill",
          text: mode === "signup" ? "signup_with" : "continue_with",
          logo_alignment: "center",
          // Google's iframe adds ~20 px of its own margin around the button.
          width: Math.max(200, Math.min(400, Math.floor(slot.current.clientWidth) - 24 || 296)),
        });
      })
      .catch(() => !cancelled && setError(authText.google.failed));
    return () => {
      cancelled = true;
    };
  }, [mode]);

  if (!CLIENT_ID) {
    return (
      <button
        type="button"
        disabled
        className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-emerald-deep/15 bg-sage-tint/60 py-3 text-sm font-semibold text-ink/50"
      >
        {authText.google.notConfigured}
      </button>
    );
  }

  return (
    <div>
      {error && <FormAlert>{error}</FormAlert>}
      <div className="relative">
        <div ref={slot} className="auth-google-slot flex min-h-11 w-full justify-center" />
        {busy && (
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-surface/80">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-deep" aria-label="Signing in with Google" />
          </div>
        )}
      </div>
    </div>
  );
}
