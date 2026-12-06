import { forwardRef } from "react";
import { MEAL_ORDER } from "../utils/timeUtils";
import MealCard from "./MealCard";

function filterItems(data, filter) {
  if (filter === "veg") {
    return {
      ...data,
      items: data.items.filter((i) => i.type?.toLowerCase().replace(/[\s-]/g, "") !== "nonveg"),
    };
  }
  return data;
}

const MealSection = forwardRef(function MealSection(
  { menuForDay, mealStatuses, filter, activeMealRef, currentMeal, scrollTargetMeal, compact = false },
  _ref
) {
  const scrollTarget = scrollTargetMeal ?? currentMeal;

  return (
    <div className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0">
      {/* timeline rail */}
      <div className="pointer-events-none absolute bottom-4 left-[15px] top-4 hidden w-px bg-[var(--color-line)] lg:block" />

      {MEAL_ORDER.map((mealName) => {
        const raw = menuForDay?.[mealName];
        if (!raw) return null;
        const data = filterItems(raw, filter);
        const status = mealStatuses[mealName];
        const isCurrent = mealName === currentMeal;
        const isScrollTarget = mealName === scrollTarget;

        return (
          <div key={mealName} className="relative flex w-[84vw] shrink-0 snap-center gap-4 sm:w-[32rem] lg:w-auto lg:flex-1 lg:gap-4">
            <div className="relative hidden w-8 shrink-0 justify-center lg:flex">
              <span
                className={`relative z-10 mt-5 flex h-[10px] w-[10px] items-center justify-center rounded-full border-2 ${
                  status === "active"
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
                    : status === "past"
                    ? "border-[var(--color-line)] bg-[var(--color-line)]"
                    : "border-[var(--color-secondary)] bg-[var(--color-base)]"
                }`}
              >
                {status === "active" && (
                  <span className="pulse-dot absolute h-[10px] w-[10px] rounded-full" />
                )}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <MealCard
                mealName={mealName}
                data={data}
                status={status}
                isFeatured={isCurrent}
                forwardedRef={isScrollTarget ? activeMealRef : null}
                compact={compact}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
});

export default MealSection;
