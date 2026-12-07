import { Play } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function IntroVideo() {
  return (
    <RevealOnScroll as="section" className="mx-auto max-w-5xl px-4 pt-16" aria-label="Introductory video">
      {/* Placeholder until the real video exists. Swap this block for a <video> or <iframe>. */}
      <div className="bg-islamic-pattern group relative flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl text-white shadow-2xl shadow-emerald-deep/20">
        <span className="relative flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-gold-accent/30 motion-reduce:animate-none" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gold-accent text-emerald-deep shadow-xl transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-2 text-lg font-bold">Introductory video</p>
        <p className="text-sm text-white/70">Coming soon</p>
      </div>
    </RevealOnScroll>
  );
}
