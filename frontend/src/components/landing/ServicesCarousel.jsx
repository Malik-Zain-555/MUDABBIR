import { useState } from "react";
import { services, QURAN_PATH } from "../../data/landingData";
import ComingSoon from "./ComingSoon";

function Arrow({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous service" : "Next service"}
      className={`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:h-12 sm:w-12 ${
        dir === "left" ? "left-2 sm:left-4" : "right-2 sm:right-4"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export default function ServicesCarousel() {
  const [i, setI] = useState(0);
  const n = services.length;
  const go = (d) => setI((cur) => (cur + d + n) % n);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our services"
      className="bg-[#0F3D2E] px-3 pb-6 sm:px-4 sm:pb-10"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[#17513E]">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {services.map((s, idx) => (
            <article
              key={s.id}
              aria-hidden={idx !== i}
              aria-label={`${idx + 1} of ${n}: ${s.title}`}
              className="flex min-h-[320px] w-full shrink-0 flex-col items-center justify-between gap-6 px-14 py-10 text-white sm:min-h-[400px] sm:px-24 md:flex-row md:gap-10"
            >
              <div className="max-w-md text-center md:text-left">
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{s.title}</h2>
                <p className="mt-3 text-base text-white/85 sm:text-lg">{s.blurb}</p>
                <div className="mt-6">
                  {s.live ? (
                    <a
                      href={s.href ?? QURAN_PATH}
                      tabIndex={idx === i ? 0 : -1}
                      className="inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#0F3D2E] hover:bg-[#E3EFE8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {s.cta ?? "Open the Quran reader"}
                    </a>
                  ) : (
                    <ComingSoon />
                  )}
                </div>
              </div>
              <p lang="ar" dir="rtl" className="select-none text-5xl font-bold text-white/25 sm:text-7xl md:text-8xl" aria-hidden="true">
                {s.arabic}
              </p>
            </article>
          ))}
        </div>

        <Arrow dir="left" onClick={() => go(-1)} />
        <Arrow dir="right" onClick={() => go(1)} />

        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2" role="tablist" aria-label="Choose a service">
          {services.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={s.title}
              onClick={() => setI(idx)}
              className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                idx === i ? "w-6 bg-white" : "w-2.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
