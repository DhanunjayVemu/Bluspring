import { Sunrise, UtensilsCrossed, Cookie, Moon } from "lucide-react";
import FoodItemBox from "./FoodItemBox";

const MEAL_ICON = {
  Breakfast: Sunrise,
  Lunch: UtensilsCrossed,
  Snacks: Cookie,
  Dinner: Moon,
};

export default function MealCard({
  mealName,
  data,
  status,
  forwardedRef,
  isFeatured,
  compact = false,
  stackTime = false,
}) {
  const Icon = MEAL_ICON[mealName] ?? UtensilsCrossed;
  const isActive = status === "active";
  const isPast = status === "past";

  return (
    <div
      ref={forwardedRef}
      className={`relative overflow-hidden rounded-xl border transition-colors duration-300 ${
        isActive || isFeatured
          ? "border-[var(--color-accent-dim)] bg-[var(--color-surface)]"
          : "border-[var(--color-line)] bg-[var(--color-surface)]"
      } ${isPast ? "opacity-60" : ""}`}
    >
      {(isActive || isFeatured) && (
        <div className="absolute inset-y-0 left-0 w-[2px] bg-[var(--color-accent)]" />
      )}

      <div
        className={`flex items-center justify-between gap-3 ${
          compact ? "px-4 pt-3 pb-2 lg:px-5 lg:pt-4 lg:pb-3" : "px-5 pt-4 pb-3"
        }`}
      >
        <div className={`flex items-center gap-2.5 ${compact ? "gap-2" : ""}`}>
          <div
            className={`flex items-center justify-center rounded-md ${compact ? "h-6 w-6 lg:h-7 lg:w-7" : "h-7 w-7"} ${
              isActive || isFeatured
                ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "bg-[var(--color-surface-2)] text-[var(--color-secondary-light)]"
            }`}
          >
            <Icon size={compact ? 12 : 14} strokeWidth={2} />
          </div>
          <div className={stackTime ? "flex flex-col gap-0.5" : "contents"}>
            <h3
              className={`font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)] ${
                compact ? "text-[13px] lg:text-[15px]" : "text-[15px]"
              }`}
            >
              {mealName}
            </h3>
            {stackTime && (
              <span
                className={`font-[family-name:var(--font-mono)] tabular-nums text-[var(--color-muted)] ${
                  compact ? "text-[10px] lg:text-[11.5px]" : "text-[11.5px]"
                }`}
              >
                {data.time}
              </span>
            )}
          </div>
          {(isActive || isFeatured) && (
            <span className={`flex items-center gap-1.5 rounded-full bg-[var(--color-accent-soft)] font-semibold uppercase tracking-wide text-[var(--color-accent)] ${compact ? "px-1.5 py-[2px] text-[9px] lg:px-2 lg:py-[3px] lg:text-[10px]" : "px-2 py-[3px] text-[10px]"}`}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              </span>
              {isActive ? "Now Serving" : "Up Next"}
            </span>
          )}
        </div>
        {!stackTime && (
          <span className={`font-[family-name:var(--font-mono)] tabular-nums text-[var(--color-muted)] ${compact ? "text-[10px] lg:text-[11.5px]" : "text-[11.5px]"}`}>
            {data.time}
          </span>
        )}
      </div>

      {data.note && (
        <p className={`italic text-[var(--color-accent)]/80 ${compact ? "px-4 pb-1 text-[10.5px] lg:px-5 lg:pb-1 lg:text-[12px]" : "px-5 pb-1 text-[12px]"}`}>
          {data.note}
        </p>
      )}

      <div className={`${compact ? "mx-4 lg:mx-5" : "mx-5"} border-t border-dashed border-[var(--color-line)]`} />

      <div
        className={
          compact
            ? "flex flex-col gap-2 px-4 py-3 lg:grid lg:grid-cols-2 lg:gap-2.5 lg:px-5 lg:py-4"
            : "flex flex-col gap-2.5 px-5 py-4 lg:grid lg:grid-cols-2 lg:gap-3"
        }
      >
        {data.items.map((item) => (
          <FoodItemBox key={item.name} name={item.name} type={item.type} compact={compact} />
        ))}
        {data.items.length === 0 && (
          <p className="text-[13px] text-[var(--color-muted)]"></p>
        )}
      </div>
    </div>
  );
}
