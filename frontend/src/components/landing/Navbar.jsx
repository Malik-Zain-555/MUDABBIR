import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, User, X } from "lucide-react";
import { navLinks, QURAN_PATH } from "../../data/landingData";
import IslamicStar from "../ui/IslamicStar";

// The link for the current page. Unknown paths render the Quran reader (see App.jsx).
function activeHref() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const known = navLinks.some((l) => l.type === "link" && l.href === path);
  return known ? path : QURAN_PATH;
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const current = activeHref();
  const pages = navLinks.filter((l) => l.type === "link");
  const soon = navLinks.filter((l) => l.type === "soon");

  const pageLink = (l, mobile = false) => {
    const active = l.href === current;
    return (
      <a
        key={l.label}
        href={l.href}
        aria-current={active ? "page" : undefined}
        className={`relative isolate rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${focus} ${
          active ? "text-emerald-deep" : "text-ink/65 hover:text-emerald-deep"
        } ${mobile ? "block" : ""}`}
      >
        {active && (
          <motion.span
            layoutId={mobile ? "nav-active-mobile" : "nav-active"}
            className="absolute inset-0 -z-10 rounded-full bg-sage-tint"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        {l.label}
      </a>
    );
  };

  // Login and Sign up pages come later, so these go nowhere for now.
  const soonLink = (l, i) => (
    <a
      key={l.label}
      href="#"
      onClick={(e) => e.preventDefault()}
      title="Coming soon"
      className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${focus} ${
        i === soon.length - 1
          ? "bg-emerald-deep text-white shadow-md shadow-emerald-deep/20 hover:-translate-y-0.5 hover:bg-emerald-rich"
          : "text-emerald-deep hover:bg-sage-tint"
      }`}
    >
      {l.label}
    </a>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-deep/10 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4" aria-label="Main">
        <a href="/" className={`group flex items-center gap-2 rounded-lg ${focus}`} aria-label="Mudabbir home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-deep text-gold-accent shadow-md shadow-emerald-deep/25 transition-transform duration-500 group-hover:rotate-45">
            <IslamicStar className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-emerald-deep">Mudabbir</span>
        </a>

        {/* Desktop */}
        <div className="ml-auto hidden items-center gap-1 lg:flex">{pages.map((l) => pageLink(l))}</div>
        <div className="hidden items-center gap-1 border-l border-emerald-deep/10 pl-3 lg:flex">{soon.map(soonLink)}</div>

        <button
          type="button"
          className={`ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-deep/15 text-emerald-deep transition hover:bg-sage-tint lg:ml-1 ${focus}`}
          aria-label="Profile or login"
          title="Coming soon"
        >
          <User className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Mobile menu button */}
        <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-full text-emerald-deep transition hover:bg-sage-tint lg:hidden ${focus}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-emerald-deep/10 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {pages.map((l) => pageLink(l, true))}
              <div className="mt-2 flex gap-2 border-t border-emerald-deep/10 pt-3">{soon.map(soonLink)}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
