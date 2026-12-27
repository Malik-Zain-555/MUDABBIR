import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import { button, focus, heading, panel, wrap } from "../components/codevora/styles";
import { CODEVORA_PROJECT_PATH, codevora } from "../data/codevoraData";

const section = "scroll-mt-20 border-t border-white/10 py-16 sm:py-24";

// Numbered rows: the open one is filled with the accent colour.
function ServiceRows() {
  const [active, setActive] = useState(codevora.services[0].id);
  return (
    <ul className="mt-10 border-t border-white/15">
      {codevora.services.map((service, i) => {
        const open = active === service.id;
        const Arrow = open ? ArrowUpRight : ArrowDownRight;
        return (
          <li key={service.id} className="border-b border-white/15">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(service.id)}
              onMouseEnter={() => setActive(service.id)}
              className={`flex w-full items-center gap-5 px-4 py-6 text-left sm:gap-10 ${open ? "bg-[#2fd3bf] text-[#08101f]" : "hover:bg-white/5"} ${focus}`}
            >
              <span className="text-lg">0{i + 1}</span>
              <span className="flex-1">
                <span className="block text-xl font-medium">{service.title}</span>
                {open && <span className="mt-2 block max-w-xl text-sm leading-6">{service.text}</span>}
              </span>
              <Arrow className="h-6 w-6 shrink-0" aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function CodevoraPage() {
  return (
    <CodevoraLayout title={codevora.name}>
      <section className={`${wrap} py-14 sm:py-20`}>
        <h1 className="max-w-4xl text-4xl font-bold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">{codevora.heroTitle}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col items-start">
            <p className="max-w-xl text-lg font-light leading-8 text-white/70">{codevora.headline}</p>
            <a href="#contact" className={`mt-8 ${button}`}>{codevora.heroCta}</a>
          </div>
          <ul className="border-t border-white/15 text-sm">
            {codevora.heroPoints.map((point) => (
              <li key={point} className="flex items-center justify-between gap-3 border-b border-white/15 py-4">
                {point}
                <ArrowDownRight className="h-4 w-4 shrink-0 text-[#2fd3bf]" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className={section}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className={heading}>{codevora.servicesTitle}</h2>
              <p className="mt-3 font-light text-white/70">{codevora.intro}</p>
            </div>
            <a href="#contact" className={button}>{codevora.contactTitle}</a>
          </div>
          <ServiceRows />
        </div>
      </section>

      <section id="work" className={section}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.workTitle}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {codevora.projects.map((project) => (
              <li key={project.id} className={`${panel} p-6`}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium">{project.name}</h3>
                  <a
                    href={`${CODEVORA_PROJECT_PATH}?projectId=${project.id}`}
                    className={`rounded-sm text-sm font-medium text-[#2fd3bf] underline underline-offset-4 hover:text-white ${focus}`}
                  >
                    {codevora.detailsLabel}
                    <span className="sr-only"> about {project.name}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className={section}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.teamTitle}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {codevora.team.map((member) => (
              <li key={member.name} className={`${panel} flex items-center gap-4 p-6`}>
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#2fd3bf] text-lg font-semibold text-[#08101f]">
                  {member.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <div>
                  <h3 className="font-medium">{member.name}</h3>
                  {member.role && <p className="text-sm font-light text-white/60">{member.role}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </CodevoraLayout>
  );
}
