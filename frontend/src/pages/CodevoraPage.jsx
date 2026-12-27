import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Bot, Check, Globe, Smartphone } from "lucide-react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import Panel from "../components/codevora/Panel";
import TeamCards from "../components/codevora/TeamCards";
import { button, focus, heading, panel, wrap } from "../components/codevora/styles";
import { fadeUp, heroContainer } from "../components/ui/motion";
import { CODEVORA_PROJECT_PATH, codevora } from "../data/codevoraData";

// Floating tiles for the three services around a turning ring.
function HeroArt() {
  const tiles = [
    { Icon: Globe, place: "left-[4%] top-[8%]", delay: "0s" },
    { Icon: Smartphone, place: "right-[2%] top-[30%]", delay: "-2s" },
    { Icon: Bot, place: "bottom-[6%] left-[22%]", delay: "-4s" },
  ];
  return (
    <motion.div variants={fadeUp} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-sm">
      <svg viewBox="0 0 200 200" className="h-full w-full text-[#2fd3bf] motion-safe:animate-[spin_50s_linear_infinite]" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="92" strokeOpacity=".25" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="66" strokeOpacity=".5" strokeDasharray="90 30" />
        <circle cx="100" cy="100" r="40" strokeOpacity=".3" />
        <circle cx="100" cy="8" r="4" fill="currentColor" />
        <circle cx="100" cy="166" r="3" fill="currentColor" />
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl font-bold text-[#2fd3bf]">{"</>"}</span>
      {tiles.map(({ Icon, place, delay }) => (
        <span
          key={delay}
          style={{ animationDelay: delay }}
          className={`absolute flex h-20 w-20 items-center justify-center rounded-2xl border border-[#2fd3bf]/40 bg-[#111934] shadow-xl shadow-black/40 motion-safe:animate-[cv-float_6s_ease-in-out_infinite] ${place}`}
        >
          <Icon className="h-9 w-9 text-[#2fd3bf]" />
        </span>
      ))}
    </motion.div>
  );
}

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

function ProjectCard({ project }) {
  return (
    <li className={`group relative grid overflow-hidden ${panel} transition-colors hover:border-[#2fd3bf]/60 md:grid-cols-[0.8fr_1.4fr]`}>
      <div className="relative flex min-h-60 items-center justify-center overflow-hidden bg-[#0a0f22]">
        <span aria-hidden="true" className="absolute h-72 w-72 rounded-full border border-dashed border-[#2fd3bf]/40 motion-safe:animate-[spin_40s_linear_infinite]" />
        <span className="relative flex h-44 w-44 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:scale-105">
          <img src={project.emblem} alt="" className="h-32 w-32 object-contain" />
        </span>
      </div>
      <div className="p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-3xl font-semibold">{project.name}</h3>
          <a
            href={`${CODEVORA_PROJECT_PATH}?projectId=${project.id}`}
            className={`flex items-center gap-1 rounded-sm text-sm font-semibold text-[#2fd3bf] hover:text-white ${focus}`}
          >
            {codevora.detailsLabel}
            <span className="sr-only"> about {project.name}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-1 text-sm text-[#2fd3bf]">{project.fullName}</p>
        <p className="mt-4 max-w-xl font-light leading-7 text-white/75">{project.summary}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#2fd3bf]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2 text-xs text-white/70">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-sm border border-white/15 px-3 py-1">{tag}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function CodevoraPage() {
  return (
    <CodevoraLayout title={codevora.name}>
      <motion.section
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className={`${wrap} grid items-center gap-10 pb-20 pt-12 lg:grid-cols-[1.3fr_1fr] lg:pb-28 lg:pt-16`}
      >
        <div>
          <motion.h1 variants={fadeUp} className="max-w-2xl text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            {codevora.heroTitle}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg font-light leading-8 text-white/70">
            {codevora.headline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8">
            <a href="#contact" className={button}>{codevora.heroCta}</a>
          </motion.div>
        </div>
        <HeroArt />
      </motion.section>

      <Panel id="services">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={heading}>{codevora.servicesTitle}</h2>
            <p className="mt-3 max-w-2xl font-light text-white/70">{codevora.intro}</p>
          </div>
          <a href="#contact" className={button}>{codevora.contactTitle}</a>
        </div>
        <ServiceRows />
      </Panel>

      <Panel id="work" tone="bg-[#111934]">
        <h2 className={heading}>{codevora.workTitle}</h2>
        <ul className="mt-10 space-y-6">
          {codevora.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </Panel>

      <Panel id="team">
        <h2 className={heading}>{codevora.teamTitle}</h2>
        <TeamCards />
      </Panel>
    </CodevoraLayout>
  );
}
