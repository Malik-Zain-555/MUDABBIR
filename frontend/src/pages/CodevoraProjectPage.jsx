import { useState } from "react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import Panel from "../components/codevora/Panel";
import TeamCards, { ContactLinks } from "../components/codevora/TeamCards";
import { focus, heading, panel, wrap } from "../components/codevora/styles";
import { CODEVORA_PATH, codevora } from "../data/codevoraData";

// /codevora/project?projectId=mudabbir -> one project
function readProject() {
  const id = new URLSearchParams(window.location.search).get("projectId");
  return codevora.projects.find((project) => project.id === id) ?? null;
}

const button = `inline-block rounded-sm px-6 py-3 text-sm font-semibold ${focus}`;

function List({ title, items }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3 font-light leading-7 text-white/75">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-[#2fd3bf] pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Supervisor({ person }) {
  return (
    <Panel>
      <h2 className={heading}>{codevora.supervisorTitle}</h2>
      <div className={`mt-10 grid gap-8 p-7 sm:p-10 md:grid-cols-[auto_1fr_1.2fr] ${panel}`}>
        <img src={person.photo} alt={person.name} className="h-44 w-44 rounded-full bg-white object-cover" />
        <div>
          <h3 className="text-xl font-semibold">{person.name}</h3>
          <p className="mt-1 text-sm font-medium text-[#2fd3bf]">{person.title}</p>
          <p className="mb-4 mt-3 text-sm font-light leading-6 text-white/60">{person.faculty}</p>
          <ContactLinks phone={person.phone} email={person.email} />
        </div>
        <List title={codevora.contributionsLabel} items={person.work} />
      </div>
    </Panel>
  );
}

export default function CodevoraProjectPage() {
  const [project] = useState(readProject);
  const back = (
    <a href={`${CODEVORA_PATH}#work`} className={`${button} border border-white/30 hover:bg-white/10`}>
      {codevora.backToWork}
    </a>
  );

  if (!project) {
    return (
      <CodevoraLayout title={codevora.name}>
        <div className={`${wrap} py-24`}>
          <h1 className="mb-8 text-2xl font-semibold">{codevora.notFound}</h1>
          {back}
        </div>
      </CodevoraLayout>
    );
  }

  return (
    <CodevoraLayout title={`${project.name} | ${codevora.name}`}>
      <section className="border-b border-white/10 bg-[#111934]">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-4 text-sm font-medium text-[#2fd3bf]">{project.status}</p>
          <p className="mt-4 max-w-2xl text-lg font-light leading-8 text-white/75">{project.about}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.href} className={`${button} bg-[#2fd3bf] text-[#08101f] hover:bg-white`}>
              {project.cta}
            </a>
            {back}
          </div>
        </div>
      </section>

      <div className={`${wrap} grid gap-10 py-16 md:grid-cols-2`}>
        <List title="What works today" items={project.working} />
        <List title="Still in progress" items={project.inProgress} />
      </div>

      <div className={`${wrap} pb-16`}>
        <h2 className="text-xl font-semibold">Built with</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {project.stack.map((tool) => (
            <li key={tool} className="rounded-sm border border-white/15 px-4 py-2 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <Panel tone="bg-[#111934]">
        <h2 className={heading}>{codevora.teamTitle}</h2>
        <TeamCards />
      </Panel>

      {project.supervisor && <Supervisor person={project.supervisor} />}
    </CodevoraLayout>
  );
}
