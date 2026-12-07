import { motion } from "framer-motion";
import { EASE } from "./motion";

const TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
};

// Fades and slides its children in the first time they scroll into view.
//   <RevealOnScroll>...</RevealOnScroll>
//   <RevealOnScroll as="li" index={i}>...</RevealOnScroll>   // staggered grid item
// Props: as (div|section|article|li|ul|ol), delay (s), index (adds index * 0.06 s),
// y (start offset in px), amount (share visible before it plays), className.
// Reduced motion is handled by <MotionConfig reducedMotion="user"> in PageShell.
export default function RevealOnScroll({
  as = "div",
  children,
  className,
  delay = 0,
  index = 0,
  y = 24,
  amount = 0.15,
  ...rest
}) {
  const Tag = TAGS[as] ?? TAGS.div;
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, ease: EASE, delay: delay + Math.min(index, 8) * 0.06 }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
