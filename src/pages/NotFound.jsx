import { UtensilsCrossed } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[var(--color-accent)]">
        <UtensilsCrossed size={24} strokeWidth={1.75} />
      </div>

      <h1 className="mt-6 font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-tight text-[var(--color-ink)] sm:text-[30px]">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-[14px] text-[var(--color-muted)]">
        This page doesn't exist. It might have been moved, or the link might be off.
      </p>

      <div className="mt-7 flex items-center gap-3">
        <NavLink
          to="/"
          className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-5 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 active:scale-[0.98] active:bg-[var(--color-accent-soft)] active:text-[var(--color-accent)]"
        >
          Today's Menu
        </NavLink>
        <NavLink
          to="/weekly"
          className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-5 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 active:scale-[0.98] active:bg-[var(--color-accent-soft)] active:text-[var(--color-accent)]"
        >
          Weekly Menu
        </NavLink>
      </div>
    </div>
  );
}
