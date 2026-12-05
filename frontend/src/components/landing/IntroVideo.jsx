export default function IntroVideo() {
  return (
    <section className="mx-auto max-w-4xl px-4 pt-10" aria-label="Introductory video">
      {/* Placeholder until the real video exists. Swap this block for a <video> or <iframe>. */}
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#0F3D2E]/40 bg-white text-[#0F3D2E]">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F3D2E] text-white">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <p className="text-base font-semibold">Introductory video</p>
        <p className="text-sm text-[#0F3D2E]/70">Coming soon</p>
      </div>
    </section>
  );
}
