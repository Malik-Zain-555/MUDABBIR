import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { codevora } from "../../data/codevoraData";
import { focus, wrap } from "./styles";

const arrow = `flex h-11 w-11 items-center justify-center rounded-full border border-[#d6e6fb] bg-white text-[#14213d] transition-colors hover:border-[#1677e8] hover:text-[#1677e8] ${focus}`;

// A row of photos, one for each service, that moves along on its own. It waits
// while the visitor is pointing at it or using it with the keyboard.
export default function PhotoCarousel() {
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const still = useReducedMotion();

  const move = (direction) => {
    const list = track.current;
    const step = list.firstElementChild.offsetWidth + parseFloat(getComputedStyle(list).columnGap);
    const end = list.scrollWidth - list.clientWidth;
    // Past either end it goes round to the other one.
    if (direction > 0 && list.scrollLeft >= end - 2) list.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction < 0 && list.scrollLeft <= 2) list.scrollTo({ left: end, behavior: "smooth" });
    else list.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (still || paused) return;
    const timer = setInterval(() => move(1), 3500);
    return () => clearInterval(timer);
  }, [still, paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={codevora.carouselLabel}
      className={`${wrap} pb-14`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ul ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none]">
        {codevora.services.map((service) => (
          <li key={service.id} className="relative w-[85%] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
            <img src={codevora.photos[service.id].src} alt={codevora.photos[service.id].alt} className="aspect-[16/10] w-full object-cover" />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14213d] to-transparent px-5 pb-4 pt-12 text-lg font-semibold text-white">
              {service.title}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" className={arrow} aria-label={codevora.previousLabel} onClick={() => move(-1)}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" className={arrow} aria-label={codevora.nextLabel} onClick={() => move(1)}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
