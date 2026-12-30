// The hero picture: one set of 36 shapes that rearranges itself for each kind
// of work. Web is a mosaic, mobile a tall column, AI a spiral and databases
// three stacked rings.

import { motion } from "framer-motion";
import { EASE } from "../ui/motion";

const NAVY = "#14213d";
const BLUE = "#1677e8";
const SKY = "#9cc9f5";
const PALE = "#cfe4fc";

const COUNT = 36;

// A shape given by its centre. It is a circle unless a corner radius is passed.
const at = (cx, cy, width, fill, height = width, rx = width / 2) => ({
  x: cx - width / 2,
  y: cy - height / 2,
  width,
  height,
  rx,
  fill,
});

const FORMATIONS = {
  web: (i) => {
    const column = i % 6;
    const row = Math.floor(i / 6);
    const fill = row === 0 ? NAVY : column < 2 ? SKY : (column + row) % 3 === 0 ? BLUE : PALE;
    return at(105 + column * 70, 60 + row * 60, 62, fill, 52, 10);
  },
  mobile: (i) => {
    const column = i % 4;
    const row = Math.floor(i / 4);
    const fill = [PALE, SKY, BLUE, NAVY][Math.floor((row + column) / 3) % 4];
    return at(217 + column * 42, 42 + row * 42, 34, fill);
  },
  ai: (i) => {
    const angle = i * 2.39996; // the golden angle, in radians
    const distance = 32 * Math.sqrt(i + 0.5);
    const fill = [NAVY, BLUE, SKY][i % 3];
    return at(280 + distance * Math.cos(angle), 210 + distance * Math.sin(angle), 12 + i * 0.6, fill);
  },
  db: (i) => {
    const ring = Math.floor(i / 12);
    const angle = ((i % 12) / 12) * Math.PI * 2;
    const front = (Math.sin(angle) + 1) / 2; // nearer shapes are drawn larger
    return at(280 + 170 * Math.cos(angle), 90 + ring * 120 + 30 * Math.sin(angle), 18 + front * 16, [SKY, BLUE, NAVY][ring]);
  },
};

export default function HeroShapes({ formation }) {
  return (
    <svg viewBox="70 18 420 384" aria-hidden="true" className="mx-auto h-72 w-full sm:h-[min(62vh,30rem)]">
      {Array.from({ length: COUNT }, (_, i) => {
        const shape = FORMATIONS[formation](i);
        return (
          <motion.rect
            key={i}
            initial={false}
            animate={shape}
            transition={{ duration: 1, ease: EASE, delay: i * 0.008 }}
          />
        );
      })}
    </svg>
  );
}
