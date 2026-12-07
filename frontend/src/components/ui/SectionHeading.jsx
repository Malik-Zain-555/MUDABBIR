import IslamicStar from "./IslamicStar";

// Centered section heading with a gold star divider (landing and list pages).
export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-rich">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-deep sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 flex items-center justify-center gap-3 text-gold-accent" aria-hidden="true">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-accent/70" />
        <IslamicStar className="h-4 w-4" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-accent/70" />
      </div>
      {subtitle && <p className="mt-4 text-base text-ink/70">{subtitle}</p>}
    </div>
  );
}
