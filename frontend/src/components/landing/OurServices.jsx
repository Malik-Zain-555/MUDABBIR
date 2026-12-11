import RevealOnScroll from "../ui/RevealOnScroll";
import SectionHeading from "../ui/SectionHeading";

export default function OurServices({
  title = "Our Services",
}) {
  return (
    <RevealOnScroll as="section" className="mx-auto max-w-6xl px-4 pt-20">
      <SectionHeading title={title} />
    </RevealOnScroll>
  );
}
