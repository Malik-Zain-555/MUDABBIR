import RevealOnScroll from "../ui/RevealOnScroll";
import SectionHeading from "../ui/SectionHeading";

export default function OurServices({
  title = "Our Services",
  subtitle = "The Quran reader is open now. The rest are being built.",
  eyebrow,
  children,
}) {
  return (
    <RevealOnScroll as="section" className="mx-auto max-w-6xl px-4 pt-20">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      {children}
    </RevealOnScroll>
  );
}
