import { Mail, Phone } from "lucide-react";
import RevealOnScroll from "../ui/RevealOnScroll";
import { codevora } from "../../data/codevoraData";
import { focus, panel } from "./styles";

export function ContactLinks({ phone, email }) {
  const link = `flex items-center gap-2 rounded-sm hover:text-[#1677e8] ${focus}`;
  return (
    <ul className="space-y-2 text-sm text-[#14213d]/80">
      <li>
        <a href={`tel:${phone.replace(/\s/g, "")}`} className={link}>
          <Phone className="h-4 w-4 shrink-0 text-[#1677e8]" aria-hidden="true" />
          {phone}
        </a>
      </li>
      <li>
        <a href={`mailto:${email}`} className={`${link} break-all`}>
          <Mail className="h-4 w-4 shrink-0 text-[#1677e8]" aria-hidden="true" />
          {email}
        </a>
      </li>
    </ul>
  );
}

// Cards of equal height. Responsibilities belong to the project, so only the
// project page asks for them.
export default function TeamCards({ responsibilities = false }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {codevora.team.map((member) => (
        <RevealOnScroll as="li" key={member.name} className={`group flex h-full flex-col overflow-hidden ${panel}`}>
          <div className="aspect-square overflow-hidden lg:aspect-[4/3]">
            <img src={member.photo} alt={member.name} className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="relative flex flex-1 flex-col bg-white p-6">
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-[#1677e8]">{member.role}</p>
            <p className="mb-4 mt-3 text-sm font-light leading-6 text-[#14213d]/65">
              {member.degree}, {member.university}
            </p>
            <ContactLinks phone={member.phone} email={member.email} />
            {responsibilities && (
              <div className="mt-5 border-t border-[#d6e6fb] pt-4 text-sm">
                <h4 className="font-semibold">{codevora.responsibilitiesLabel}</h4>
                <ul className="mt-3 list-disc space-y-2 pl-4 font-light leading-6 text-[#14213d]/75 marker:text-[#1677e8]">
                  {member.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </RevealOnScroll>
      ))}
    </ul>
  );
}
