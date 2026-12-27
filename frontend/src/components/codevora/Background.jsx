// Moving backdrop for the company pages: a drifting grid and two slow glows.
// The animations stop for people who ask their device for reduced motion.

const CSS = `
@keyframes cv-grid { to { background-position: 56px 56px; } }
@keyframes cv-glow { 50% { transform: translate(12vw, 10vh) scale(1.2); } }
@keyframes cv-float { 50% { transform: translateY(-14px); } }
`;

const GRID = {
  backgroundImage:
    "linear-gradient(rgba(47,211,191,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(47,211,191,.07) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
};

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <style>{CSS}</style>
      <div className="absolute inset-0 motion-safe:animate-[cv-grid_9s_linear_infinite]" style={GRID} />
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#0b7d72]/35 blur-3xl motion-safe:animate-[cv-glow_16s_ease-in-out_infinite]" />
      <div className="absolute -bottom-52 -right-40 h-[38rem] w-[38rem] rounded-full bg-[#2b4bb8]/30 blur-3xl motion-safe:animate-[cv-glow_22s_ease-in-out_infinite_reverse]" />
    </div>
  );
}
