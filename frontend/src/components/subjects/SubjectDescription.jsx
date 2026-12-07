import { subjectsUi } from "../../data/subjectsData";
import ReadMore from "./ReadMore";
import SectionHeading from "./SectionHeading";

export default function SubjectDescription({ description }) {
  if (!description) return null;
  return (
    <section aria-labelledby="subject-description" className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <SectionHeading id="subject-description" title={subjectsUi.descriptionTitle} badge={subjectsUi.descriptionBadge} />
      <div className="border-l-4 border-[#0F3D2E] pl-4">
        <ReadMore text={description} className="text-base leading-7 text-[#1B2A23]/90" />
      </div>
    </section>
  );
}
