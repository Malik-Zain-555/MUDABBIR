// 8-point star (khatam): two overlapping squares. Decorative only.
export default function IslamicStar({ className = "h-5 w-5", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" />
      <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}
