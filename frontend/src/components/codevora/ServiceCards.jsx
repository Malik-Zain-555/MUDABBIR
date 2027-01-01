import { ArrowRight } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";
import { CODEVORA_PROJECT_PATH, codevora } from "../../data/codevoraData";
import { focus } from "./styles";

export default function ServiceCards() {
  const project = codevora.projectCard;
  const cards = [
    {
      id: project.projectId,
      title: project.title,
      text: project.text,
      logo: project.logo,
      photo: project.photo,
      href: `${CODEVORA_PROJECT_PATH}?projectId=${project.projectId}`,
    },
    ...codevora.services.map((service) => ({
      ...service,
      photo: codevora.photos[service.id].src,
      href: `#service-${service.id}`,
    })),
  ];

  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => (
        <RevealOnScroll
          as="li"
          key={card.id}
          className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#1677e8]/10"
        >
          <div className="flex flex-1 flex-col p-6">
            <h3 className="flex min-h-[3.5rem] items-center justify-center gap-2 text-center text-xl font-semibold leading-tight">
              {card.logo && <img src={card.logo} alt="" className="h-12 w-12 object-contain" />}
              {card.title}
            </h3>
            <p className="mt-4 flex-1 text-[15px] leading-7 text-[#14213d]/80">{card.text}</p>
            <a href={card.href} className={`mt-5 inline-flex items-center gap-2 self-start rounded-sm text-xs font-bold uppercase ${focus}`}>
              {codevora.learnMore}
              <span className="sr-only"> about {card.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <div className="h-52 overflow-hidden">
            <img src={card.photo} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
        </RevealOnScroll>
      ))}
    </ul>
  );
}
