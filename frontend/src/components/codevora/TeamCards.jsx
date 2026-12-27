import { Mail, Phone } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";
import { codevora } from "../../data/codevoraData";
import { focus, panel } from "./styles";

export function ContactLinks({ phone, email }) {
  return (
    <ul className="space-y-2 text-sm text-white/80">
      <li>
        <a href={`tel:${phone.replace(/\s/g, "")}`} className={`flex items-center gap-2 rounded-sm hover:text-[#2fd3bf] ${focus}`}>
          <Phone className="h-4 w-4 shrink-0 text-[#2fd3bf]" aria-hidden="true" />
          {phone}
        </a>
      </li>
      <li>
        <a href={`mailto:${email}`} className={`flex items-center gap-2 break-all rounded-sm hover:text-[#2fd3bf] ${focus}`}>
          <Mail className="h-4 w-4 shrink-0 text-[#2fd3bf]" aria-hidden="true" />
          {email}
        </a>
      </li>
    </ul>
  );
}

export default function TeamCards() {
  return (
    <ul className="mt-10 grid items-start gap-6 md:grid-cols-3">
      {codevora.team.map((member, i) => (
        <RevealOnScroll as="li" index={i * 2} key={member.name} className={`group overflow-hidden ${panel} hover:border-[#2fd3bf]/60`}>
          <div className="aspect-square overflow-hidden">
            <img
              src={member.photo}
              alt={member.name}
              className={`h-full w-full object-cover transition-transform duration-500 ${member.zoom ? "origin-[50%_38%] scale-150 group-hover:scale-[1.6]" : "group-hover:scale-105"}`}
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-[#2fd3bf]">{member.role}</p>
            <p className="mt-3 text-sm font-light leading-6 text-white/60">
              {member.degree}, {member.university}
            </p>
            <div className="mt-4">
              <ContactLinks phone={member.phone} email={member.email} />
            </div>
            <details className="mt-5 border-t border-white/10 pt-4 text-sm">
              <summary className={`cursor-pointer rounded-sm font-medium ${focus}`}>{codevora.responsibilitiesLabel}</summary>
              <ul className="mt-3 list-disc space-y-2 pl-4 font-light leading-6 text-white/70 marker:text-[#2fd3bf]">
                {member.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </RevealOnScroll>
      ))}
    </ul>
  );
}
