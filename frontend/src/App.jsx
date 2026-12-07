import LandingPage from "./pages/LandingPage";
import QuranReader from "./pages/QuranReader";
import SubjectsPage from "./pages/SubjectsPage";
import MccPage from "./pages/MccPage";

// Path -> page. Any other path falls back to the Quran reader.
// Keep App free of hooks; pages read their own query strings.
const routes = {
  "/": LandingPage,
  "/subjects": SubjectsPage,
  "/mcc": MccPage,
};

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = routes[path] ?? QuranReader;
  return <Page />;
}

export default App;
