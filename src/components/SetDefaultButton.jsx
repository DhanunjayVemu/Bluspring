import { Check } from "lucide-react";

export default function SetDefaultButton({ onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--color-accent-dim)] bg-[var(--color-accent-soft)] px-3 py-2.5 text-[12.5px] font-medium text-[var(--color-accent)] transition-colors duration-150 active:scale-[0.98] ${className}`}
    >
      Set default
    </button>
  );
}
