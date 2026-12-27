import { ArrowRight } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import RevealOnScroll from "../components/ui/RevealOnScroll";
import { cardLink, chip, linkCard, surfaceCard } from "../components/ui/classes";
import { codevora } from "../data/codevoraData";

export default function CodevoraPage() {
  const { services, work, team } = codevora;

  return (
    <PageShell>
      <PageHero title={codevora.name} intro={codevora.intro} backHref="/" backLabel={codevora.backLabel}>
        <img src={codevora.logo} alt={codevora.logoAlt} width="206" height="60" className="h-14 w-auto rounded-xl bg-surface px-3 py-1" />
      </PageHero>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 sm:py-14">
        <section aria-labelledby="services">
          <SectionHeading id="services" title={codevora.servicesTitle} />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map((service, i) => (
              <RevealOnScroll as="li" index={i} key={service.title} className={surfaceCard}>
                <h3 className="text-lg font-bold text-emerald-deep">{service.title}</h3>
                <p className="mt-2 text-ink/70">{service.text}</p>
              </RevealOnScroll>
            ))}
          </ul>
        </section>

        <section aria-labelledby="work">
          <SectionHeading id="work" title={codevora.workTitle} />
          <RevealOnScroll className="mx-auto mt-8 max-w-xl">
            <div className={linkCard}>
              <h3 className="text-lg font-bold text-emerald-deep">
                <a href={work.href} data-card-link="" className={cardLink}>
                  {work.title}
                </a>
              </h3>
              <p className="mt-2 text-ink/70">{work.text}</p>
              <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-rich">
                {work.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </RevealOnScroll>
        </section>

        <section aria-labelledby="team">
          <SectionHeading id="team" title={codevora.teamTitle} />
          <ul className="mt-8 flex flex-wrap justify-center gap-4">
            {team.map((member, i) => (
              <RevealOnScroll as="li" index={i} key={member.name} className="flex items-center gap-2 rounded-full border border-emerald-deep/10 bg-surface px-5 py-2.5 font-bold text-emerald-deep shadow-sm">
                {member.name}
                {member.role && <span className={chip}>{member.role}</span>}
              </RevealOnScroll>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
