import LandingPage from "./pages/LandingPage";
import QuranReader from "./pages/QuranReader";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/" ? <LandingPage /> : <QuranReader />;
}

export default App;
