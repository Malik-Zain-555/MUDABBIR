import { navLinks } from "../../data/landingData";
import IslamicStar from "../ui/IslamicStar";

export default function Footer() {
  const pages = navLinks.filter((l) => l.type === "link");
  return (
    <footer className="bg-islamic-pattern text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <a href="/" className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-gold-accent">
              <IslamicStar className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold">Mudabbir</span>
          </a>
          <p className="mt-3 text-sm leading-6 text-white/70">Subject Specific Study of Quran al-Hakeem.</p>
          <p lang="ar" dir="rtl" className="mt-2 text-left font-arabic text-xl text-gold-accent/90">
            أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
          {pages.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded text-white/75 transition hover:text-gold-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent" />
      </div>
      <p className="px-4 py-5 text-center text-sm font-semibold text-white/80">Mudabbir Team · {new Date().getFullYear()}</p>
    </footer>
  );
}
