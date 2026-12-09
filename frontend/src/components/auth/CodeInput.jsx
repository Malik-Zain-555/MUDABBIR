import { useImperativeHandle, useRef } from "react";
import { CODE_LENGTH } from "../../data/authData";

// Six one-digit boxes. Typing moves forward, Backspace moves back, arrows
// move, and pasting (or the phone's one-time-code autofill) fills every box.
// `digits` is an array of CODE_LENGTH strings ("" for empty).
export default function CodeInput({ ref, digits, onChange, onComplete, labelId, digitLabel, invalid, describedBy, disabled }) {
  const boxes = useRef([]);

  // Parent can call ref.current.focus() to focus the first empty box.
  useImperativeHandle(ref, () => ({
    focus() {
      const i = digits.findIndex((d) => !d);
      boxes.current[i === -1 ? CODE_LENGTH - 1 : i]?.focus();
    },
  }));

  const focusBox = (i) => boxes.current[Math.max(0, Math.min(CODE_LENGTH - 1, i))]?.focus();

  // Put `text`'s digits into the boxes from `start`, then report the result.
  function fill(start, text) {
    const incoming = text.replace(/\D/g, "").slice(0, CODE_LENGTH - start).split("");
    if (!incoming.length) return;
    const next = [...digits];
    incoming.forEach((d, k) => (next[start + k] = d));
    onChange(next);
    const filledTo = start + incoming.length;
    focusBox(filledTo >= CODE_LENGTH ? CODE_LENGTH - 1 : filledTo);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  }

  function handleChange(i, e) {
    const value = e.target.value.replace(/\D/g, "");
    if (!value) {
      if (!e.target.value) {
        const next = [...digits];
        next[i] = "";
        onChange(next);
      }
      return; // a letter: ignore it
    }
    // One new digit replaces the box; several (autofill) spread across boxes.
    fill(i, value.length > 1 && digits[i] && value.startsWith(digits[i]) ? value.slice(1) : value);
  }

  function handleKeyDown(i, e) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      const next = [...digits];
      next[i - 1] = "";
      onChange(next);
      focusBox(i - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusBox(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusBox(i + 1);
    }
  }

  function handlePaste(i, e) {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "");
    // A whole code always starts at the first box.
    fill(text.length >= CODE_LENGTH ? 0 : i, text);
  }

  return (
    <div role="group" aria-labelledby={labelId} aria-describedby={describedBy} className="flex justify-center gap-2 sm:gap-2.5">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (boxes.current[i] = el)}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={digitLabel(i + 1)}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={d}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={(e) => handlePaste(i, e)}
          onFocus={(e) => e.target.select()}
          className={`h-12 w-10 rounded-xl border bg-surface text-center text-xl font-bold text-emerald-deep transition-colors focus:outline-none focus:ring-2 disabled:opacity-60 sm:h-14 sm:w-12 sm:text-2xl ${
            invalid
              ? "border-red-500 focus:ring-red-500/25"
              : d
                ? "border-emerald-deep/40 bg-sage-tint/40 focus:border-emerald-deep focus:ring-emerald-deep/15"
                : "border-emerald-deep/15 hover:border-emerald-deep/30 focus:border-emerald-deep focus:ring-emerald-deep/15"
          }`}
        />
      ))}
    </div>
  );
}
