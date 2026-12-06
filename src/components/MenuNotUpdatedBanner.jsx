import { AlertTriangle } from "lucide-react";
import { shouldShowNotUpdatedNotice } from "../data/messes";

/**
 * Shown at the top of the menu area whenever the active mess is marked
 * `isUpdated: false` in src/data/messes.js AND its `notifyIfNotUpdated`
 * switch is on. Both flags are set manually in code — there's no
 * user-facing control for this, by design.
 */
export default function MenuNotUpdatedBanner({ messName, className = "" }) {
  if (!shouldShowNotUpdatedNotice(messName)) return null;

  return (
    <div
  className={`mb-4 flex items-start gap-2.5 rounded-lg border border-[var(--color-nonveg-border)] bg-[var(--color-nonveg-bg)] px-4 py-3 text-[13px] text-[var(--color-nonveg-ink)] md:sticky md:top-4 md:z-50 ${className}`}
>
      <AlertTriangle size={16} strokeWidth={2} className="mt-[1px] shrink-0 text-[var(--color-nonveg)]" />
      <p>
        <span className="font-semibold">Menu not updated yet.</span>{" "}
        What you see below for {messName} may be out of date — check back soon.
      </p>
    </div>
  );
}
