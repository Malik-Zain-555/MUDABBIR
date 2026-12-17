import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Printer, Share2, Volume2 } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import ComingSoon from "../landing/ComingSoon";
import { printKhutba } from "./printKhutba";

const btn =
  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";
const active = `${btn} border-emerald-deep/20 bg-surface text-emerald-deep shadow-sm hover:-translate-y-0.5 hover:border-emerald-deep hover:bg-emerald-deep hover:text-white hover:shadow-lg active:translate-y-0`;

// Audio · PDF · Share. KHUTBAAT has no audio or PDF column in v5, so Audio is
// "coming soon" and PDF is the browser's print dialog (see @media print in
// khutbaat.css). autoPrint: opened from a card's PDF button, so print at once.
export default function KhutbaActions({ title, autoPrint = false }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!autoPrint) return undefined;
    let timer;
    let cancelled = false;
    // Wait for the fonts, then for the banner's entrance animation.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      timer = setTimeout(() => {
        // Drop ?print=1 so a refresh or a shared link doesn't print again.
        const url = new URL(window.location.href);
        url.searchParams.delete("print");
        window.history.replaceState(window.history.state, "", url);
        printKhutba(title);
      }, 1000);
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [autoPrint, title]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: khutbaatUi.shareText(title), url });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return; // user closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast(khutbaatUi.linkCopied);
    } catch {
      setToast(khutbaatUi.copyFailed);
    }
  };

  return (
    <div role="group" aria-label={khutbaatUi.actionsLabel} className="khutbaat-no-print flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2">
        <button type="button" disabled className={`${btn} cursor-not-allowed border-emerald-deep/10 bg-sage-tint/60 text-ink/45`}>
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          {khutbaatUi.audio}
        </button>
        <ComingSoon />
      </span>
      <button type="button" onClick={() => printKhutba(title)} className={active}>
        <Printer className="h-4 w-4" aria-hidden="true" />
        {khutbaatUi.pdf}
      </button>
      <button type="button" onClick={share} className={active}>
        <Share2 className="h-4 w-4" aria-hidden="true" />
        {khutbaatUi.share}
      </button>

      <div aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ opacity: 0, y: 12, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 12, x: "-50%" }}
              className="fixed bottom-6 left-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-emerald-deep/30"
            >
              {toast === khutbaatUi.linkCopied && <Check className="h-4 w-4 text-gold-accent" aria-hidden="true" />}
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
