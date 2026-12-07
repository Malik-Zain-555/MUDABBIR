import { CalendarDays } from "lucide-react";
import { mccUi } from "../../data/mccData";
import { formatDate, formatFee } from "./format";
import OfferingStatusPill from "./OfferingStatusPill";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

// Cancelled offerings are greyed out with struck-through dates.
const cancelled = (o) => o.offeringStatus === "CANCELLED";
const dates = (o) => (cancelled(o) ? "line-through" : "");

// Full-width box under the four cards: every MCC_OFFERING row for the course.
export default function MccOfferings({ offerings }) {
  return (
    <RevealOnScroll as="section" aria-labelledby="mcc-offerings" className={surfaceCard}>
      <h2 id="mcc-offerings" className="mb-5 flex items-center gap-3 text-2xl font-extrabold text-emerald-deep">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </span>
        {mccUi.offeringsTitle}
      </h2>

      {offerings.length === 0 ? (
        <p className="text-ink/70">{mccUi.offeringsEmpty}</p>
      ) : (
        <>
          {/* Table on tablet and up */}
          <table className="hidden w-full text-left text-sm sm:table">
            <thead>
              <tr className="border-b border-emerald-deep/15 text-xs uppercase tracking-wide text-ink/55">
                <th scope="col" className="py-2 pr-4 font-semibold">{mccUi.offeringStart}</th>
                <th scope="col" className="py-2 pr-4 font-semibold">{mccUi.offeringEnd}</th>
                <th scope="col" className="py-2 pr-4 font-semibold">{mccUi.offeringFee}</th>
                <th scope="col" className="py-2 font-semibold">{mccUi.offeringStatus}</th>
              </tr>
            </thead>
            <tbody>
              {offerings.map((o) => (
                <tr
                  key={o.offerDate}
                  className={`border-b border-emerald-deep/10 transition-colors last:border-0 hover:bg-sage-tint/50 ${cancelled(o) ? "opacity-55" : ""}`}
                >
                  <td className={`py-3 pr-4 font-semibold ${dates(o)}`}>{formatDate(o.offerDate)}</td>
                  <td className={`py-3 pr-4 ${dates(o)}`}>{formatDate(o.endDate)}</td>
                  <td className="py-3 pr-4 font-semibold text-emerald-rich">{formatFee(o.regFee)}</td>
                  <td className="py-3">
                    <OfferingStatusPill status={o.offeringStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Stacked rows on phones */}
          <ul className="space-y-3 sm:hidden">
            {offerings.map((o) => (
              <li
                key={o.offerDate}
                className={`rounded-2xl border border-emerald-deep/10 bg-alabaster p-3 ${cancelled(o) ? "opacity-55" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-sm font-semibold ${dates(o)}`}>
                    {formatDate(o.offerDate)} – {formatDate(o.endDate)}
                  </span>
                  <OfferingStatusPill status={o.offeringStatus} />
                </div>
                <p className="mt-1 text-sm font-semibold text-emerald-rich">{formatFee(o.regFee)}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </RevealOnScroll>
  );
}
