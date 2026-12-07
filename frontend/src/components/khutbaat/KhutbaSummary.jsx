import { khutbaatUi } from "../../data/khutbaatData";

export default function KhutbaSummary({ summary, approver }) {
  if (!summary) return null;
  return (
    <section aria-labelledby="khutba-summary" className="rounded-2xl border-2 border-[#0F3D2E]/15 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 id="khutba-summary" className="text-2xl font-bold text-[#0F3D2E]">
          {khutbaatUi.summaryTitle}
        </h2>
        <span className="rounded-full bg-[#E3EFE8] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D2E]">
          {khutbaatUi.summaryBadge(approver?.userName)}
        </span>
      </div>
      <p className="border-l-4 border-[#0F3D2E] pl-4 text-base leading-7 text-[#1B2A23]/90">{summary}</p>
    </section>
  );
}
