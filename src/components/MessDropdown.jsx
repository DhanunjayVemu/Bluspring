import { useEffect, useRef, useState } from "react";
import { ChevronDown, Store } from "lucide-react";
import { MESSES, MESS_LABELS } from "../data/messes";

export default function MessDropdown({ activeMess, onSelect, className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 transition-colors duration-150 active:scale-[0.98]"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Store size={16} className="shrink-0 text-[var(--color-accent)]" strokeWidth={2} />
          <span className="min-w-0 truncate font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-[var(--color-ink)]">
            {MESS_LABELS[activeMess] ?? activeMess}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[var(--color-muted)] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-1 shadow-lg"
        >
          {MESSES.map((mess) => {
            const isActive = mess.key === activeMess;
            return (
              <button
                key={mess.key}
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onSelect(mess.key);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[var(--color-surface-2)] text-[var(--color-ink)]"
                    : "text-[var(--color-ink-soft)]"
                }`}
              >
                <Store
                  size={14}
                  strokeWidth={2}
                  className={isActive ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"}
                />
                {mess.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
