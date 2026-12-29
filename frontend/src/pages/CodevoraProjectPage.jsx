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
      <ul className="mt-4 space-y-3 font-light leading-7 text-[#14213d]/75">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-[#1677e8] pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// One card for everyone behind the project: the supervisor, then the team.
function Profiles({ supervisor }) {
  return (
    <Panel tone="bg-[#eaf3fe]">
      <div className={`p-6 sm:p-10 ${panel}`}>
        <h2 className={heading}>{codevora.profilesTitle}</h2>

        {supervisor && (
          <>
            <h3 className="mb-6 mt-10 text-xl font-semibold">{codevora.supervisorTitle}</h3>
            <div className="grid gap-8 md:grid-cols-[auto_1fr_1.2fr]">
              <img src={supervisor.photo} alt={supervisor.name} className="h-44 w-44 rounded-full border border-[#d6e6fb] bg-white object-cover" />
              <div>
                <h4 className="text-xl font-semibold">{supervisor.name}</h4>
                <p className="mt-1 text-sm font-medium text-[#1677e8]">{supervisor.title}</p>
                <p className="mb-4 mt-3 text-sm font-light leading-6 text-[#14213d]/65">{supervisor.faculty}</p>
                <ContactLinks phone={supervisor.phone} email={supervisor.email} />
              </div>
              <List title={codevora.contributionsLabel} items={supervisor.work} />
            </div>
          </>
        )}

        <h3 className="mb-6 mt-12 border-t border-[#d6e6fb] pt-10 text-xl font-semibold">{codevora.membersTitle}</h3>
        <TeamCards responsibilities />
      </div>
    </Panel>
  );
}

export default function CodevoraProjectPage() {
  const [project] = useState(readProject);
  const back = (
    <a href={`${CODEVORA_PATH}#work`} className={`${button} border border-[#1677e8]/40 text-[#14213d] hover:bg-white`}>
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
      <section className="bg-[#eaf3fe]">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-4 text-sm font-medium text-[#1677e8]">{project.status}</p>
          <p className="mt-4 max-w-2xl text-lg font-light leading-8 text-[#14213d]/75">{project.about}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.href} className={`${button} bg-[#1677e8] text-white hover:bg-[#0f62c4]`}>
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
            <li key={tool} className="rounded-sm border border-[#d6e6fb] bg-white px-4 py-2 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <Profiles supervisor={project.supervisor} />
    </CodevoraLayout>
  );
}
