import { ArrowRight } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";
import { codevora } from "../../data/codevoraData";
import { focus } from "./styles";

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
            <a href="#contact" className={`mt-6 inline-flex items-center gap-2 rounded-sm text-xs font-bold uppercase ${focus}`}>
              {codevora.learnMore}
              <span className="sr-only"> about {service.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-auto h-56 overflow-hidden">
            <img
              src={codevora.photos[service.id].src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </RevealOnScroll>
      ))}
    </ul>
  );
}
