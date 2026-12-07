import { useEffect, useState } from "react";
import { khutbaatUi } from "../../data/khutbaatData";
import ComingSoon from "../landing/ComingSoon";

const btn =
  "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]";
const active = `${btn} border-[#0F3D2E] bg-white text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white`;

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  audio: "M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",
  pdf: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
  share: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13",
};

// Audio · PDF · Share. KHUTBAAT has no audio or PDF column in v5, so Audio is
// "coming soon" and PDF is the browser's print dialog (see @media print in
// khutbaat.css).
export default function KhutbaActions({ title }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const printPdf = () => {
    // The browser uses document.title as the suggested PDF file name.
    const previous = document.title;
    document.title = title;
    window.addEventListener("afterprint", () => (document.title = previous), { once: true });
    window.print();
  };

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
        <button type="button" disabled className={`${btn} cursor-not-allowed border-gray-300 bg-gray-100 text-gray-500`}>
          <Icon d={ICONS.audio} />
          {khutbaatUi.audio}
        </button>
        <ComingSoon />
      </span>
      <button type="button" onClick={printPdf} className={active}>
        <Icon d={ICONS.pdf} />
        {khutbaatUi.pdf}
      </button>
      <button type="button" onClick={share} className={active}>
        <Icon d={ICONS.share} />
        {khutbaatUi.share}
      </button>

      <div aria-live="polite">
        {toast && (
          <p className="khutbaat-toast fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0F3D2E] px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}
