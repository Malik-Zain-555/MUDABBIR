import { BookOpenCheck, ClipboardList, IdCard, Target } from "lucide-react";
import { mccUi } from "../../data/mccData";
import { formatDate } from "./format";
import MccCloList from "./MccCloList";
import MccUnits from "./MccUnits";
import RevealOnScroll from "../ui/RevealOnScroll";

function Card({ id, title, hint, icon: Icon, index, children, scroll = false }) {
  return (
    <RevealOnScroll
      as="article"
      index={index}
      aria-labelledby={id}
      className="flex flex-col rounded-3xl border border-emerald-deep/10 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex items-center gap-3 border-b border-emerald-deep/10 pb-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-tint text-emerald-deep">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 id={id} className="text-lg font-bold text-emerald-deep">
          {title}
          {hint && <span className="ml-2 text-xs font-semibold text-ink/55">{hint}</span>}
        </h3>
      </div>
      <div className={`mt-4 ${scroll ? "scroll-thin pr-1 xl:max-h-[30rem] xl:overflow-y-auto" : ""}`}>{children}</div>
    </RevealOnScroll>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-emerald-deep/10 py-2 text-sm last:border-0">
      <dt className="text-ink/65">{label}</dt>
      <dd className="text-right font-semibold text-ink">{value}</dd>
    </div>
  );
}

// The sketch's four cards: Course Profile / CLOs / Pre-Requisites / What you'll learn.
// Side by side on wide screens, two per row on tablets, stacked on phones.
export default function MccInfoCards({ mcc, scholar, units }) {
  return (
    <section aria-labelledby="mcc-about">
      <h2 id="mcc-about" className="sr-only">
        {mccUi.cardsTitle}
      </h2>
      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
        <Card id="mcc-profile" index={0} icon={IdCard} title={mccUi.profileTitle}>
          <dl>
            <ProfileRow label={mccUi.profileDuration} value={mccUi.weeks(mcc.duration)} />
            <ProfileRow label={mccUi.profileCredits} value={mcc.creditHours} />
            <ProfileRow label={mccUi.profileUnits} value={mcc.totalUnits} />
            {scholar && (
              <ProfileRow
                label={mccUi.profileScholar}
                value={
                  <>
                    {scholar.userName}
                    {scholar.highestQualification && (
                      <span className="block text-xs font-normal text-ink/65">{scholar.highestQualification}</span>
                    )}
                  </>
                }
              />
            )}
            <ProfileRow label={mccUi.profilePublished} value={formatDate(mcc.createdAt)} />
          </dl>
        </Card>

        <Card id="mcc-clos" index={1} icon={Target} title={mccUi.closTitle} hint={mccUi.closHint} scroll>
          <MccCloList units={units} />
        </Card>

        <Card id="mcc-prereq" index={2} icon={ClipboardList} title={mccUi.prereqTitle}>
          <p className="text-sm leading-6 text-ink">{mcc.preRequisites || mccUi.prereqNone}</p>
        </Card>

        <Card id="mcc-learn" index={3} icon={BookOpenCheck} title={mccUi.learnTitle}>
          <MccUnits units={units} />
        </Card>
      </div>
    </section>
  );
}
