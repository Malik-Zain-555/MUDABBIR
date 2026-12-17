// Dars / Khutbah badge. Same size and style for both, only the soft tint
// differs, so neither looks selected.
const TINTS = {
  Dars: "bg-sage-tint ring-emerald-deep/20",
  Khutbah: "bg-gold-accent/15 ring-gold-accent/50",
};

export default function KindBadge({ kind }) {
  if (!TINTS[kind]) return null;
  return (
    <span
      className={`inline-block w-[4.5rem] shrink-0 rounded-md py-1 text-center text-xs font-bold text-emerald-deep ring-1 ring-inset ${TINTS[kind]}`}
    >
      {kind}
    </span>
  );
}
