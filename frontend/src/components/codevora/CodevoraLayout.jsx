import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import Background from "./Background";
import { CODEVORA_PATH, codevora } from "../../data/codevoraData";
import { ContactLinks } from "./TeamCards";
import TalkButton from "./TalkButton";
import { button, focus, heading, wrap } from "./styles";

// Header and footer of the company pages. Standalone: it does not use PageShell
// or the Mudabbir design tokens.

const FONT_URL = "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap";

export default function CodevoraLayout({ title, children }) {
  const { nav, team } = codevora;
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

      <header className="sticky top-0 z-20 bg-[#f7faff]/95 backdrop-blur">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3`}>
          <a href={CODEVORA_PATH} className={`rounded-sm ${focus}`}>
            <img src={codevora.logo} alt={codevora.name} width="220" height="64" className="-my-3 h-16 w-auto" />
          </a>
          <div className="flex items-center gap-7">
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
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer id="contact" className="scroll-mt-24">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-12`}>
          <h2 className={`${heading} max-w-md`}>{codevora.ctaTitle}</h2>
          <TalkButton />
        </div>

        <div className={`${wrap} grid gap-10 py-12 lg:grid-cols-[2.2fr_1fr]`}>
          <div>
            <p className="text-lg font-semibold text-[#1677e8]">{codevora.contactTitle}</p>
            <ul className="mt-5 grid gap-x-4 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
              {team.map((member) => (
                <li key={member.name}>
                  <p className="mb-3 font-medium">{member.name}</p>
                  <ContactLinks phone={member.phone} email={member.email} />
                </li>
              ))}
            </ul>

            <p className="mt-10 flex items-center gap-2 text-lg font-semibold text-[#1677e8]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {codevora.locationTitle}
            </p>
            <p className="mt-2 text-[#14213d]/80">{codevora.location}</p>
            <a
              href={codevora.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className={`mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-[#1677e8] underline underline-offset-4 ${focus}`}
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              {codevora.directionsLabel}
            </a>
          </div>
          <iframe
            title={codevora.mapTitle}
            src={codevora.mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full rounded-2xl border border-[#d6e6fb]"
          />
        </div>

        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-[#14213d]/60`}>
          <p className="font-semibold">
            <span className="text-[#14213d]">{codevora.name.split(" ")[0]}</span>{" "}
            <span className="text-[#1677e8]">{codevora.name.split(" ")[1]}</span>
          </p>
          <ul className="flex gap-6">
            {links.map((item) => (
              <li key={item.id}>
                <a href={`${CODEVORA_PATH}#${item.id}`} className="hover:text-[#1677e8]">{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
