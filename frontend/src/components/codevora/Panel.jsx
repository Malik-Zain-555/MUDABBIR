import { motion } from "framer-motion";
import { EASE } from "../ui/motion";
import { wrap } from "./styles";

// A page section that rises into view and overlaps the one above it.
export default function Panel({ id, tone = "bg-white", children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 90, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`relative -mt-6 scroll-mt-16 rounded-t-[2rem] py-16 shadow-[0_-18px_40px_rgba(22,119,232,0.09)] sm:py-24 ${tone}`}
    >
      <div className={wrap}>{children}</div>
    </motion.section>
  );
}
