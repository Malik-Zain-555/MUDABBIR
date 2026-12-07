import ComingSoon from "./ComingSoon";

export default function TrendingPanel({ title, items }) {
  return (
    <section className="flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-sm" aria-label={title}>
      <header className="bg-islamic-pattern flex items-center justify-between gap-2 px-5 py-4 text-white">
        <h3 className="text-lg font-bold">{title}</h3>
        <ComingSoon />
      </header>
      <ul className="flex-1 divide-y divide-emerald-deep/10">
        {items.map((it) => (
          <li key={it.title} className="flex items-baseline justify-between gap-3 px-5 py-3 transition-colors hover:bg-sage-tint/60">
            <span className="font-semibold text-ink">{it.title}</span>
            <span className="shrink-0 text-sm text-ink/65">{it.meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
