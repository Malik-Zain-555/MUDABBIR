import { marqueeText } from "../../data/landingData";

export default function MarqueeStrip() {
  // Two identical groups so the loop has no gap (track moves -50%).
  const group = (hidden) => (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((k) => (
        <span key={k} className="whitespace-nowrap px-8 text-sm font-semibold text-[#0F3D2E]">
          {marqueeText}
        </span>
      ))}
    </div>
  );

  return (
    <div className="mudabbir-marquee overflow-hidden border-y border-[#0F3D2E]/20 bg-[#E3EFE8] py-2" role="marquee" aria-label={marqueeText}>
      <div className="mudabbir-marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
