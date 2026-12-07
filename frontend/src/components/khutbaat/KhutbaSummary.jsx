import { BadgeCheck } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

export default function KhutbaSummary({ summary, approver }) {
  if (!summary) return null;
  return (
    <RevealOnScroll as="section" aria-labelledby="khutba-summary" className={`${surfaceCard} border-gold-accent/30`}>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 id="khutba-summary" className="text-2xl font-extrabold text-emerald-deep">
          {khutbaatUi.summaryTitle}
        </h2>
        <span className="inline-flex items-center gap-1 rounded-full border border-gold-accent/50 bg-gold-accent/15 px-2.5 py-0.5 text-xs font-bold text-emerald-deep">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {khutbaatUi.summaryBadge(approver?.userName)}
        </span>
      </div>
      <p className="border-l-4 border-gold-accent pl-4 text-base leading-7 text-ink/90">{summary}</p>
    </RevealOnScroll>
  );
}
