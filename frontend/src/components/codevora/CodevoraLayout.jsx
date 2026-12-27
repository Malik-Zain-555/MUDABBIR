import { useEffect } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CODEVORA_PATH, codevora } from "../../data/codevoraData";
import { focus, wrap } from "./styles";

// Header and footer of the company pages. Standalone: it does not use PageShell
// or the Mudabbir design tokens.

const FONT_URL = "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap";

export default function CodevoraLayout({ title, children }) {
  const { contact, nav } = codevora;

  useEffect(() => {
    document.title = title;
    // The sections don't exist yet when the browser first looks for the #anchor.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#101a3d]" style={{ fontFamily: "Lexend, sans-serif" }}>
      <link rel="stylesheet" href={FONT_URL} precedence="default" />

      <header className="sticky top-0 z-20 border-b-4 border-[#0b7d72] bg-white shadow-md shadow-[#101a3d]/10">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3`}>
          <a href={CODEVORA_PATH} className={`rounded ${focus}`}>
            <img src={codevora.logo} alt={codevora.name} width="152" height="44" className="h-10 w-auto" />
          </a>
          <nav aria-label="Main" className="flex gap-5 text-sm font-medium sm:gap-8">
            {nav.map((item) => (
              <a key={item.id} href={`${CODEVORA_PATH}#${item.id}`} className={`rounded py-1 hover:text-[#0b7d72] ${focus}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer id="contact" className="scroll-mt-24 bg-[#101a3d] text-white">
        <div className={`${wrap} grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]`}>
          <div>
            <p className="text-2xl font-semibold">{codevora.name}</p>
            <p className="mt-3 max-w-sm font-light leading-7 text-white/75">{codevora.intro}</p>
          </div>
          <div>
            <h2 className="font-semibold">{codevora.contactTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm font-light text-white/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {contact.location}
              </li>
              {contact.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
                </li>
              )}
              {contact.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a>
                </li>
              )}
            </ul>
          </div>
          <ul className="space-y-3 text-sm font-light text-white/80">
            {nav
              .filter((item) => item.id !== "contact")
              .map((item) => (
                <li key={item.id}>
                  <a href={`${CODEVORA_PATH}#${item.id}`} className="hover:underline">{item.label}</a>
                </li>
              ))}
            <li>
              <a href="/" className="hover:underline">{codevora.homeLabel}</a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
