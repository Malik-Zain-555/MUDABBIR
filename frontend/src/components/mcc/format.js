import { mccUi } from "../../data/mccData";

// Dates come as ISO strings ("2027-01-11" or full timestamps). Format in UTC
// so a plain date never shifts by a day in the viewer's time zone.
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function formatDate(iso) {
  return iso ? dateFormat.format(new Date(iso)) : "";
}

export function formatFee(regFee) {
  return regFee === 0 ? mccUi.free : mccUi.fee(regFee);
}

export function initials(name) {
  return name
    .replace(/^(Dr|Mufti|Ustadh)\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
