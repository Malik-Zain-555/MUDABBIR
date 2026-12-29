import { ArrowRight } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";
import { codevora } from "../../data/codevoraData";
import { focus } from "./styles";

// The flowing glass shapes at the foot of each card, one drawing per service.
const SHAPES = {
  web: [
    "M0 130 C60 40 130 30 200 110 S330 150 400 60 L400 220 L0 220Z",
    "M0 170 C90 90 160 90 230 150 S350 180 400 120 L400 220 L0 220Z",
    "M0 200 C80 140 190 150 260 190 S370 200 400 170 L400 220 L0 220Z",
  ],
  mobile: [
    "M0 100 C80 150 150 60 230 70 S340 130 400 80 L400 220 L0 220Z",
    "M0 150 C90 200 170 100 260 120 S360 170 400 140 L400 220 L0 220Z",
    "M0 190 C100 220 180 150 270 165 S370 210 400 190 L400 220 L0 220Z",
  ],
  ai: [
    "M20 220 C20 90 120 30 220 40 S390 130 400 220Z",
    "M80 220 C80 130 150 80 225 88 S340 150 345 220Z",
    "M140 220 C140 170 180 135 228 138 S290 180 292 220Z",
  ],
  db: [
    "M70 70 C70 45 330 45 330 70 L330 220 L70 220Z",
    "M70 125 C70 150 330 150 330 125 L330 220 L70 220Z",
    "M70 175 C70 200 330 200 330 175 L330 220 L70 220Z",
  ],
};

export default function ServiceCards() {
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {codevora.services.map((service) => (
        <RevealOnScroll
          as="li"
          key={service.id}
          className="group relative flex min-h-[30rem] flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#1677e8]/10"
        >
          <div className="p-7">
            <h3 className="min-h-[4rem] text-2xl font-semibold leading-tight">{service.title}</h3>
            <p className="mt-5 min-h-[7rem] leading-7 text-[#14213d]/80">{service.text}</p>
            <a href={`#service-${service.id}`} className={`mt-6 inline-flex items-center gap-2 rounded-sm text-xs font-bold uppercase ${focus}`}>
              {codevora.learnMore}
              <span className="sr-only"> about {service.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <svg
            viewBox="0 0 400 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="mt-auto h-48 w-full origin-bottom transition-transform duration-700 group-hover:scale-y-110"
          >
            <defs>
              <linearGradient id={`cv-glass-${service.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#dcefff" />
                <stop offset=".5" stopColor="#7db8f7" />
                <stop offset="1" stopColor="#1677e8" />
              </linearGradient>
            </defs>
            {SHAPES[service.id].map((shape) => (
              <path key={shape} d={shape} fill={`url(#cv-glass-${service.id})`} fillOpacity=".5" stroke="#ffffff" strokeWidth="2" />
            ))}
          </svg>
        </RevealOnScroll>
      ))}
    </ul>
  );
}
