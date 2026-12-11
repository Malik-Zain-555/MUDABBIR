import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, LogOut, Menu, Settings, User, UserPlus, X } from "lucide-react";
import { navLinks, KHUTBAAT_PATH, MCC_PATH, QURAN_PATH, SUBJECTS_PATH } from "../../data/landingData";
import { ACCOUNT_PATH, accountText, authFromLocation } from "../../data/authData";
import { clearAuth, getAuth } from "../../data/authApi";
import { CoursesIcon, KhutbaatIcon, QuranIcon, SubjectsIcon } from "./NavIcons";
import NavMenu, { PANEL_WIDTH } from "./NavMenus";
import { EASE } from "../ui/motion";
import BrandLogo from "../ui/BrandLogo";

// Quick-link icon per page. Home is reached through the logo, so it has no tile.
// To add a quick link: add it to navLinks (landingData) and give it an icon here.
const NAV_ICONS = {
  [QURAN_PATH]: QuranIcon,
  [SUBJECTS_PATH]: SubjectsIcon,
  [MCC_PATH]: CoursesIcon,
  [KHUTBAAT_PATH]: KhutbaatIcon,
};

// The link for the current page. Unknown paths render the Quran reader (see App.jsx).
// While the auth popup is open the URL is /login etc., so use the page underneath.
function activeHref() {
  const raw = authFromLocation().mode ? window.history.state?.authFrom?.split("?")[0] ?? "/" : window.location.pathname;
  const path = raw.replace(/\/+$/, "") || "/";
  const known = path === ACCOUNT_PATH || navLinks.some((l) => l.type === "link" && l.href === path);
  return known ? path : QURAN_PATH;
}

// Keeps the hover panel off the screen edges.
const PANEL_GUTTER = 16;

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";

// Open the popup in place; middle-click / new tab still follows the real link.
const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function Navbar({ onOpenAuth }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState(null); // href of the quick link whose panel is open
  const [panelPos, setPanelPos] = useState({ left: 0, caret: 0 }); // panel x in the header, pointer x in the panel
  const panelTimer = useRef(null);
  const headerRef = useRef(null);
  const user = getAuth()?.user ?? null;
  const current = activeHref();
  const quickLinks = navLinks.filter((l) => l.type === "link" && NAV_ICONS[l.href]);
  const authLinks = user ? [] : navLinks.filter((l) => l.type === "auth");

  // Shrink the header a little once the page scrolls; slide it away while
  // scrolling down and bring it back as soon as the user scrolls up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 24);
      if (Math.abs(y - lastY) < 6) return; // ignore tiny jitters
      setHidden(y > lastY && y > 160);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Never hide while a menu or panel is open.
  const tucked = hidden && !open && !menuOpen && !panel;

  // Hover panel: opens quickly, closes after a short grace period so the
  // pointer can travel from the link down into it. One shared panel is centred
  // under the hovered link (clamped to the screen) and glides between links.
  const showPanel = (href, el) => {
    clearTimeout(panelTimer.current);
    panelTimer.current = setTimeout(() => {
      const header = headerRef.current?.getBoundingClientRect();
      const item = el?.getBoundingClientRect();
      if (header && item) {
        const centre = item.left + item.width / 2 - header.left;
        const max = header.width - PANEL_WIDTH - PANEL_GUTTER;
        const left = Math.max(PANEL_GUTTER, Math.min(centre - PANEL_WIDTH / 2, max));
        setPanelPos({ left, caret: centre - left });
      }
      setPanel(href);
    }, panel ? 40 : 90);
  };
  const keepPanel = () => clearTimeout(panelTimer.current);
  const hidePanel = () => {
    clearTimeout(panelTimer.current);
    panelTimer.current = setTimeout(() => setPanel(null), 160);
  };
  useEffect(() => () => clearTimeout(panelTimer.current), []);

  const openAuth = (mode) => {
    setOpen(false);
    onOpenAuth?.(mode);
  };

  const logOut = () => {
    clearAuth();
    window.location.assign("/");
  };

  // Icon above its name, like a university portal's quick links.
  const quickLink = (l, mobile = false) => {
    const active = l.href === current;
    const Icon = NAV_ICONS[l.href];
    return (
      <a
        key={l.label}
        href={l.href}
        aria-current={active ? "page" : undefined}
        className={`group relative isolate flex flex-col items-center rounded-2xl px-3 text-center transition-colors ${focus} ${
          mobile ? "gap-2 py-4" : `w-24 gap-1.5 ${compact ? "py-1.5" : "py-2.5"}`
        }`}
      >
        {active && (
          <motion.span
            layoutId={mobile ? "nav-active-mobile" : "nav-active"}
            className="absolute inset-0 -z-10 rounded-2xl bg-sage-tint"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        <Icon
          className={`text-emerald-deep transition-all duration-300 group-hover:-translate-y-0.5 ${
            compact && !mobile ? "h-8 w-8" : "h-10 w-10"
          }`}
        />
        <span
          className={`text-xs font-bold tracking-wide transition-colors ${
            active ? "text-emerald-deep" : "text-ink/70 group-hover:text-emerald-deep"
          }`}
        >
          {l.label}
        </span>
        <span
          aria-hidden="true"
          className={`h-0.5 rounded-full bg-gold-accent transition-all duration-300 ${
            active ? "w-6" : "w-0 group-hover:w-4"
          }`}
        />
      </a>
    );
  };

  // Login and Sign up open the auth popup over the current page. Same pair as
  // before (quiet Login, solid emerald Sign up), each with its own icon.
  const AUTH_ICONS = { login: LogIn, signup: UserPlus };
  const authLink = (l, i) => {
    const primary = i === authLinks.length - 1;
    const Icon = AUTH_ICONS[l.mode];
    return (
      <a
        key={l.label}
        href={l.href}
        onClick={(e) => {
          if (!onOpenAuth || !plainClick(e)) return;
          e.preventDefault();
          openAuth(l.mode);
        }}
        className={`group inline-flex items-center justify-center gap-2 rounded-full py-2 pl-3.5 pr-4 text-sm font-semibold transition-all duration-200 ${focus} ${
          primary
            ? "bg-emerald-deep text-white shadow-md shadow-emerald-deep/25 ring-1 ring-gold-accent/30 hover:-translate-y-px hover:bg-emerald-rich hover:shadow-lg hover:shadow-emerald-deep/30"
            : "text-emerald-deep ring-1 ring-emerald-deep/15 hover:bg-sage-tint hover:ring-emerald-deep/25"
        }`}
      >
        {Icon && (
          <Icon
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-200 ${
              primary ? "text-gold-accent group-hover:scale-110" : "text-emerald-rich group-hover:translate-x-0.5"
            }`}
          />
        )}
        {l.label}
      </a>
    );
  };

  return (
    <motion.header
      ref={headerRef}
      animate={{ y: tucked ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: EASE }}
      className="sticky top-0 z-40 border-b border-emerald-deep/10 bg-surface/95 shadow-sm shadow-emerald-deep/5 backdrop-blur-md"
    >
      <div className="h-1 bg-emerald-deep" aria-hidden="true" />
      <nav
        className={`mx-auto flex max-w-7xl items-center gap-3 px-4 transition-all duration-300 ${
          compact ? "h-16 lg:h-[4.5rem]" : "h-16 lg:h-24"
        }`}
        aria-label="Main"
      >
        <a href="/" className={`shrink-0 rounded-lg ${focus}`} aria-label="Mudabbir home">
          <BrandLogo className={`transition-all duration-300 ${compact ? "h-12 lg:h-14" : "h-12 lg:h-20"}`} />
        </a>

        {/* Desktop quick links */}
        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {quickLinks.map((l) => (
            // Not positioned, so the panel anchors to the full-width header.
            <div
              key={l.label}
              onMouseEnter={(e) => showPanel(l.href, e.currentTarget)}
              onMouseLeave={hidePanel}
              onFocus={(e) => showPanel(l.href, e.currentTarget)}
              onBlur={hidePanel}
              onKeyDown={(e) => e.key === "Escape" && setPanel(null)}
            >
              {quickLink(l)}
            </div>
          ))}
          <AnimatePresence>
            {panel && (
              // Dims the page under the header so the panel stands apart from
              // whatever is behind it (e.g. the dark hero). Absolute, not fixed:
              // the header is transformed, so fixed would be header-relative anyway.
              <motion.div
                key="nav-scrim"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute inset-x-0 top-full z-40 h-screen bg-ink/40 backdrop-blur-[2px]"
              />
            )}
            {panel && (
              // One shared card; its pt-3 is a hoverable bridge from the link down into it.
              <motion.div
                key="nav-panel"
                initial={{ opacity: 0, y: -8, left: panelPos.left }}
                animate={{ opacity: 1, y: 0, left: panelPos.left }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25, ease: EASE }}
                className="absolute top-full z-50 pt-3"
                onMouseEnter={keepPanel}
                onMouseLeave={hidePanel}
                onFocus={keepPanel}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hidePanel()}
                onKeyDown={(e) => e.key === "Escape" && setPanel(null)}
              >
                <NavMenu link={quickLinks.find((l) => l.href === panel)} caret={panelPos.caret} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {authLinks.length > 0 && (
          <div className="hidden items-center gap-2 border-l border-emerald-deep/10 pl-4 lg:flex">{authLinks.map(authLink)}</div>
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
            className={`ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-deep/15 text-emerald-deep transition hover:bg-sage-tint lg:hidden ${focus}`}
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
            <div className="px-4 py-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{quickLinks.map((l) => quickLink(l, true))}</div>
              {authLinks.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-emerald-deep/10 pt-3">{authLinks.map(authLink)}</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
