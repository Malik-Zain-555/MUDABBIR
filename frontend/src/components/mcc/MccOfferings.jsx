import { mccUi } from "../../data/mccData";
import { formatDate, formatFee } from "./format";
import OfferingStatusPill from "./OfferingStatusPill";

// Full-width box under the four cards: every MCC_OFFERING row for the course.
export default function MccOfferings({ offerings }) {
  return (
    <section aria-labelledby="mcc-offerings" className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <h2 id="mcc-offerings" className="mb-4 text-2xl font-bold text-[#0F3D2E]">
        {mccUi.offeringsTitle}
      </h2>

      {offerings.length === 0 ? (
        <p className="text-[#1B2A23]/70">{mccUi.offeringsEmpty}</p>
      ) : (
        <>
          {/* Table on tablet and up */}
          <table className="hidden w-full text-left text-sm sm:table">
            <thead>
              <tr className="border-b-2 border-[#0F3D2E]/15 text-xs uppercase tracking-wide text-[#1B2A23]/60">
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
                  className={`border-b border-[#0F3D2E]/10 last:border-0 ${o.offeringStatus === "CANCELLED" ? "mcc-offering-cancelled" : ""}`}
                >
                  <td className="mcc-offering-dates py-3 pr-4 font-semibold">{formatDate(o.offerDate)}</td>
                  <td className="mcc-offering-dates py-3 pr-4">{formatDate(o.endDate)}</td>
                  <td className="py-3 pr-4 font-semibold text-[#17513E]">{formatFee(o.regFee)}</td>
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
                className={`rounded-xl border border-[#0F3D2E]/10 bg-[#F5F5F5] p-3 ${o.offeringStatus === "CANCELLED" ? "mcc-offering-cancelled" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="mcc-offering-dates text-sm font-semibold">
                    {formatDate(o.offerDate)} – {formatDate(o.endDate)}
                  </span>
                  <OfferingStatusPill status={o.offeringStatus} />
                </div>
                <p className="mt-1 text-sm font-semibold text-[#17513E]">{formatFee(o.regFee)}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
