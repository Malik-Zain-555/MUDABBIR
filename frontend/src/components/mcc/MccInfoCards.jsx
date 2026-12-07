import { mccUi } from "../../data/mccData";
import { formatDate } from "./format";
import MccCloList from "./MccCloList";
import MccUnits from "./MccUnits";

function Card({ id, title, hint, children, scroll = false }) {
  return (
    <article aria-labelledby={id} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
      <h3 id={id} className="border-b-2 border-[#0F3D2E] pb-2 text-lg font-bold text-[#0F3D2E]">
        {title}
        {hint && <span className="ml-2 text-xs font-semibold text-[#1B2A23]/55">{hint}</span>}
      </h3>
      <div className={`mt-4 ${scroll ? "mcc-card-scroll pr-1" : ""}`}>{children}</div>
    </article>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[#0F3D2E]/10 py-2 text-sm last:border-0">
      <dt className="text-[#1B2A23]/65">{label}</dt>
      <dd className="text-right font-semibold text-[#1B2A23]">{value}</dd>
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
        <Card id="mcc-profile" title={mccUi.profileTitle}>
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
                      <span className="block text-xs font-normal text-[#1B2A23]/65">{scholar.highestQualification}</span>
                    )}
                  </>
                }
              />
            )}
            <ProfileRow label={mccUi.profilePublished} value={formatDate(mcc.createdAt)} />
          </dl>
        </Card>

        <Card id="mcc-clos" title={mccUi.closTitle} hint={mccUi.closHint} scroll>
          <MccCloList units={units} />
        </Card>

        <Card id="mcc-prereq" title={mccUi.prereqTitle}>
          <p className="text-sm leading-6 text-[#1B2A23]">{mcc.preRequisites || mccUi.prereqNone}</p>
        </Card>

        <Card id="mcc-learn" title={mccUi.learnTitle}>
          <MccUnits units={units} />
        </Card>
      </div>
    </section>
  );
}
