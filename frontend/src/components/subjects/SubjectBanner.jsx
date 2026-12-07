import { Tag, UserRound } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import PageHero from "../ui/PageHero";
import HeroChip from "../ui/HeroChip";

export default function SubjectBanner({ subject, category, scholar }) {
  return (
    <PageHero
      center
      width="max-w-5xl"
      backHref="/subjects"
      backLabel={subjectsUi.backToList}
      arabic={subject.subjectName}
      title={subject.subjectNameEng}
    >
      {category && <HeroChip icon={Tag}>{category.categoryName}</HeroChip>}
      {scholar && (
        <HeroChip icon={UserRound}>
          {subjectsUi.defineBy} {scholar.userName}
        </HeroChip>
      )}
    </PageHero>
  );
}
