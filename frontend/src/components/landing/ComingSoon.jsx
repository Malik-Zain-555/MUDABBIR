export default function ComingSoon({ className = "" }) {
  return (
    <span
      className={`inline-block rounded-full bg-[#E3EFE8] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D2E] ${className}`}
    >
      Coming soon
    </span>
  );
}
