import { motion } from "framer-motion";
import { BookOpen, Layers, ListOrdered, MapPin } from "lucide-react";
import IslamicStar from "../ui/IslamicStar";
import { fadeUp, heroContainer } from "../ui/motion";
import { ARABIC_SIZES, plural } from "./readerUtils";

const BANNER =
  "bg-islamic-pattern relative overflow-hidden rounded-3xl px-6 py-10 text-center text-white shadow-xl shadow-emerald-deep/20";

function Stars() {
  return (
    <>
      <IslamicStar className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-gold-accent/15" strokeWidth={0.4} />
      <IslamicStar className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 text-gold-accent/10" strokeWidth={0.4} />
    </>
  );
}

function Eyebrow({ children }) {
  return (
    <motion.p
      variants={fadeUp}
      className="relative inline-flex items-center gap-2 rounded-full border border-gold-accent/40 bg-gold-accent/10 px-3 py-0.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-accent"
    >
      {children}
    </motion.p>
  );
}

function BannerChip({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
      <Icon className="h-3.5 w-3.5 text-gold-accent" aria-hidden="true" />
      {children}
    </span>
  );
}

function surahChips(info) {
  const juz = info.juzFrom === info.juzTo ? `Parah ${info.juzFrom}` : `Parah ${info.juzFrom}–${info.juzTo}`;
  return [
    info.period && { icon: MapPin, text: info.period },
    { icon: ListOrdered, text: plural(info.ayaat, "Ayah", "Ayaat") },
    { icon: BookOpen, text: plural(info.rukus, "Ruku", "Rukus") },
    { icon: Layers, text: juz },
  ].filter(Boolean);
}

// Big banner at the top of Surah mode.
export function SurahBanner({ info }) {
  return (
    <motion.section key={info.id} variants={heroContainer} initial="hidden" animate="show" className={BANNER}>
      <Stars />
      <Eyebrow>Surah {info.id}</Eyebrow>
      <motion.h1 variants={fadeUp} lang="ar" dir="rtl" className="relative mt-2 font-arabic text-5xl leading-[2.1]">
        {info.ar}
      </motion.h1>
      <motion.p variants={fadeUp} className="relative text-lg font-semibold text-white/85">
        {info.en}
      </motion.p>
      <motion.div variants={fadeUp} className="relative mt-4 flex flex-wrap justify-center gap-2">
        {surahChips(info).map((c) => (
          <BannerChip key={c.text} icon={c.icon}>
            {c.text}
          </BannerChip>
        ))}
      </motion.div>
    </motion.section>
  );
}

// Big banner at the top of Parah mode.
export function ParahBanner({ id, name, from, to, surahCount }) {
  return (
    <motion.section key={id} variants={heroContainer} initial="hidden" animate="show" className={BANNER}>
      <Stars />
      <Eyebrow>Parah {id}</Eyebrow>
      <motion.h1 variants={fadeUp} lang="ar" dir="rtl" className="relative mt-2 font-arabic text-5xl leading-[2.1]">
        {name.ar}
      </motion.h1>
      <motion.p variants={fadeUp} className="relative text-lg font-semibold text-white/85">
        {name.en}
      </motion.p>
      <motion.div variants={fadeUp} className="relative mt-4 flex flex-wrap justify-center gap-2">
        <BannerChip icon={MapPin}>
          {from} – {to}
        </BannerChip>
        <BannerChip icon={BookOpen}>{plural(surahCount, "Surah", "Surahs")}</BannerChip>
      </motion.div>
    </motion.section>
  );
}

// Divider shown where a new surah begins inside a Parah.
export function SurahDivider({ info }) {
  return (
    <div className="bg-islamic-pattern relative overflow-hidden rounded-2xl px-5 py-4 text-white shadow-lg shadow-emerald-deep/15">
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="text-left">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-accent">Surah {info.id}</p>
          <p className="font-semibold">{info.en}</p>
        </div>
        <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-[1.7]">
          {info.ar}
        </p>
      </div>
      <div className="relative mt-2 flex flex-wrap gap-2">
        {surahChips(info)
          .slice(0, 3)
          .map((c) => (
            <BannerChip key={c.text} icon={c.icon}>
              {c.text}
            </BannerChip>
          ))}
      </div>
    </div>
  );
}

// "Surah X (continued)" label when a Parah starts mid-surah.
export function ContinuedLabel({ info }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold text-emerald-rich">
      <span className="h-px flex-1 bg-emerald-deep/15" />
      Surah {info.id} · {info.en} (continued)
      <span className="h-px flex-1 bg-emerald-deep/15" />
    </p>
  );
}

export function Bismillah({ text, size }) {
  return (
    <p
      dir="rtl"
      lang="ar"
      className="my-6 text-center font-arabic text-emerald-rich"
      style={{ fontSize: ARABIC_SIZES[size], lineHeight: 2 }}
    >
      {text}
    </p>
  );
}
