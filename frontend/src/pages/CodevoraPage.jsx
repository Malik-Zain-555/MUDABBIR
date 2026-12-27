import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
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

function Pricing() {
  const [yearly, setYearly] = useState(false);
  const { billing } = codevora;
  return (
    <section id="pricing" className={section}>
      <div className={`${wrap} text-center`}>
        <h2 className={`${heading} mx-auto max-w-2xl`}>{codevora.pricingTitle}</h2>
        <div className="mt-6 flex items-center justify-center gap-3 text-sm">
          <span>{billing.monthly}</span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label={billing.yearly}
            onClick={() => setYearly(!yearly)}
            className={`h-6 w-11 rounded-full p-1 ${yearly ? "bg-[#2fd3bf]" : "bg-white/20"} ${focus}`}
          >
            <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${yearly ? "translate-x-5" : ""}`} />
          </button>
          <span>{billing.yearly}</span>
        </div>
        <ul className="mt-10 grid gap-5 text-left md:grid-cols-3">
          {codevora.plans.map((plan) => (
            <li key={plan.name} className={`rounded-md p-7 ${plan.featured ? "bg-[#2fd3bf] text-[#08101f]" : panel}`}>
              <h3 className="text-sm font-medium">{plan.name}</h3>
              <p className="mt-3 text-4xl font-semibold">{yearly ? plan.yearly : plan.monthly}</p>
              <p className="mt-6 font-medium">{codevora.includesLabel}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 block rounded-sm py-3 text-center text-sm font-semibold ${plan.featured ? "bg-[#08101f] text-white" : "bg-white/10 hover:bg-white/20"} ${focus}`}
              >
                {codevora.planCta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function CodevoraPage() {
  const { screenshot, screenshotAlt, heroStat, stats, quotes, clientStat } = codevora;

  return (
    <CodevoraLayout title={codevora.name}>
      <section className={`${wrap} py-14 sm:py-20`}>
        <h1 className="max-w-4xl text-4xl font-bold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">{codevora.heroTitle}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.7fr_0.8fr]">
          <div className="flex flex-col items-start justify-between gap-8">
            <div>
              <a href="#contact" className={button}>{codevora.heroCta}</a>
              <p className="mt-6 text-sm font-light leading-7 text-white/70">{codevora.headline}</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#2fd3bf]">{heroStat.value}</p>
              <p className="mt-1 text-sm font-light text-white/70">{heroStat.label}</p>
            </div>
          </div>
          <img src={screenshot} alt={screenshotAlt} width="1280" height="800" className="w-full self-center rounded-md border border-white/20" />
          <ul className="self-end border-t border-white/15 text-sm">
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
              <p className="mt-3 font-light text-white/70">{codevora.servicesLead}</p>
            </div>
            <a href="#contact" className={button}>{codevora.contactTitle}</a>
          </div>
          <ServiceRows />
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
          {/* Waiting for a real photo of the team. */}
          <div className={`${panel} flex min-h-72 items-center justify-center border-dashed text-sm text-white/50`}>[Team photo]</div>
          <div>
            <h2 className={heading}>{codevora.empowerTitle}</h2>
            <p className="mt-4 font-light leading-7 text-white/70">{codevora.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className={`${panel} flex flex-col-reverse p-5`}>
                  <dt className="mt-2 text-sm font-light text-white/70">{stat.label}</dt>
                  <dd className="text-3xl font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <h2 className={heading}>{codevora.processTitle}</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {codevora.process.map((step, i) => (
              <li key={step.title} className={`${panel} p-6`}>
                <h3 className="text-lg font-medium text-[#2fd3bf]">{i + 1}. {step.title}</h3>
                <p className="mt-3 text-sm font-light leading-7 text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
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
                <p className="mt-3 text-sm font-light leading-7 text-white/70">{project.summary}</p>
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

      <Pricing />

      <section className={section}>
        <div className={wrap}>
          <h2 className={`${heading} mx-auto max-w-2xl text-center`}>{codevora.clientsTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {quotes.map((quote, i) => (
              <figure key={i} className={`flex min-h-44 flex-col justify-between rounded-md p-6 ${i === 0 ? "bg-[#2fd3bf] text-[#08101f]" : panel}`}>
                <blockquote className="text-lg">{quote.text}</blockquote>
                <figcaption className="mt-6 text-sm opacity-70">{quote.name}</figcaption>
              </figure>
            ))}
            <div className={`${panel} flex min-h-44 flex-col justify-between p-6`}>
              <p className="text-4xl font-semibold text-[#2fd3bf]">{clientStat.value}</p>
              <p className="mt-6 text-sm text-white/70">{clientStat.label}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} grid items-center gap-10 md:grid-cols-[1fr_1.3fr]`}>
          <div>
            <h2 className={heading}>{codevora.showcaseTitle}</h2>
            <p className="mt-4 font-light leading-7 text-white/70">{codevora.projects[0].about}</p>
            <a href={`${CODEVORA_PROJECT_PATH}?projectId=${codevora.projects[0].id}`} className={`mt-8 ${button}`}>
              {codevora.showcaseCta}
            </a>
          </div>
          <img src={screenshot} alt="" width="1280" height="800" className="w-full rounded-md border border-white/20" />
        </div>
      </section>
    </CodevoraLayout>
  );
}
