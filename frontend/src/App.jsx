import LandingPage from "./pages/LandingPage";
import QuranReader from "./pages/QuranReader";
import SubjectsPage from "./pages/SubjectsPage";
import MccPage from "./pages/MccPage";
import KhutbaatPage from "./pages/KhutbaatPage";
import AuthPage from "./pages/AuthPage";
import AccountPage from "./pages/AccountPage";
import AdminPage from "./pages/AdminPage";
import ScholarApplicationPage from "./pages/ScholarApplicationPage";
import CodevoraPage from "./pages/CodevoraPage";
import CodevoraProjectPage from "./pages/CodevoraProjectPage";

// Path -> page. Any other path falls back to the Quran reader.
// Keep App free of hooks; pages read their own query strings.
const routes = {
  "/": LandingPage,
  "/subjects": SubjectsPage,
  "/mcc": MccPage,
  "/khutbaat": KhutbaatPage,
  "/login": AuthPage,
  "/signup": AuthPage,
  "/verify-email": AuthPage,
  "/forgot-password": AuthPage,
  "/reset-password": AuthPage,
  "/account": AccountPage,
  "/scholar-application": ScholarApplicationPage,
  "/admin": AdminPage,
  "/trio-ai": CodevoraPage,
  "/trio-ai/project": CodevoraProjectPage,
};

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = routes[path] ?? QuranReader;
  return <Page />;
}

export default App;
