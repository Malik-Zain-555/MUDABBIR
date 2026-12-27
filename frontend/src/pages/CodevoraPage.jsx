import { Bot, Globe, Smartphone } from "lucide-react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import { card, focus, wrap } from "../components/codevora/styles";
import { CODEVORA_PROJECT_PATH, codevora } from "../data/codevoraData";

const SERVICE_ICONS = { web: Globe, mobile: Smartphone, ai: Bot };
const heading = "text-2xl font-semibold sm:text-3xl";
const section = "scroll-mt-20 py-16 sm:py-20";

// The three things Codevora builds, drawn: a website, a phone app and a chat assistant.
function Devices() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[5/4] w-full max-w-md">
      <div className="absolute left-0 top-0 h-[72%] w-[86%] overflow-hidden rounded-2xl bg-[#101a3d]">
        <div className="flex gap-1.5 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
        </div>
        <div className="mx-4 space-y-3">
          <div className="h-3 w-2/5 rounded-full bg-white/70" />
          <div className="h-2 w-3/5 rounded-full bg-white/25" />
          <div className="grid grid-cols-3 gap-3 pt-3">
            <div className="h-20 rounded-lg bg-[#0b7d72]" />
            <div className="h-20 rounded-lg bg-white/10" />
            <div className="h-20 rounded-lg bg-white/10" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 h-[72%] w-[34%] rounded-[1.75rem] border-[6px] border-[#101a3d] bg-white p-3">
        <div className="mx-auto h-1.5 w-1/3 rounded-full bg-[#101a3d]" />
        <div className="mt-4 h-2/5 rounded-xl bg-[#d5efea]" />
        <div className="mt-3 h-2 w-4/5 rounded-full bg-[#101a3d]/20" />
        <div className="mt-2 h-2 w-3/5 rounded-full bg-[#101a3d]/20" />
        <div className="mt-4 h-6 rounded-full bg-[#0b7d72]" />
      </div>
      <div className="absolute bottom-[6%] left-[8%] w-[46%] space-y-2">
        <div className="w-4/5 rounded-2xl rounded-bl-sm border border-[#101a3d]/10 bg-white p-3">
          <div className="h-2 w-4/5 rounded-full bg-[#101a3d]/25" />
          <div className="mt-2 h-2 w-1/2 rounded-full bg-[#101a3d]/25" />
        </div>
        <div className="ml-auto w-3/5 rounded-2xl rounded-br-sm bg-[#0b7d72] p-3">
          <div className="h-2 w-4/5 rounded-full bg-white/70" />
        </div>
      </div>
    </div>
  );
}

export default function CodevoraPage() {
  return (
    <CodevoraLayout title={codevora.name}>
      <section className="bg-[#eef7f5]">
        <div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-20`}>
          <div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
              {codevora.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light leading-8 text-[#101a3d]/75">{codevora.intro}</p>
          </div>
          <Devices />
        </div>
      </section>

      <section id="services" className={section}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.servicesTitle}</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {codevora.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <li key={service.id} className={card}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#101a3d] text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium">{service.title}</h3>
                  <p className="mt-2 font-light leading-7 text-[#101a3d]/75">{service.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[#101a3d] py-16 text-white sm:py-20">
        <div className={wrap}>
          <h2 className={heading}>{codevora.processTitle}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {codevora.process.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#2fb3a4] pt-5">
                <h3 className="text-xl font-medium">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 font-light leading-7 text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="team" className={section}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.teamTitle}</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {codevora.team.map((member) => (
              <li key={member.name} className={`${card} items-center text-center`}>
                <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-full bg-[#d5efea] text-2xl font-semibold text-[#0b7d72]">
                  {member.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <h3 className="mt-4 text-lg font-medium">{member.name}</h3>
                {member.role && <p className="mt-1 text-sm font-light text-[#101a3d]/70">{member.role}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className={`${section} bg-[#eef7f5]`}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.workTitle}</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {codevora.projects.map((project) => (
              <li key={project.id} className={card}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium">{project.name}</h3>
                  <a
                    href={`${CODEVORA_PROJECT_PATH}?projectId=${project.id}`}
                    className={`rounded text-sm font-semibold text-[#0b7d72] underline underline-offset-4 hover:text-[#101a3d] ${focus}`}
                  >
                    {codevora.detailsLabel}
                    <span className="sr-only"> about {project.name}</span>
                  </a>
                </div>
                <p className="mt-3 font-light leading-7 text-[#101a3d]/75">{project.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </CodevoraLayout>
  );
}
