import { useState } from "react";
import { ArrowRight, CircleCheck, Printer } from "lucide-react";
import { khutbaKind, khutbaName, khutbaatUi } from "../../data/khutbaatData";
import KindBadge from "./KindBadge";
import FilterPills from "../ui/FilterPills";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { btnOutline, btnPrimary, cardLink, chip, linkCard } from "../ui/classes";
import { cardHover } from "../ui/motion";

const firstLine = (text) => text.split("\n").find((l) => l.trim()) ?? "";

export default function KhutbaList({ items }) {
  const [kind, setKind] = useState(null);
  const shown = kind == null ? items : items.filter((k) => khutbaKind(k.title) === kind);

  return (
    <>
      <PageHero compact title={khutbaatUi.pageTitle} intro={khutbaatUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-8">
          <FilterPills
            options={khutbaatUi.kindFilters}
            value={kind}
            onChange={setKind}
            label={khutbaatUi.kindFilterLabel}
            layoutId="khutba-kind-active"
          />
        </div>
        {shown.length === 0 ? (
          <p className="text-ink/75">{khutbaatUi.emptyList}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {shown.map((k, i) => {
              const name = khutbaName(k.title);
              const href = `/khutbaat?khutbaId=${k.khutbaId}`;
              return (
                <RevealOnScroll as="li" key={k.khutbaId} index={i}>
                  <div className={`${linkCard} ${cardHover}`}>
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="flex items-center justify-between gap-3">
                      <KindBadge kind={khutbaKind(k.title)} />
                      {k.subject && (
                        <span lang="ar" dir="rtl" className="font-arabic text-xl !leading-[1.8] text-emerald-deep">
                          {k.subject.subjectName}
                        </span>
                      )}
                    </div>
                    {k.subject && <span className={`${chip} mt-3 self-start`}>{k.subject.subjectNameEng}</span>}
                    <h2 className="mt-3 text-xl font-bold text-ink">
                      <a href={href} data-card-link="" className={cardLink}>
                        {name}
                      </a>
                    </h2>
                    {/* Not clamped: the text often opens with an ayah, which must not be cut. */}
                    <p className="mt-2 text-[15px] leading-6 text-ink/75">{firstLine(k.khutbaDescription)}</p>
                    <div className="mt-auto pt-5">
                      {k.approver && (
                        <p className="flex items-center gap-2 text-[15px] text-ink/75">
                          <CircleCheck className="h-4 w-4 shrink-0 text-emerald-rich" aria-hidden="true" />
                          <span>
                            {khutbaatUi.approvedBy} <span className="font-semibold text-ink">{k.approver.userName}</span>
                          </span>
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {/* Looks like a button; the click lands on the card's link. */}
                        <span aria-hidden="true" className={btnPrimary}>
                          {khutbaatUi.openKhutba}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                        {/* Opens the reading view, which starts the print dialog. */}
                        <a href={`${href}&print=1`} aria-label={`${khutbaatUi.pdf}: ${name}`} className={`${btnOutline} relative z-10`}>
                          <Printer className="h-4 w-4" aria-hidden="true" />
                          {khutbaatUi.pdf}
                        </a>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
