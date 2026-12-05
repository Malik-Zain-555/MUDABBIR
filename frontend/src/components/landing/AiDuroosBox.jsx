import { aiDuroos } from "../../data/landingData";
import ComingSoon from "./ComingSoon";

export default function AiDuroosBox() {
  return (
    <section className="mx-auto max-w-6xl px-3 pt-8 sm:px-4" aria-label="AI-generated Duroos and Khutbat">
      <div className="overflow-hidden rounded-xl border-2 border-[#0F3D2E] bg-white">
        <header className="flex items-center justify-between gap-2 bg-[#0F3D2E] px-4 py-3 text-white">
          <h3 className="text-lg font-bold">AI-Generated Duroos / Khutbat</h3>
          <ComingSoon />
        </header>
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <ul className="divide-y divide-[#0F3D2E]/15 border-b-2 border-[#0F3D2E]/15 md:border-b-0 md:border-r-2">
            {aiDuroos.map((d) => (
              <li key={d.title} className="px-4 py-3 font-semibold text-[#1B2A23]">
                {d.title}
              </li>
            ))}
          </ul>
          <div className="flex min-h-[180px] items-center justify-center bg-[#F2F4F1] p-6 text-center text-[#33453D]">
            Pick a dars or khutbah on the left to read it here.
          </div>
        </div>
      </div>
    </section>
  );
}
