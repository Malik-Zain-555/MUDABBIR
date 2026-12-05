import { useState } from "react";
import { navLinks } from "../../data/landingData";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass =
    "rounded px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  const renderLink = (l) =>
    l.type === "soon" ? (
      // Login and Sign up pages come later, so these go nowhere for now.
      <a key={l.label} href="#" onClick={(e) => e.preventDefault()} className={linkClass} title="Coming soon">
        {l.label}
      </a>
    ) : (
      <a key={l.label} href={l.href} className={linkClass}>
        {l.label}
      </a>
    );

  return (
    <header className="bg-[#0F3D2E]">
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3" aria-label="Main">
        {/* Logo box */}
        <a
          href="/"
          className="flex h-10 w-28 items-center justify-center rounded border-2 border-white/70 text-sm font-bold tracking-wide text-white"
          aria-label="Mudabbir home"
        >
          Mudabbir
        </a>

        {/* Menu links (desktop) */}
        <div className="ml-auto hidden items-center gap-1 md:flex">{navLinks.map(renderLink)}</div>

        {/* Round profile / login icon */}
        <button
          type="button"
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/70 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:ml-2"
          aria-label="Profile or login"
          title="Coming soon"
        >
          <UserIcon />
        </button>

        {/* Menu button (mobile) */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="flex flex-col border-t border-white/15 px-4 pb-3 md:hidden">
          {navLinks.map(renderLink)}
        </div>
      )}
    </header>
  );
}
