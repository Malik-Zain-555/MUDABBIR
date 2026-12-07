import { mccUi } from "../../data/mccData";

const STYLES = {
  OPEN: "bg-emerald-deep text-white",
  SCHEDULED: "bg-sage-tint text-emerald-deep",
  CLOSED: "bg-gray-200 text-gray-700",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function OfferingStatusPill({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${STYLES[status] ?? STYLES.CLOSED}`}>
      {status === "OPEN" && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-accent opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-accent" />
        </span>
      )}
      {mccUi.offeringStatusLabels[status] ?? status}
    </span>
  );
}
