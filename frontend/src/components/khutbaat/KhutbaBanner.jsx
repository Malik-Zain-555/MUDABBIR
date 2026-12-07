import { Sparkles } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import PageHero from "../ui/PageHero";

export default function KhutbaBanner({ khutba, subject }) {
  return (
    <PageHero
      center
      width="max-w-4xl"
      className="khutbaat-banner"
      backClassName="khutbaat-no-print"
      backHref="/khutbaat"
      backLabel={khutbaatUi.backToList}
      eyebrow={khutbaatUi.bannerLabel}
      title={khutba.title}
    >
      <span className="inline-flex items-center gap-1 rounded-full bg-gold-accent px-3 py-1 text-xs font-extrabold text-emerald-deep">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        AI-generated · scholar approved
      </span>
      {subject && (
        <a
          href={`/subjects?subjectId=${subject.subjectId}`}
          aria-label={`${khutbaatUi.subjectChipLabel}: ${subject.subjectNameEng}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span lang="ar" dir="rtl" className="font-arabic text-base text-gold-accent">
            {subject.subjectName}
          </span>
          <span>{subject.subjectNameEng}</span>
        </a>
      )}
    </PageHero>
  );
}
