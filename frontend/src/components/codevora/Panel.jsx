import { motion } from "framer-motion";
import { EASE } from "../ui/motion";
import { wrap } from "./styles";

// A page section that rises into view and overlaps the one above it. Pass
// `still` for a section that links jump to, so it is not moving as they land,
// and `compact` for one with less space above and below.
export default function Panel({ id, tone = "bg-white", still = false, compact = false, children }) {
  return (
    <motion.section
      id={id}
      initial={still ? false : { opacity: 0, y: 90, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`relative -mt-6 scroll-mt-16 rounded-t-[2rem] shadow-[0_-18px_40px_rgba(22,119,232,0.09)] ${compact ? "py-10 sm:py-14" : "py-16 sm:py-24"} ${tone}`}
    >
      <div className={wrap}>{children}</div>
    </motion.section>
  );
}
