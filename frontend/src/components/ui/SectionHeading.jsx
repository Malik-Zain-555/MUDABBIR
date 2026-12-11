import IslamicStar from "./IslamicStar";

// Centered section heading with a gold star divider (landing and list pages).
export default function SectionHeading({ title, id }) {
  return (
    <div className="mx-auto flex max-w-2xl justify-center gap-2 text-center">
      <div className="mt-4 hidden items-center justify-center gap-3 text-gold-accent sm:flex" aria-hidden="true">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-accent/70" />
        <IslamicStar className="h-4 w-4" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-accent/70" />
      </div>
      <h2 id={id} className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-deep sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 hidden items-center justify-center gap-3 text-gold-accent sm:flex" aria-hidden="true">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-accent/70" />
        <IslamicStar className="h-4 w-4" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-accent/70" />
      </div>
    </div>
  );
}
