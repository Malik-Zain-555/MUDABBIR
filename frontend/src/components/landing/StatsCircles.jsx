import { stats } from "../../data/landingData";

export default function StatsCircles() {
  return (
    <section className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-6 px-4 py-12 sm:gap-10" aria-label="Mudabbir in numbers">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-[#0F3D2E] bg-white text-[#0F3D2E] sm:h-44 sm:w-44"
        >
          <span className="text-3xl font-bold sm:text-4xl">{s.value.toLocaleString("en-US")}</span>
          <span className="mt-1 px-3 text-center text-sm font-semibold sm:text-base">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
