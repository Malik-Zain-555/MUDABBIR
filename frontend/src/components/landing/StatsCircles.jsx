import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { statsUi } from "../../data/landingData";
import { subjectAyaat, subjects } from "../../data/subjectsData";
import { mccs } from "../../data/mccData";
import { khutbaat } from "../../data/khutbaatData";
import RevealOnScroll from "../ui/RevealOnScroll";
import IslamicStar from "../ui/IslamicStar";

// Real numbers, counted from the same data the pages use.
function buildStats() {
  const t = statsUi.items;
  const courses = mccs.filter((m) => m.mccStatus === "APPROVED").length;
  const rows = [
    { key: "surahs", value: 114, ...t.surahs },
    { key: "subjects", value: subjects.length, ...t.subjects },
    { key: "ayaat", value: subjectAyaat.filter((r) => r.approvedBy != null && r.approvedAt != null).length, ...t.ayaat },
    { key: "courses", value: courses, ...t.courses, label: courses === 1 ? t.courses.label : t.courses.labelPlural },
    { key: "khutbaat", value: khutbaat.filter((k) => k.approvalStatus === "APPROVED").length, ...t.khutbaat },
  ];
  return rows.filter((r) => r.value > 0);
}

const STATS = buildStats();

// Counts up from 0 the first time the band scrolls into view.
function CountUp({ value, start }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!start || !node || reduce) return undefined;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString("en-US");
      },
    });
    return () => controls.stop();
  }, [start, reduce, value]);

  const text = value.toLocaleString("en-US");
  // The visible number starts at 0 and is driven by the animation; screen
  // readers (and reduced motion) get the real value straight away.
  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {reduce ? text : "0"}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}

export default function StatsCircles() {
  const bandRef = useRef(null);
  const inView = useInView(bandRef, { once: true, amount: 0.5 });

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-10" aria-label={statsUi.ariaLabel}>
      <RevealOnScroll className="bg-islamic-pattern relative overflow-hidden rounded-3xl text-white shadow-xl shadow-emerald-deep/20">
        <IslamicStar className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 text-gold-accent/10" strokeWidth={0.5} />
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />
        <ul ref={bandRef} className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s, i) => (
            <li
              key={s.key}
              className={`border-white/10 lg:border-l lg:first:border-l-0 ${
                i === STATS.length - 1 && STATS.length % 2 === 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <a
                href={s.href}
                className="group flex h-full flex-col items-center px-4 py-8 text-center transition-colors duration-300 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-accent sm:py-10"
              >
                <span className="text-5xl font-extrabold leading-none tracking-tight text-white transition-colors duration-300 group-hover:text-gold-accent sm:text-6xl">
                  <CountUp value={s.value} start={inView} />
                </span>
                <span aria-hidden="true" className="mt-4 h-0.5 w-8 rounded-full bg-gold-accent transition-all duration-300 group-hover:w-14" />
                <span className="mt-3 text-base font-bold text-gold-accent">{s.label}</span>
                <span className="mt-1 max-w-[12rem] text-sm leading-snug text-white/70">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </RevealOnScroll>
    </section>
  );
}
