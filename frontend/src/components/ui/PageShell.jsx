import { MotionConfig } from "framer-motion";
import Navbar from "../landing/Navbar";
import Footer from "../landing/Footer";

// Every page: glass navbar, <main>, footer. MotionConfig makes all
// framer-motion animations respect the OS "reduce motion" setting.
export default function PageShell({ className = "", children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`flex min-h-screen flex-col bg-alabaster font-sans text-ink ${className}`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
