import { useRef } from "react";
import { Mail, Phone, X } from "lucide-react";
import { codevora } from "../../data/codevoraData";
import { button, focus } from "./styles";

const choice = `flex items-center gap-4 rounded-2xl border border-[#d6e6fb] p-4 transition-colors hover:border-[#1677e8] hover:bg-[#eaf3fe] ${focus}`;

// "Let's talk": asks whether to call or email the team lead. The number and
// address are shown too, for computers that cannot place a call.
export default function TalkButton() {
  const dialog = useRef(null);
  const lead = codevora.team[0];
  const options = [
    { label: codevora.callLabel, value: lead.phone, href: `tel:${lead.phone.replace(/\s/g, "")}`, Icon: Phone },
    { label: codevora.emailLabel, value: lead.email, href: `mailto:${lead.email}`, Icon: Mail },
  ];

  return (
    <>
      <button type="button" className={button} aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        {codevora.talkCta}
      </button>
      {/* A click on the backdrop lands on the dialog itself and closes it. */}
      <dialog
        ref={dialog}
        aria-labelledby="cv-talk-title"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-white text-[#14213d] shadow-2xl backdrop:bg-[#14213d]/45"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="cv-talk-title" className="text-xl font-semibold">{codevora.talkTitle}</h2>
              <p className="mt-1 text-sm text-[#14213d]/65">{lead.name}, {lead.role}</p>
            </div>
            <button type="button" aria-label={codevora.closeLabel} onClick={() => dialog.current.close()} className={`rounded-full p-1 ${focus}`}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-5 space-y-3">
            {options.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} className={choice}>
                  <Icon className="h-5 w-5 shrink-0 text-[#1677e8]" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-semibold">{label}</span>
                    <span className="block break-all text-sm text-[#14213d]/70">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
