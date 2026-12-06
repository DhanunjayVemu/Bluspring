import { Check, Store } from "lucide-react";
import { MESSES } from "../data/messes";

export default function MessSelector({
  activeMess,
  defaultMess,
  onSelect,
  onSetDefault,
  className = "",
}) {
  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Mess
        </p>
        {activeMess !== defaultMess && (
          <button
            onClick={onSetDefault}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--color-accent-soft)] px-2 py-[3px] text-[9.5px] font-semibold uppercase tracking-wide text-[var(--color-accent)] transition-colors duration-150 active:scale-[0.97]"
          >
            <Check size={10} strokeWidth={3} />
            Set default
          </button>
        )}
      </div>
      <div className="flex flex-col gap-1">
        {MESSES.map((mess) => {
          const isActive = mess.key === activeMess;
          return (
            <button
              key={mess.key}
              onClick={() => onSelect(mess.key)}
              className={`group relative flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-[13px] transition-colors duration-150 ${
                isActive
                  ? "bg-[var(--color-surface-2)] text-[var(--color-ink)]"
                  : "text-[var(--color-ink-soft)] hover:bg-[var(--color-surface)]"
              }`}
            >
              <span
                className={`absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full transition-colors duration-150 ${
                  isActive ? "bg-[var(--color-accent)]" : "bg-transparent"
                }`}
              />
              <Store
                size={14}
                strokeWidth={2}
                className={isActive ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"}
              />
              <span className="font-medium">{mess.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
