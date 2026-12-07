import { marqueeText } from "../../data/landingData";
import IslamicStar from "../ui/IslamicStar";

export default function MarqueeStrip() {
  // Two identical groups so the loop has no gap (track moves -50%).
  const group = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((k) => (
        <span key={k} className="flex items-center gap-8 whitespace-nowrap px-4 text-sm font-semibold text-emerald-deep">
          {marqueeText}
          <IslamicStar className="h-4 w-4 text-gold-accent" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="group overflow-hidden border-y border-emerald-deep/10 bg-sage-tint py-3" role="marquee" aria-label={marqueeText}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
