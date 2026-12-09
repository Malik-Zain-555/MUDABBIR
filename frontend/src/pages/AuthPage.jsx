import LandingPage from "./LandingPage";

// /login, /signup and /verify-email: the landing page with the auth popup
// open on top. PageShell reads the mode (and ?email=) from the URL; for
// /verify-email the popup shows VerifyEmail (components/auth/VerifyEmail.jsx).
export default function AuthPage() {
  return <LandingPage />;
}
