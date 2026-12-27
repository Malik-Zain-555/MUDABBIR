import { useEffect } from "react";
import { codevora } from "../data/codevoraData";

// Standalone company page: its own header, footer, colours and font.
// It does not use PageShell or the Mudabbir design tokens.

const FONT_URL = "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7d72]";
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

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
  const { services, work, team } = codevora;
  const sections = [
    ["services", codevora.servicesTitle],
    ["work", codevora.workTitle],
    ["team", codevora.teamTitle],
  ];

  useEffect(() => {
    document.title = codevora.name;
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-white text-[#101a3d]" style={{ fontFamily: "Lexend, sans-serif" }}>
      <link rel="stylesheet" href={FONT_URL} precedence="default" />

      <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}>
        <img src={codevora.logo} alt={codevora.name} width="165" height="48" className="h-11 w-auto" />
        <nav aria-label="Page sections" className="flex gap-6 text-sm font-medium">
          {sections.map(([id, title]) => (
            <a key={id} href={`#${id}`} className={`rounded hover:text-[#0b7d72] ${focus}`}>
              {title}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className={`${wrap} grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-20`}>
          <div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {codevora.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light leading-8 text-[#101a3d]/75">{codevora.intro}</p>
          </div>
          <Devices />
        </section>

        <section id="services" className="bg-[#eef7f5] py-16 sm:py-20">
          <div className={wrap}>
            <h2 className="text-2xl font-semibold sm:text-3xl">{codevora.servicesTitle}</h2>
            <ul className="mt-8 border-t border-[#101a3d]/15">
              {services.map((service) => (
                <li key={service.title} className="grid gap-2 border-b border-[#101a3d]/15 py-7 md:grid-cols-[1fr_1.4fr] md:gap-8">
                  <h3 className="text-xl font-medium text-[#0b7d72] sm:text-2xl">{service.title}</h3>
                  <p className="font-light leading-7 text-[#101a3d]/80">{service.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className={`${wrap} py-16 sm:py-20`}>
          <h2 className="text-2xl font-semibold sm:text-3xl">{codevora.workTitle}</h2>
          <div className="mt-8 flex flex-col items-start gap-6 rounded-3xl bg-[#101a3d] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div>
              <h3 className="text-3xl font-semibold">{work.title}</h3>
              <p className="mt-3 font-light text-white/75">{work.text}</p>
            </div>
            <a href={work.href} className={`shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101a3d] hover:bg-[#d5efea] ${focus}`}>
              {work.cta}
            </a>
          </div>
        </section>

        <section id="team" className={`${wrap} pb-20`}>
          <h2 className="text-2xl font-semibold sm:text-3xl">{codevora.teamTitle}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {team.map((member) => (
              <li key={member.name} className="border-t-2 border-[#0b7d72] pt-4">
                <p className="text-lg font-medium">{member.name}</p>
                {member.role && <p className="mt-1 text-sm font-light text-[#101a3d]/70">{member.role}</p>}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-[#101a3d]/10">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-6 text-sm font-light text-[#101a3d]/70`}>
          <p>{codevora.name}, Islamabad</p>
          <a href="/" className={`rounded font-medium hover:text-[#0b7d72] ${focus}`}>
            {codevora.backLabel}
          </a>
        </div>
      </footer>
    </div>
  );
}
