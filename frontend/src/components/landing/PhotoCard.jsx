import { ArrowRight } from "lucide-react";
import { services } from "../../data/landingData";
import RevealOnScroll from "../ui/RevealOnScroll";

// Photo-led landing card: a photo, the section's Arabic name, a title, one line
// and the way in. `card.photo` points at a photo in `services` (slide id +
// frame index) so its credit travels with it. `wide` lays the text on the left
// over a sideways fade, for a single full-width card.

const photoOf = ({ slide, index }) => services.find((s) => s.id === slide)?.photos?.frames?.[index] ?? null;

export default function PhotoCard({ card, index = 0, wide = false }) {
  const photo = card.photo && photoOf(card.photo);
  return (
    <RevealOnScroll index={index}>
      <a
        href={card.href}
        className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-emerald-deep p-7 text-white shadow-lg shadow-emerald-deep/15 ring-1 ring-emerald-deep/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-deep/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-deep sm:p-8 ${
          wide ? "h-[340px] sm:h-[320px] sm:p-10" : "h-[340px] sm:h-[380px]"
        }`}
      >
        {photo && (
          <img
            src={photo.src}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${wide ? "sm:left-1/3 sm:w-2/3" : ""}`}
          />
        )}
        {/* Emerald fade so the text stays readable over any photo */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 bg-gradient-to-t from-emerald-deep via-emerald-deep/70 to-emerald-deep/5 ${
            wide ? "sm:bg-gradient-to-r sm:from-emerald-deep sm:from-35% sm:via-emerald-deep/80 sm:via-50% sm:to-emerald-deep/10" : ""
          }`}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-gold-accent/30 transition-colors duration-300 group-hover:border-gold-accent/60" />

        <div className={wide ? "sm:max-w-md" : ""}>
          <p lang="ar" dir="rtl" className={`font-arabic text-4xl !leading-[1.5] text-gold-accent ${wide ? "sm:text-left" : ""}`}>
            {card.arabic}
          </p>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{card.title}</h3>
          <p className="mt-2 text-white/80">{card.intro}</p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-accent px-5 py-2.5 text-sm font-bold text-emerald-deep transition-colors group-hover:bg-white">
            {card.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
        {photo?.credit && <span className="absolute right-6 top-5 text-[10px] text-white/60">Photo: {photo.credit}</span>}
      </a>
    </RevealOnScroll>
  );
}
