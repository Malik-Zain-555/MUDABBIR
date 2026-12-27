import { motion } from "framer-motion";
import { EASE } from "../ui/motion";
import { wrap } from "./styles";

// A page section that rises into view and overlaps the one above it.
export default function Panel({ id, tone = "bg-[#0d1430]", children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 90, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`relative -mt-6 scroll-mt-16 rounded-t-[2rem] border-t border-[#2fd3bf]/30 py-16 shadow-[0_-24px_48px_rgba(0,0,0,0.45)] sm:py-24 ${tone}`}
    >
      <div className={wrap}>{children}</div>
    </motion.section>
  );
}
