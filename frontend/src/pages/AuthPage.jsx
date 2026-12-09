import LandingPage from "./LandingPage";

// /login, /signup and /verify-email: the landing page with the auth popup
// open on top. PageShell reads the mode (and ?email=) from the URL.
export default function AuthPage() {
  return <LandingPage />;
}
