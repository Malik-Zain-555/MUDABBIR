import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import { stats } from "../../data/landingData";
import RevealOnScroll from "../ui/RevealOnScroll";

const ICONS = [BookOpen, Users, GraduationCap];

// Counts from 0 to value the first time it scrolls into view.
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return undefined;
    if (reduce) {
      node.textContent = value.toLocaleString("en-US");
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString("en-US");
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString("en-US")}
    </span>
  );
}

export default function StatsCircles() {
  return (
    <section className="mx-auto grid max-w-5xl gap-5 px-4 pb-20 pt-10 sm:grid-cols-3" aria-label="Mudabbir in numbers">
      {stats.map((s, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <RevealOnScroll
            key={s.label}
            index={i}
            className="group relative overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-tint text-emerald-deep ring-4 ring-gold-accent/30 transition-all duration-300 group-hover:bg-emerald-deep group-hover:text-gold-accent">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-4 text-4xl font-extrabold text-emerald-deep sm:text-5xl">
              <CountUp value={s.value} />
            </p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-ink/60">{s.label}</p>
          </RevealOnScroll>
        );
      })}
    </section>
  );
}
