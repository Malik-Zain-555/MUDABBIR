// Small translucent chip for PageHero meta rows.
export default function HeroChip({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm">
      {Icon && <Icon className="h-3.5 w-3.5 text-gold-accent" aria-hidden="true" />}
      {children}
    </span>
  );
}
