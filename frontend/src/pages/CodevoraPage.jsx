import { ArrowUpRight, Check } from "lucide-react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import Hero from "../components/codevora/Hero";
import Panel from "../components/codevora/Panel";
import ServiceCards from "../components/codevora/ServiceCards";
import TeamCards from "../components/codevora/TeamCards";
import { button, focus, heading, panel } from "../components/codevora/styles";
import { CODEVORA_PROJECT_PATH, codevora } from "../data/codevoraData";

function ProjectCard({ project }) {
  return (
    <li className={`group relative grid overflow-hidden ${panel} transition-colors hover:border-[#1677e8]/50 md:grid-cols-[0.8fr_1.4fr]`}>
      <div className="relative flex min-h-60 items-center justify-center overflow-hidden bg-[#eaf3fe]">
        <span aria-hidden="true" className="absolute h-72 w-72 rounded-full border border-dashed border-[#1677e8]/40 motion-safe:animate-[spin_40s_linear_infinite]" />
        <span className="relative flex h-44 w-44 items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-500 group-hover:scale-105">
          <img src={project.emblem} alt="" className="h-32 w-32 object-contain" />
        </span>
      </div>
      <div className="p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-3xl font-semibold">{project.name}</h3>
          <a
            href={`${CODEVORA_PROJECT_PATH}?projectId=${project.id}`}
            className={`flex items-center gap-1 rounded-sm text-sm font-semibold text-[#1677e8] hover:text-[#14213d] ${focus}`}
          >
            {codevora.detailsLabel}
            <span className="sr-only"> about {project.name}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-1 text-sm text-[#1677e8]">{project.fullName}</p>
        <p className="mt-4 max-w-xl font-light leading-7 text-[#14213d]/75">{project.summary}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#1677e8]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2 text-xs text-[#14213d]/70">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-sm border border-[#d6e6fb] px-3 py-1">{tag}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function CodevoraPage() {
  return (
    <CodevoraLayout title={codevora.name}>
      <Hero />

      <Panel id="services" tone="bg-[#eaf3fe]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={heading}>{codevora.servicesTitle}</h2>
            <p className="mt-3 max-w-2xl font-light text-[#14213d]/70">{codevora.intro}</p>
          </div>
          <a href="#contact" className={button}>{codevora.contactTitle}</a>
        </div>
        <ServiceCards />
      </Panel>

      <Panel id="work">
        <h2 className={heading}>{codevora.workTitle}</h2>
        <ul className="mt-10 space-y-6">
          {codevora.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </Panel>

      <Panel id="team" tone="bg-[#eaf3fe]">
        <h2 className={`mb-10 ${heading}`}>{codevora.teamTitle}</h2>
        <TeamCards />
      </Panel>

      <Panel id="service-details" still>
        <h2 className={heading}>{codevora.serviceDetailsTitle}</h2>
        <div className="mt-10 divide-y divide-[#d6e6fb] border-y border-[#d6e6fb]">
          {codevora.services.map((service) => (
            <article key={service.id} id={`service-${service.id}`} className="grid scroll-mt-24 gap-8 py-10 lg:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 max-w-sm font-light leading-7 text-[#14213d]/70">{service.text}</p>
              </div>
              <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {codevora.serviceDetails[service.id].map((item) => (
                  <div key={item.name}>
                    <dt className="font-semibold text-[#1677e8]">{item.name}</dt>
                    <dd className="mt-1 leading-7 text-[#14213d]/80">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </Panel>
    </CodevoraLayout>
  );
}
