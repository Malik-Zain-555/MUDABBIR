export default function OurServices({
  title = "Our Services",
  subtitle = "The Quran reader is open now. The rest are being built.",
  children,
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 text-center">
      <h2 className="text-3xl font-bold text-[#0F3D2E] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-2 max-w-xl text-[#33453D]">
          {subtitle}
        </p>
      )}
      {children}
    </section>
  );
}
