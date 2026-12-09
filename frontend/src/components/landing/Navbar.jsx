import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, Settings, User, X } from "lucide-react";
import { navLinks, QURAN_PATH } from "../../data/landingData";
import { ACCOUNT_PATH, accountText, authFromLocation } from "../../data/authData";
import { clearAuth, getAuth } from "../../data/authApi";
import IslamicStar from "../ui/IslamicStar";

// The link for the current page. Unknown paths render the Quran reader (see App.jsx).
// While the auth popup is open the URL is /login etc., so use the page underneath.
function activeHref() {
  const raw = authFromLocation().mode ? window.history.state?.authFrom?.split("?")[0] ?? "/" : window.location.pathname;
  const path = raw.replace(/\/+$/, "") || "/";
  const known = path === ACCOUNT_PATH || navLinks.some((l) => l.type === "link" && l.href === path);
  return known ? path : QURAN_PATH;
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";

// Open the popup in place; middle-click / new tab still follows the real link.
const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function Navbar({ onOpenAuth }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const user = getAuth()?.user ?? null;
  const current = activeHref();
  const pages = navLinks.filter((l) => l.type === "link");
  const authLinks = user ? [] : navLinks.filter((l) => l.type === "auth");

  const openAuth = (mode) => {
    setOpen(false);
    onOpenAuth?.(mode);
  };

  const logOut = () => {
    clearAuth();
    window.location.assign("/");
  };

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

  // Login and Sign up open the auth popup over the current page.
  const authLink = (l, i) => (
    <a
      key={l.label}
      href={l.href}
      onClick={(e) => {
        if (!onOpenAuth || !plainClick(e)) return;
        e.preventDefault();
        openAuth(l.mode);
      }}
      className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${focus} ${
        i === authLinks.length - 1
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
        {authLinks.length > 0 && (
          <div className="hidden items-center gap-1 border-l border-emerald-deep/10 pl-3 lg:flex">{authLinks.map(authLink)}</div>
        )}

        {user ? (
          <div className="relative ml-auto lg:ml-1">
            <button
              type="button"
              className={`flex h-10 w-10 items-center justify-center rounded-full bg-emerald-deep text-sm font-extrabold uppercase text-gold-accent shadow-md shadow-emerald-deep/20 transition hover:bg-emerald-rich ${focus}`}
              aria-label={`Account: ${user.userName}`}
              aria-expanded={menuOpen}
              aria-controls="account-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {user.userName?.trim()?.[0] ?? <User className="h-5 w-5" aria-hidden="true" />}
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  id="account-menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-12 w-56 rounded-2xl border border-emerald-deep/10 bg-surface p-2 shadow-xl"
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-bold text-emerald-deep">{user.userName}</p>
                    <p className="truncate text-xs text-ink/60">{user.email}</p>
                  </div>
                  <a
                    href={ACCOUNT_PATH}
                    aria-current={current === ACCOUNT_PATH ? "page" : undefined}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink/75 transition hover:bg-sage-tint hover:text-emerald-deep ${focus}`}
                  >
                    <Settings className="h-4 w-4" aria-hidden="true" />
                    {accountText.menu}
                  </a>
                  <button
                    type="button"
                    onClick={logOut}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink/75 transition hover:bg-sage-tint hover:text-emerald-deep ${focus}`}
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    {accountText.logOut}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <button
            type="button"
            className={`ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-deep/15 text-emerald-deep transition hover:bg-sage-tint lg:ml-1 ${focus}`}
            aria-label="Log in"
            onClick={() => openAuth("login")}
          >
            <User className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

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
              {authLinks.length > 0 && (
                <div className="mt-2 flex gap-2 border-t border-emerald-deep/10 pt-3">{authLinks.map(authLink)}</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
