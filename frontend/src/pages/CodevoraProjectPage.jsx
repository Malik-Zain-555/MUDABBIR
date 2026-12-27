import { useState } from "react";
import CodevoraLayout from "../components/codevora/CodevoraLayout";
import { focus, wrap } from "../components/codevora/styles";
import { CODEVORA_PATH, codevora } from "../data/codevoraData";

// /codevora/project?projectId=mudabbir -> one project
function readProject() {
  const id = new URLSearchParams(window.location.search).get("projectId");
  return codevora.projects.find((project) => project.id === id) ?? null;
}

const button = `inline-block rounded-full px-6 py-3 text-sm font-semibold ${focus}`;

function List({ title, items }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3 font-light leading-7 text-[#101a3d]/80">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-[#0b7d72] pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CodevoraProjectPage() {
  const [project] = useState(readProject);
  const back = (
    <a href={`${CODEVORA_PATH}#work`} className={`${button} border border-[#101a3d]/20 hover:bg-white`}>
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
      <section className="bg-[#eef7f5]">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-4 text-sm font-medium text-[#0b7d72]">{project.status}</p>
          <p className="mt-4 max-w-2xl text-lg font-light leading-8 text-[#101a3d]/80">{project.about}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.href} className={`${button} bg-[#101a3d] text-white hover:bg-[#0b7d72]`}>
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
            <li key={tool} className="rounded-full bg-[#eef7f5] px-4 py-2 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </CodevoraLayout>
  );
}
