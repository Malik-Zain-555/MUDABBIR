// Heading inside a content card: optional lucide icon tile, title and a badge.
export default function SectionHeading({ id, title, badge, icon: Icon }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      {Icon && (
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-emerald-deep">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <h2 id={id} className="text-2xl font-extrabold tracking-tight text-emerald-deep">
        {title}
      </h2>
      {badge && (
        <span className="rounded-full border border-gold-accent/50 bg-gold-accent/15 px-2.5 py-0.5 text-xs font-bold text-emerald-deep">
          {badge}
        </span>
      )}
    </div>
  );
}
