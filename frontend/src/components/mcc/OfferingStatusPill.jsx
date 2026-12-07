import { mccUi } from "../../data/mccData";

const STYLES = {
  OPEN: "bg-[#0F3D2E] text-white",
  SCHEDULED: "bg-[#E3EFE8] text-[#0F3D2E]",
  CLOSED: "bg-gray-200 text-gray-700",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function OfferingStatusPill({ status }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${STYLES[status] ?? STYLES.CLOSED}`}>
      {mccUi.offeringStatusLabels[status] ?? status}
    </span>
  );
}
