import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

// Small bottom-centre toast. `toast` is { id, text } or null.
export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [toast, onDone]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.p
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-deep px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-emerald-deep/30"
          >
            <CheckCircle2 className="h-4 w-4 text-gold-accent" aria-hidden="true" />
            {toast.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
