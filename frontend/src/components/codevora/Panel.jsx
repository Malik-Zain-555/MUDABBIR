import { motion } from "framer-motion";
import { EASE } from "../ui/motion";
import { wrap } from "./styles";

// A page section that rises into view. It has no background or edge of its own,
// so the page reads as one. Pass `still` for a section that links jump to, so it
// is not moving as they land.
export default function Panel({ id, still = false, children }) {
  return (
    <motion.section
      id={id}
      initial={still ? false : { opacity: 0, y: 90, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="scroll-mt-16 py-16 sm:py-24"
    >
      <div className={wrap}>{children}</div>
    </motion.section>
  );
}
