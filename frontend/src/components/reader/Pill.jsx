import { motion } from "framer-motion";

// Toggle pill. Pills sharing a layoutGroup slide one highlight between them.
export default function Pill({ active, onClick, disabled, title, layoutGroup, small, children, ...rest }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      title={title}
      className={`relative isolate inline-flex shrink-0 items-center gap-1.5 rounded-full border font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep disabled:cursor-not-allowed disabled:opacity-40 ${
        small ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-sm"
      } ${
        active
          ? `border-emerald-deep text-white ${layoutGroup ? "" : "bg-emerald-deep"}`
          : "border-emerald-deep/15 bg-surface text-emerald-deep hover:bg-sage-tint"
      }`}
      {...rest}
    >
      {active && layoutGroup && (
        <motion.span
          layoutId={layoutGroup}
          className="absolute inset-0 -z-10 rounded-full bg-emerald-deep"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      {children}
    </button>
  );
}
