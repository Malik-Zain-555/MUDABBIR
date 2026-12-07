export default function SectionHeading({ id, title, badge }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <h2 id={id} className="text-2xl font-bold text-[#0F3D2E]">
        {title}
      </h2>
      {badge && (
        <span className="rounded-full bg-[#E3EFE8] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D2E]">{badge}</span>
      )}
    </div>
  );
}
