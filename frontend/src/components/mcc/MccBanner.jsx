import { CalendarDays, Clock, Layers, UserRound } from "lucide-react";
import { mccUi } from "../../data/mccData";
import PageHero from "../ui/PageHero";
import HeroChip from "../ui/HeroChip";

export default function MccBanner({ mcc, scholar }) {
  return (
    <PageHero
      backHref="/mcc"
      backLabel={mccUi.backToList}
      eyebrow={mccUi.bannerLabel}
      title={mcc.title}
      intro={mcc.description}
    >
      <HeroChip icon={CalendarDays}>{mccUi.weeks(mcc.duration)}</HeroChip>
      <HeroChip icon={Clock}>{mccUi.creditHours(mcc.creditHours)}</HeroChip>
      <HeroChip icon={Layers}>{mccUi.units(mcc.totalUnits)}</HeroChip>
      {scholar && (
        <HeroChip icon={UserRound}>
          {mccUi.taughtBy} {scholar.userName}
        </HeroChip>
      )}
    </PageHero>
  );
}
