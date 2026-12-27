import { useEffect } from "react";
import { CODEVORA_PATH, codevora } from "../../data/codevoraData";
import { button, focus, heading, wrap } from "./styles";

// Header and footer of the company pages. Standalone: it does not use PageShell
// or the Mudabbir design tokens.

const FONT_URL = "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap";

export default function CodevoraLayout({ title, children }) {
  const { contact, nav } = codevora;
  const links = nav.filter((item) => item.id !== "contact");

  useEffect(() => {
    document.title = title;
    // The sections don't exist yet when the browser first looks for the #anchor.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0f22] text-white" style={{ fontFamily: "Lexend, sans-serif" }}>
      <link rel="stylesheet" href={FONT_URL} precedence="default" />

      <header className="sticky top-0 z-20 border-b border-white/15 bg-[#111934]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3`}>
          <a href={CODEVORA_PATH} className={`rounded-sm ${focus}`}>
            <img src={codevora.logo} alt={codevora.name} width="152" height="44" className="h-10 w-auto" />
          </a>
          <nav aria-label="Main" className="flex gap-4 text-sm text-white/80 sm:gap-7">
            {links.map((item) => (
              <a key={item.id} href={`${CODEVORA_PATH}#${item.id}`} className={`rounded-sm py-1 hover:text-[#2fd3bf] ${focus}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <a href={`${CODEVORA_PATH}#contact`} className={`${button} !px-4 !py-2`}>
              {codevora.contactTitle}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer id="contact" className="scroll-mt-24 border-t border-white/15">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 border-b border-white/10 py-12`}>
          <h2 className={`${heading} max-w-md`}>{codevora.ctaTitle}</h2>
          {/* Becomes an email link once an address is filled in. */}
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className={button}>{codevora.talkCta}</a>
          ) : (
            <span className="rounded-sm border border-dashed border-white/40 px-6 py-3 text-sm text-white/60">[Contact email]</span>
          )}
        </div>
        <div className={`${wrap} grid gap-10 py-10 text-sm font-light text-white/70 sm:grid-cols-2 md:grid-cols-4`}>
          <ul className="space-y-3">
            {links.map((item) => (
              <li key={item.id}>
                <a href={`${CODEVORA_PATH}#${item.id}`} className="hover:text-white">{item.label}</a>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            <li><a href="/" className="hover:text-white">{codevora.homeLabel}</a></li>
          </ul>
          <div className="space-y-3">
            <p className="font-medium text-[#2fd3bf]">{codevora.contactTitle}</p>
            <p>{contact.email || "[Email]"}</p>
            <p>{contact.phone || "[Phone]"}</p>
          </div>
          <div className="space-y-3">
            <p className="font-medium text-[#2fd3bf]">Headquarters</p>
            <p>{contact.location}</p>
          </div>
        </div>
        <p className={`${wrap} border-t border-white/10 py-5 text-sm font-light text-white/50`}>{codevora.name}</p>
      </footer>
    </div>
  );
}
