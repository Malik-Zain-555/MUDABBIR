export default function ComingSoon({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gold-accent px-2.5 py-0.5 text-xs font-bold text-emerald-deep shadow-sm ${className}`}
    >
      Coming soon
    </span>
  );
}
