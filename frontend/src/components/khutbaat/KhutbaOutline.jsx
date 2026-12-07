import { motion } from "framer-motion";
import { ListOrdered } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import RevealOnScroll from "../ui/RevealOnScroll";
import { EASE } from "../ui/motion";
import { surfaceCard } from "../ui/classes";

const SUBHEADING_KEYS = ["subheading1", "subheading2", "subheading3", "subheading4", "subheading5"];

// The sketch's vertical connected outline: subheading1-5, skipping null ones.
// Each node reveals on scroll and its connector line draws down to the next.
export default function KhutbaOutline({ khutba, subject }) {
  const headings = SUBHEADING_KEYS.map((k) => khutba[k]).filter((h) => h && h.trim());
  const subjectName = subject ? subject.subjectNameEng.replace(/\s*\(.*\)$/, "") : "";

  return (
    <section aria-labelledby="khutba-outline" className={surfaceCard}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 id="khutba-outline" className="flex items-center gap-3 text-2xl font-extrabold text-emerald-deep">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint">
            <ListOrdered className="h-5 w-5" aria-hidden="true" />
          </span>
          {khutbaatUi.outlineTitle(subjectName)}
        </h2>
        <span className="rounded-full bg-sage-tint px-3 py-0.5 text-sm font-semibold text-emerald-rich">
          {khutbaatUi.outlineSectionCount(headings.length)}
        </span>
      </div>

      <ol className="khutbaat-timeline relative">
        {headings.map((h, i) => {
          const last = i === headings.length - 1;
          return (
            <RevealOnScroll as="li" key={i} index={i} y={16} amount={0.5} className="relative flex gap-4 pb-7 last:pb-0">
              {/* connecting line to the next node */}
              {!last && (
                <motion.span
                  aria-hidden="true"
                  data-reveal=""
                  className="absolute bottom-0 left-[19px] top-10 w-0.5 origin-top bg-gradient-to-b from-emerald-deep/40 to-gold-accent/40"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
                />
              )}
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-sm font-bold text-gold-accent shadow-md shadow-emerald-deep/20 ring-4 ring-sage-tint">
                {i + 1}
              </span>
              <p className="pt-2 text-base font-semibold leading-7 text-ink">{h}</p>
            </RevealOnScroll>
          );
        })}
      </ol>
    </section>
  );
}
