import ComingSoon from "./ComingSoon";

export default function TrendingPanel({ title, items }) {
  return (
    <section className="flex min-h-[300px] flex-col overflow-hidden rounded-xl border-2 border-[#0F3D2E] bg-white" aria-label={title}>
      <header className="flex items-center justify-between gap-2 bg-[#0F3D2E] px-4 py-3 text-white">
        <h3 className="text-lg font-bold">{title}</h3>
        <ComingSoon />
      </header>
      <ul className="flex-1 divide-y divide-[#0F3D2E]/15">
        {items.map((it) => (
          <li key={it.title} className="flex items-baseline justify-between gap-3 px-4 py-3">
            <span className="font-semibold text-[#1B2A23]">{it.title}</span>
            <span className="shrink-0 text-sm text-[#33453D]">{it.meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
