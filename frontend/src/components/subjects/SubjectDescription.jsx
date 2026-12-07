import { AlignLeft } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import ReadMore from "./ReadMore";
import SectionHeading from "./SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

export default function SubjectDescription({ description }) {
  if (!description) return null;
  return (
    <RevealOnScroll as="section" aria-labelledby="subject-description" className={surfaceCard}>
      <SectionHeading
        id="subject-description"
        icon={AlignLeft}
        title={subjectsUi.descriptionTitle}
        badge={subjectsUi.descriptionBadge}
      />
      <div className="border-l-4 border-gold-accent pl-4">
        <ReadMore text={description} className="text-base leading-7 text-ink/90" />
      </div>
    </RevealOnScroll>
  );
}
