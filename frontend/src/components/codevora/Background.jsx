// Moving backdrop for the company pages: two slow light-blue glows.
// The animations stop for people who ask their device for reduced motion.

const CSS = `
@keyframes cv-glow { 50% { transform: translate(12vw, 10vh) scale(1.2); } }
@keyframes cv-float { 50% { transform: translateY(-16px); } }
`;

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <style>{CSS}</style>
      <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#cfe4fc]/60 blur-3xl motion-safe:animate-[cv-glow_16s_ease-in-out_infinite]" />
      <div className="absolute -bottom-52 -left-40 h-[38rem] w-[38rem] rounded-full bg-[#dcebfd]/70 blur-3xl motion-safe:animate-[cv-glow_22s_ease-in-out_infinite_reverse]" />
    </div>
  );
}
