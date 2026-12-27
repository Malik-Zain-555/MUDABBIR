import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Background from "./Background";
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
    <MotionConfig reducedMotion="user">
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-[#f7faff] text-[#14213d]" style={{ fontFamily: "Lexend, sans-serif" }}>
      <link rel="stylesheet" href={FONT_URL} precedence="default" />
      <Background />

      <header className="sticky top-0 z-20 border-b border-[#e3eefc] bg-white/95 backdrop-blur">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3`}>
          <a href={CODEVORA_PATH} className={`rounded-sm ${focus}`}>
            <img src={codevora.logo} alt={codevora.name} width="220" height="64" className="-my-3 h-16 w-auto" />
          </a>
          <nav aria-label="Main" className="flex gap-4 text-sm text-[#14213d]/80 sm:gap-7">
            {links.map((item) => (
              <a key={item.id} href={`${CODEVORA_PATH}#${item.id}`} className={`rounded-sm py-1 hover:text-[#1677e8] ${focus}`}>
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

      <footer id="contact" className="scroll-mt-24 border-t border-[#d6e6fb] bg-[#eaf3fe]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 border-b border-[#d6e6fb] py-12`}>
          <h2 className={`${heading} max-w-md`}>{codevora.ctaTitle}</h2>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className={button}>{codevora.talkCta}</a>
          )}
        </div>
        <div className={`${wrap} grid gap-10 py-10 text-sm font-light text-[#14213d]/70 sm:grid-cols-3`}>
          <ul className="space-y-3">
            {links.map((item) => (
              <li key={item.id}>
                <a href={`${CODEVORA_PATH}#${item.id}`} className="hover:text-[#1677e8]">{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            {(contact.email || contact.phone) && <p className="font-medium text-[#1677e8]">{codevora.contactTitle}</p>}
            {contact.email && <p>{contact.email}</p>}
            {contact.phone && <p>{contact.phone}</p>}
          </div>
          <div className="space-y-3">
            <p className="font-medium text-[#1677e8]">Headquarters</p>
            <p>{contact.location}</p>
          </div>
        </div>
        <p className={`${wrap} border-t border-[#d6e6fb] py-5 text-sm font-light text-[#14213d]/55`}>{codevora.name}</p>
      </footer>
    </div>
    </MotionConfig>
  );
}
