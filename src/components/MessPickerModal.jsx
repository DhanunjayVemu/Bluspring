import { useEffect } from "react";
import { Store } from "lucide-react";
import { MESSES } from "../data/messes";

export default function MessPickerModal({ onSelect }) {
  // Lock page scroll while this is open — it's shown on first visit and
  // shouldn't let the menu scroll around behind it.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5 shadow-xl">
        <h2 className="font-[family-name:var(--font-display)] text-[17px] font-semibold text-[var(--color-ink)]">
          Choose your default mess
        </h2>
        <p className="mt-1 text-[13px] text-[var(--color-muted)]">
          We'll show this mess by default every time you open the app. You can change it any time.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          {MESSES.map((mess) => (
            <button
              key={mess.key}
              onClick={() => onSelect(mess.key)}
              className="flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3 text-left text-[13.5px] font-medium text-[var(--color-ink)] transition-colors duration-150 active:scale-[0.98]"
            >
              <Store size={16} strokeWidth={2} className="shrink-0 text-[var(--color-accent)]" />
              {mess.fullLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
