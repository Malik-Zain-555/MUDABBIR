import { ArrowRight, BookOpen } from "lucide-react";
import { QURAN_PATH, footerUi, navLinks } from "../../data/landingData";
import { ACCOUNT_PATH } from "../../data/authData";
import { getAuth } from "../../data/authApi";
import BrandLogo from "../ui/BrandLogo";
import { CODEVORA_PATH } from "../../data/codevoraData";

const focusLight = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-accent";

// Open the popup in place; middle-click / new tab still follows the real link.
const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

function FooterLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center rounded text-[15px] text-white/75 transition-colors hover:text-white ${focusLight}`}
    >
      <span aria-hidden="true" className="h-px w-0 bg-gold-accent transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
      {children}
    </a>
  );
}

function Column({ title, children }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-gold-accent">{title}</h2>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

export default function Footer({ onOpenAuth }) {
  const user = getAuth()?.user ?? null;
  const authLinks = navLinks.filter((l) => l.type === "auth");

  return (
    <footer className="bg-islamic-pattern relative mt-auto text-white">
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />

      <div className="mx-auto max-w-6xl px-4">
        {/* Call to action */}
        <div className="flex flex-col items-start gap-5 border-b border-white/10 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-2xl font-extrabold tracking-tight">{footerUi.ctaTitle}</p>
            <p className="mt-1 text-white/70">{footerUi.ctaText}</p>
          </div>
          <a
            href={QURAN_PATH}
            className={`group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-accent px-5 py-3 text-sm font-bold text-emerald-deep shadow-lg shadow-black/20 transition-colors hover:bg-white ${focusLight}`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {footerUi.ctaButton}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        {/* Brand and links, all starting from the left */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] lg:gap-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="/" aria-label="Mudabbir home" className={`inline-flex rounded-2xl ${focusLight}`}>
              <BrandLogo plate alt="" className="h-20" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{footerUi.mission}</p>
            <figure className="mt-5 max-w-sm border-l-2 border-gold-accent/60 pl-4">
              <p lang="ar" dir="rtl" className="text-left font-arabic text-2xl !leading-[1.8] text-gold-accent">
                {footerUi.ayah.arabic}
              </p>
              <figcaption className="text-sm text-white/70">
                {footerUi.ayah.english} <span className="whitespace-nowrap text-white/50">({footerUi.ayah.ref})</span>
              </figcaption>
            </figure>
          </div>

          {footerUi.columns.map((col) => (
            <Column key={col.title} title={col.title}>
              {col.links.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </Column>
          ))}

          <Column title={footerUi.accountTitle}>
            {user ? (
              <li>
                <FooterLink href={ACCOUNT_PATH}>{footerUi.myAccount}</FooterLink>
              </li>
            ) : (
              authLinks.map((l) => (
                <li key={l.label}>
                  <FooterLink
                    href={l.href}
                    onClick={(e) => {
                      if (!onOpenAuth || !plainClick(e)) return;
                      e.preventDefault();
                      onOpenAuth(l.mode);
                    }}
                  >
                    {l.label}
                  </FooterLink>
                </li>
              ))
            )}
          </Column>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-5 text-sm text-white">
          <p>
            {footerUi.team}
          </p>
          <a href={CODEVORA_PATH} className={`rounded ${focusLight}`}>
            <img
              src="/brand/trio-ai-solutions-logo.svg"
              alt="Trio AI Solutions"
              width="155"
              height="28"
              className="h-7 w-auto rounded bg-white px-2"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
